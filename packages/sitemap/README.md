# Angular Sitemap builder

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/nxt-components.svg)](https://github.com/Liquid-JS/nxt-components/blob/master/LICENSE)
[![npm](https://img.shields.io/npm/dm/nxt-sitemap.svg)](https://www.npmjs.com/package/nxt-sitemap)
[![scope](https://img.shields.io/npm/v/nxt-sitemap.svg)](https://www.npmjs.com/package/nxt-sitemap)

Angular builder for generating sitemap from prerendered routes.

## Quick links

-   [Getting started](https://liquid-js.github.io/nxt-components/demo/sitemap)
-   [API docs](https://liquid-js.github.io/nxt-components/nxt-sitemap)

### Installing

```sh
ng add nxt-sitemap
```

### Configuring the builder

```json
{
    "build": { 
        ...
    },
    "sitemap": {
        "builder": "nxt-sitemap:sitemap",
        "options": {
            "srcDirectory": "./dist/demo/browser",
            "baseUrl": "https://liquid-js.github.io/nxt-components/demo"
        }
    }
}
```

### Leaving out routes

`exclude` leaves out routes whose path matches one of its patterns. The path has no leading or trailing slash, as in
the router configuration (`blog/first-post`; the root route is an empty string). A pattern is a glob, or a regular
expression written as `/pattern/flags`:

```json
"options": {
    "srcDirectory": "./dist/demo/browser",
    "baseUrl": "https://example.com",
    "exclude": [
        "admin{,/**}",
        "blog/*/edit",
        "/^(drafts|preview)(\\/|$)/i"
    ]
}
```

A glob's `*` matches within one segment of the path and `**` across segments, so `admin/**` leaves out the pages
under `admin` but not `admin` itself; `admin{,/**}` leaves out both. In a regular expression, a slash in the path
needs a backslash, written twice in JSON.

Pages that only redirect elsewhere are left out too: Angular prerenders a route with `redirectTo` as a page with a
`<meta http-equiv="refresh">` to the target, and the sitemap leaves out every page whose refresh has a URL. Set
`skipRedirects` to `false` to list them.

### Last modified dates

A page's `<lastmod>` is the date the page itself states in its head, in `<meta property="article:modified_time">`, or
else `<meta property="og:updated_time">`:

```html
<meta property="article:modified_time" content="2026-12-14T10:48:03+01:00">
```

The page knows when its content last changed; the build doesn't, as its files are written anew on every build. So the
builder never looks at file times, and an app sets the tag from wherever its content's date lives, such as the CMS
entry, or the last commit that changed the source.

Pages that state no date get `lastMod`, if set (an ISO date or datetime, or `today`), and otherwise no `<lastmod>`,
which is better than a date that isn't true. A stated date that isn't a date is reported as a warning and treated as
none. Set `pageLastMod` to `false` to give every page `lastMod` instead.

### Generating the sitemap

```sh
ng run project:sitemap
```

### Prerendered urls in Angular

As described in [#16051](https://github.com/angular/angular/issues/16051), Angular router, by default, removes trailing slashes from urls; however, when serving prerendered pages most web servers add trailing slash which causes unneccessary redirects and degraded SEO performance. To avoid this, consider including the following code in your app configuration (based on [#16051 (comment)](https://github.com/angular/angular/issues/16051#issuecomment-575346573)):

```ts
import { DefaultUrlSerializer, UrlSerializer, UrlTree } from '@angular/router'

export class TrailingSlashUrlSerializer extends DefaultUrlSerializer {
    override serialize(tree: UrlTree): string {
        return this._withTrailingSlash(super.serialize(tree))
    }

    private _withTrailingSlash(url: string): string {
        const splitOn = url.indexOf('?') > -1 ? '?' : '#'
        const pathArr = url.split(splitOn)

        if (!pathArr[0].endsWith('/')) {
            const fileName: string = url.substring(url.lastIndexOf('/') + 1)
            if (fileName.indexOf('.') === -1) {
                pathArr[0] += '/'
            }
        }
        return pathArr.join(splitOn)
    }
}

export const appConfig: ApplicationConfig = {
    providers: [
        ...
        {
            provide: UrlSerializer,
            useClass: TrailingSlashUrlSerializer
        },
        ...
    ]
}
```
