import { createWriteStream } from 'fs'
import { readdir, readFile } from 'fs/promises'
import { join, normalize, posix } from 'path'
import { Stream } from 'stream'
// Type-only imports are marked, so the tests can run this file in Node without compiling it
import { type Builder, type BuilderContext, type BuilderOutput, createBuilder } from '@angular-devkit/architect'
import type { JsonObject } from '@angular-devkit/core'
import { SitemapStream } from 'sitemap'
import type { SitemapBuilderOptions } from './schema'

/**
 * @internal
 */
async function findFiles(dir: string, fileName: string, prefix = ''): Promise<string[]> {
    const results = new Array<string>()
    const entries = await readdir(dir, { withFileTypes: true })

    for (const entry of entries) {
        const fullPath = join(dir, entry.name)
        if (entry.isDirectory()) {
            const subDirFiles = await findFiles(fullPath, fileName, join(prefix, entry.name).replace(/\\/g, '/'))
            results.push(...subDirFiles)
        } else if (entry.isFile() && entry.name === fileName) {
            results.push(prefix)
        }
    }

    return results
}

/**
 * @internal
 */
function withTrailingSlash(text: string) {
    if (!text.endsWith('/')) {
        return text + '/'
    }
    return text
}

/**
 * @internal
 */
function streamToPromise(stream: Stream) {
    return new Promise<void>((resolve, reject) => {
        stream
            .on('error', reject)
            .on('finish', () => {
                resolve()
            })
    })
}

/**
 * Tells whether a route's path matches one of the patterns: globs, or regular expressions written as `/pattern/flags`
 *
 * @internal
 */
function routeMatcher(patterns: string[]) {
    const tests = patterns.map(pattern => {
        const regExp = /^\/(.*)\/([a-z]*)$/s.exec(pattern)
        if (regExp) {
            const exp = new RegExp(regExp[1], regExp[2])
            // search() ignores lastIndex, which test() keeps between calls with the g and y flags
            return (route: string) => route.search(exp) != -1
        }
        return (route: string) => posix.matchesGlob(route, pattern)
    })
    return (route: string) => tests.some(test => test(route))
}

/**
 * Whether the page only redirects elsewhere, with a `<meta http-equiv="refresh">` that has a URL, as Angular
 * prerenders routes with `redirectTo`
 *
 * @internal
 */
function isRedirect(html: string) {
    return Array.from(html.matchAll(/<meta\b[^>]*>/gi))
        .some(([tag]) => /\bhttp-equiv\s*=\s*["']?refresh\b/i.test(tag)
            && /\bcontent\s*=\s*["'][^"']*\burl\s*=/i.test(tag))
}

/**
 * The attributes of each `<meta>` tag in the page's head, names in lower case
 *
 * @internal
 */
function headMetaTags(html: string) {
    const end = html.search(/<\/head\s*>|<body\b/i)
    const head = end == -1 ? html : html.substring(0, end)
    return Array.from(head.matchAll(/<meta\b([^>]*)>/gi), ([, attrs]) => new Map(
        Array.from(attrs.matchAll(/([^\s"'=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g),
            ([, name, dq, sq, bare]) => [name.toLowerCase(), dq ?? sq ?? bare ?? ''] as const)
    ))
}

/**
 * Properties a page states its last modified date in, in order of preference
 *
 * @internal
 */
const pageDateProperties = ['article:modified_time', 'og:updated_time']

/**
 * The last modified date the page states in its head, as the text it gives; undefined when it states none
 *
 * @internal
 */
function pageLastMod(html: string) {
    const tags = headMetaTags(html)
    for (const property of pageDateProperties) {
        const tag = tags.find(t => t.get('property')?.toLowerCase() == property && t.get('content')?.trim())
        if (tag)
            return tag.get('content')?.trim()
    }
    return undefined
}

/**
 * Angular builder for generating sitemap from prerendered routes
 */
const sitemapBuilder: Builder<SitemapBuilderOptions & JsonObject> = createBuilder(async (options: SitemapBuilderOptions, context: BuilderContext): Promise<BuilderOutput> => {
    const srcDirectory = withTrailingSlash(options.srcDirectory)
    const baseUrl = new URL(withTrailingSlash(options.baseUrl))
    const path = baseUrl.pathname
    const lastmod = options.lastMod == 'today'
        ? new Date()
        : options.lastMod
            ? new Date(options.lastMod)
            : undefined

    const changefreq = options.changeFreq
    const priority = options.priority ?? 0.5

    const targetFile = normalize(join(srcDirectory, 'sitemap.xml'))

    context.reportStatus(`Generating sitemap in ${targetFile}.`)

    try {
        const found = await findFiles(srcDirectory, 'index.html')

        if (!found.length) {
            throw new Error(`No matching files found in ${srcDirectory}.`)
        }

        const excluded = routeMatcher(options.exclude ?? [])
        const files = new Array<{ file: string, lastmod?: Date }>()
        for (const file of found) {
            if (excluded(file))
                continue
            const html = await readFile(join(srcDirectory, file, 'index.html'), 'utf8')
            if ((options.skipRedirects ?? true) && isRedirect(html))
                continue
            const stated = (options.pageLastMod ?? true) ? pageLastMod(html) : undefined
            const date = stated === undefined ? undefined : new Date(stated)
            if (date && isNaN(date.getTime()))
                context.logger.warn(`Route "${file}" states its last modified date as "${stated}", which isn't a date; ${lastmod ? 'using lastMod' : 'leaving it out'}.`)
            files.push({ file, lastmod: date && !isNaN(date.getTime()) ? date : lastmod })
        }

        const sitemap = new SitemapStream({ hostname: options.baseUrl })
        const target = createWriteStream(targetFile)
        const promise = streamToPromise(sitemap.pipe(target))

        files.forEach(({ file, lastmod: date }) => {
            let pathname = path + file
            if (!options.trailingSlash && pathname.endsWith('/'))
                pathname = pathname.substring(0, pathname.length - 1)
            if (options.trailingSlash)
                pathname = withTrailingSlash(pathname)

            sitemap.write({
                url: pathname,
                changefreq,
                priority,
                lastmod: date
            })
        })
        sitemap.end()

        await promise
    } catch (err) {
        context.logger.error('Failed to generate sitemap.')
        return {
            success: false,
            error: (err as Error).message
        }
    }

    context.reportStatus('Done.')
    return { success: true }
})

export default sitemapBuilder
