import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { Architect, type Builder, type BuilderOutput } from '@angular-devkit/architect'
import { TestingArchitectHost } from '@angular-devkit/architect/testing/index.js'
import { schema } from '@angular-devkit/core'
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

    const run = async (options: Record<string, unknown> = {}) => {
        const builderRun = await architect.scheduleBuilder('nxt-sitemap:sitemap', {
            srcDirectory,
            baseUrl: 'https://example.com/',
            ...options
        } as never)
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
