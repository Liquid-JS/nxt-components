import { APP_BASE_HREF } from '@angular/common'
import { provideHttpClient } from '@angular/common/http'
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing'
import { ApplicationRef, Injector } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { fileResource } from './code-loader'

describe('fileResource', () => {
    it('should load a path from the app\'s base href', async () => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                { provide: APP_BASE_HREF, useValue: '/demo' }
            ]
        })
        const file = fileResource('assets/sample.txt', { injector: TestBed.inject(Injector) })
        TestBed.tick()

        TestBed.inject(HttpTestingController).expectOne('/demo/assets/sample.txt').flush('const a = 1')
        await TestBed.inject(ApplicationRef).whenStable()

        expect(file.value()).toBe('const a = 1')
    })
})
