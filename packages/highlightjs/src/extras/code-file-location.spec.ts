import { APP_BASE_HREF } from '@angular/common'
import { TestBed } from '@angular/core/testing'
import { NXT_HIGHLIGHT_FILE_LOCATION } from './code-file-location'

describe('NXT_HIGHLIGHT_FILE_LOCATION', () => {
    it('should resolve a path against the app\'s base href, as a link on the page would, without the page\'s origin', () => {
        TestBed.configureTestingModule({ providers: [{ provide: APP_BASE_HREF, useValue: '/docs/demo' }] })
        const location = TestBed.inject(NXT_HIGHLIGHT_FILE_LOCATION)

        expect(location.formatPathname('media/file.txt')).toBe('/docs/demo/media/file.txt')
        expect(location.formatPathname('./media/file.txt')).toBe('/docs/demo/media/file.txt')
        expect(location.formatPathname('/media/file.txt')).toBe('/media/file.txt')
        expect(location.formatPathname('//cdn.example.com/file.txt')).toBe(`${document.location.protocol}//cdn.example.com/file.txt`)
    })

    it('should resolve a path against the page\'s <base> element without a base href', () => {
        const base = document.createElement('base')
        base.setAttribute('href', '/site/')
        document.head.prepend(base)
        try {
            const location = TestBed.inject(NXT_HIGHLIGHT_FILE_LOCATION)
            expect(location.formatPathname('./media/file.txt')).toBe('/site/media/file.txt')
        } finally {
            base.remove()
        }
    })
})
