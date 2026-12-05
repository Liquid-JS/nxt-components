import { Directive, ElementRef, inject, input, OnChanges, output, SimpleChanges } from '@angular/core'
import { TextEvent } from '../util/helpers'

/**
 * @internal
 */
@Directive({
    selector: '[nxtText]',
    host: {
        '(input)': 'inputChange($event)',
        '(change)': 'inputChange($event)',
        '(blur)': 'showValue()',
        '(keyup.enter)': 'showValue()'
    }
})
export class TextDirective implements OnChanges {

    readonly rg = input<number>()
    readonly text = input<any>(undefined, { alias: 'nxtText' })
    /** The text the input shows for the color */
    readonly value = input<string>()

    readonly newValue = output<TextEvent>()

    private readonly elRef = inject<ElementRef<HTMLInputElement>>(ElementRef)

    ngOnChanges(changes: SimpleChanges) {
        if (changes['value']) {
            this.showValue()
        }
    }

    /**
     * Shows the color's text, also when the typed text already meant it (e.g. `050` for 50), which a change of the
     * value alone wouldn't show
     */
    showValue() {
        this.elRef.nativeElement.value = this.value() ?? ''
    }

    inputChange(event: Event) {
        const value = (((event?.target as HTMLInputElement | null)?.['value'] || '') + '').trim()

        const rg = this.rg()
        if (rg == undefined) {
            this.newValue.emit(value)
        } else {
            const numeric = parseFloat(value)
            this.newValue.emit({ v: numeric, rg })
        }
    }
}
