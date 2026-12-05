import { ElementRef } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { TextDirective } from './text.directive'

describe('TextDirective', () => {
    it('should create an instance', () => {
        TestBed.configureTestingModule({
            providers: [{ provide: ElementRef, useValue: new ElementRef(document.createElement('input')) }]
        }).runInInjectionContext(() => {
            const directive = new TextDirective()
            expect(directive).toBeTruthy()
        })
    })
})
