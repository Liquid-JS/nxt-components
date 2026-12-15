import { ComponentFixture, TestBed } from '@angular/core/testing'
import { JsonViewItemComponent } from './json-view-item.component'

describe('JsonViewItemComponent', () => {
    let component: JsonViewItemComponent
    let fixture: ComponentFixture<JsonViewItemComponent>

    beforeEach(async () => {
        await TestBed.configureTestingModule({})
            .compileComponents()
    })

    beforeEach(() => {
        fixture = TestBed.createComponent(JsonViewItemComponent)
        component = fixture.componentInstance
        fixture.detectChanges()
    })

    it('should create', () => {
        expect(component).toBeTruthy()
    })

    it('should open and close an item with children like a button, and leave a value as text', async () => {
        fixture.componentRef.setInput('data', { name: 'Example', tags: ['a', 'b'] })
        fixture.componentRef.setInput('level', 0)
        fixture.detectChanges()
        await fixture.whenStable()

        const toggle: HTMLElement = fixture.nativeElement.querySelector('.json-view > a')
        expect(toggle.getAttribute('role')).toBe('button')
        expect(toggle.getAttribute('tabindex')).toBe('0')
        const expanded = toggle.getAttribute('aria-expanded')

        toggle.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
        fixture.detectChanges()
        expect(toggle.getAttribute('aria-expanded')).toBe(expanded === 'true' ? 'false' : 'true')

        if (toggle.getAttribute('aria-expanded') !== 'true') {
            toggle.click()
            fixture.detectChanges()
        }
        const value: HTMLElement = fixture.nativeElement.querySelector('.children .json-view > a')
        expect(value.textContent).toContain('Example')
        expect(value.hasAttribute('role')).toBe(false)
        expect(value.hasAttribute('tabindex')).toBe(false)
    })
})
