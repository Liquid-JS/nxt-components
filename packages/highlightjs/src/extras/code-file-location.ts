import { APP_BASE_HREF } from '@angular/common'
import { inject, InjectionToken, DOCUMENT } from '@angular/core'

/**
 * Injection token used to provide the current location to `codeFromUrl` pipe.
 * Used to handle server-side rendering and to stub out during unit tests.
 */
export const NXT_HIGHLIGHT_FILE_LOCATION = new InjectionToken<CodeFileLocation>('NXT_HIGHLIGHT_FILE_LOCATION', {
    providedIn: 'root',
    factory: CODE_FILE_LOCATION_FACTORY
})

/**
 * @internal
 */
export interface CodeFileLocation {
    formatPathname: (path: string) => string
}

/** @internal */
export function CODE_FILE_LOCATION_FACTORY() {
    const document = inject(DOCUMENT, { optional: true })
    const appBase = inject(APP_BASE_HREF, { optional: true })

    return {
        // A function, rather than a value, so that each call has the current page: a path resolves as a link on the
        // page would, against the app's base href, the page's <base> element's, or the site's root. A file on the
        // page's own origin keeps no origin, so the server's request and the browser's share a transfer cache key;
        // the server resolves it against the request's origin.
        formatPathname: (path: string) => {
            const page = document?.location?.href
            if (!page)
                return path
            const base = appBase || document?.querySelector('base')?.getAttribute('href') || '/'
            const url = new URL(path, new URL(base.replace(/\/*$/, '/'), page))
            return url.origin == new URL(page).origin ? url.pathname + url.search + url.hash : url.toString()
        }
    }
}
