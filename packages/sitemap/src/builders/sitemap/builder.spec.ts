import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { Architect, type Builder, type BuilderOutput } from '@angular-devkit/architect'
import { TestingArchitectHost } from '@angular-devkit/architect/testing'
import { logging, schema } from '@angular-devkit/core'
import sitemapBuilder from './builder.ts'

const page = '<!DOCTYPE html><html><head><title>Page</title></head><body></body></html>'
// What Angular prerenders for a route with redirectTo
const redirect = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Redirecting</title>
    <meta http-equiv="refresh" content="0; url=/about">
  </head>
  <body>
    <pre>Redirecting to <a href="/about">/about</a></pre>
  </body>
</html>`

describe('sitemap builder', () => {
    let srcDirectory: string
    let architect: Architect

    const addPage = async (route: string, html = page) => {
        await mkdir(join(srcDirectory, route), { recursive: true })
        await writeFile(join(srcDirectory, route, 'index.html'), html)
    }

    const run = async (options: Record<string, unknown> = {}, logger?: logging.Logger) => {
        const builderRun = await architect.scheduleBuilder('nxt-sitemap:sitemap', {
            srcDirectory,
            baseUrl: 'https://example.com/',
            ...options
        } as never, { logger })
        const output: BuilderOutput = await builderRun.result
        await builderRun.stop()
        return output
    }

    const urls = async () => {
        const xml = await readFile(join(srcDirectory, 'sitemap.xml'), 'utf8')
        return Array.from(xml.matchAll(/<loc>([^<]*)<\/loc>/g), ([, url]) => url)
    }

    beforeEach(async () => {
        srcDirectory = await mkdtemp(join(tmpdir(), 'nxt-sitemap-'))

        const registry = new schema.CoreSchemaRegistry()
        registry.addPostTransform(schema.transforms.addUndefinedDefaults)
        const host = new TestingArchitectHost()
        architect = new Architect(host, registry)
        const optionSchema = JSON.parse(await readFile(new URL('./schema.json', import.meta.url), 'utf8'))
        host.addBuilder('nxt-sitemap:sitemap', sitemapBuilder as unknown as Builder, '', optionSchema)

        await addPage('')
        await addPage('about')
        await addPage('admin')
        await addPage('admin/users')
        await addPage('blog/first-post')
        await addPage('blog/draft-post')
    })

    afterEach(async () => {
        await rm(srcDirectory, { recursive: true, force: true })
    })

    it('should list every prerendered route', async () => {
        assert.equal((await run()).success, true)
        assert.deepEqual((await urls()).sort(), [
            'https://example.com/',
            'https://example.com/about/',
            'https://example.com/admin/',
            'https://example.com/admin/users/',
            'https://example.com/blog/draft-post/',
            'https://example.com/blog/first-post/'
        ])
    })

    it('should leave out routes matching a glob', async () => {
        assert.equal((await run({ exclude: ['admin{,/**}', '*/draft-*'] })).success, true)
        assert.deepEqual((await urls()).sort(), [
            'https://example.com/',
            'https://example.com/about/',
            'https://example.com/blog/first-post/'
        ])
    })

    it('should leave out routes matching a regular expression', async () => {
        assert.equal((await run({ exclude: ['/^ADMIN\\//i', '/draft/g'] })).success, true)
        assert.deepEqual((await urls()).sort(), [
            'https://example.com/',
            'https://example.com/about/',
            'https://example.com/admin/',
            'https://example.com/blog/first-post/'
        ])
    })

    it('should match the root route as an empty path', async () => {
        assert.equal((await run({ exclude: ['/^$/'] })).success, true)
        assert.equal((await urls()).includes('https://example.com/'), false)
        assert.equal((await urls()).length, 5)
    })

    it('should fail on an invalid regular expression', async () => {
        const output = await run({ exclude: ['/(/'] })
        assert.equal(output.success, false)
        assert.match(output.error ?? '', /regular expression/i)
    })

    const lastmods = async () => {
        const xml = await readFile(join(srcDirectory, 'sitemap.xml'), 'utf8')
        return Object.fromEntries(Array.from(xml.matchAll(/<url>(.*?)<\/url>/gs), ([, url]) => [
            /<loc>([^<]*)<\/loc>/.exec(url)?.[1],
            /<lastmod>([^<]*)<\/lastmod>/.exec(url)?.[1]
        ]))
    }

    const dated = (head: string, body = '') => `<!DOCTYPE html><html><head><title>Page</title>${head}</head><body>${body}</body></html>`

    it('should take each page\'s last modified date from its head', async () => {
        await addPage('about', dated('<meta property="article:modified_time" content="2026-12-14">'))
        await addPage('admin', dated('<meta content=\'2026-11-02T10:30:00+01:00\' property=\'og:updated_time\'>'))
        await addPage('admin/users', dated('<meta property="og:updated_time" content="2026-01-01"><meta property=article:modified_time content=2026-03-04>'))

        assert.equal((await run()).success, true)
        assert.deepEqual(await lastmods(), {
            'https://example.com/': undefined,
            'https://example.com/about/': '2026-12-14T00:00:00.000Z',
            'https://example.com/admin/': '2026-11-02T09:30:00.000Z',
            'https://example.com/admin/users/': '2026-03-04T00:00:00.000Z',
            'https://example.com/blog/draft-post/': undefined,
            'https://example.com/blog/first-post/': undefined
        })
    })

    it('should give lastMod to pages that state no date, and ignore dates outside the head', async () => {
        await addPage('about', dated('<meta property="article:modified_time" content="2026-12-14">'))
        await addPage('admin', dated('', '<meta property="article:modified_time" content="2020-01-01">'))

        assert.equal((await run({ lastMod: '2026-06-01' })).success, true)
        const dates = await lastmods()
        assert.equal(dates['https://example.com/about/'], '2026-12-14T00:00:00.000Z')
        assert.equal(dates['https://example.com/admin/'], '2026-06-01T00:00:00.000Z')
        assert.equal(dates['https://example.com/'], '2026-06-01T00:00:00.000Z')
    })

    it('should use lastMod alone when told not to read the pages\' dates', async () => {
        await addPage('about', dated('<meta property="article:modified_time" content="2026-12-14">'))

        assert.equal((await run({ lastMod: '2026-06-01', pageLastMod: false })).success, true)
        assert.equal((await lastmods())['https://example.com/about/'], '2026-06-01T00:00:00.000Z')
    })

    it('should warn about a page date that isn\'t a date, and leave it out', async () => {
        await addPage('about', dated('<meta property="article:modified_time" content="yesterday">'))
        const logger = new logging.Logger('test')
        const warnings = new Array<string>()
        logger.subscribe(entry => entry.level == 'warn' && warnings.push(entry.message))

        assert.equal((await run({}, logger)).success, true)
        assert.equal((await lastmods())['https://example.com/about/'], undefined)
        assert.equal(warnings.length, 1)
        assert.match(warnings[0], /"about".*"yesterday"/)
    })

    it('should leave out pages that redirect, unless told not to', async () => {
        await addPage('home', redirect)
        await addPage('reload', '<html><head><meta http-equiv="refresh" content="300"></head></html>')
        await addPage('later', '<html><head><meta content=\'5;URL=https://example.org/\' http-equiv=Refresh></head></html>')

        assert.equal((await run()).success, true)
        const skipped = await urls()
        assert.equal(skipped.includes('https://example.com/home/'), false)
        assert.equal(skipped.includes('https://example.com/later/'), false)
        assert.equal(skipped.includes('https://example.com/reload/'), true)

        assert.equal((await run({ skipRedirects: false })).success, true)
        const kept = await urls()
        assert.equal(kept.includes('https://example.com/home/'), true)
        assert.equal(kept.includes('https://example.com/later/'), true)
    })
})
