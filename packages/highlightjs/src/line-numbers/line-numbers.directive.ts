import {
    Directive,
    ElementRef,
    booleanAttribute,
    effect,
    inject,
    input,
    numberAttribute
} from '@angular/core'
import { HighlightBase } from '../lib/highlight-base.directive'
import { NXT_HIGHLIGHT_OPTIONS } from '../lib/highlight.model'
import { HighlightJS } from '../lib/highlight.service'

@Directive({
    selector: '[nxtHighlight][lineNumbers], [nxtHighlightAuto][lineNumbers]'
})
export class HighlightLineNumbersDirective {

    private readonly options = inject(NXT_HIGHLIGHT_OPTIONS)?.lineNumbersOptions
    private readonly hljs = inject(HighlightJS)
    private readonly highlight = inject(HighlightBase)
    private readonly nativeElement = inject(ElementRef<HTMLElement>).nativeElement

    readonly startFrom = input<number | undefined, unknown>(this.options?.startFrom, {
        transform: numberAttribute
    })

    readonly singleLine = input<boolean | undefined, unknown>(this.options?.singleLine, {
        transform: booleanAttribute
    })

    constructor() {
        effect(() => {
            const hljs = this.hljs.hljs()
            const result = this.highlight.highlightResult()
            if (result?.value) {
                if ((hljs as any).lineNumbersBlock) {
                    const code = (hljs as any).lineNumbersBlock(result.value, {
                        startFrom: this.startFrom(),
                        singleLine: this.singleLine()
                    })
                    // The same table, e.g. as the server rendered it, stays, so it isn't painted again
                    const template = this.nativeElement.ownerDocument.createElement('template')
                    template.innerHTML = code
                    if (template.innerHTML !== this.nativeElement.innerHTML) {
                        this.nativeElement.innerHTML = code
                    }
                }
                // If lines count is 1, the line numbers library will not add numbers
                if (this.nativeElement.firstElementChild?.tagName.toUpperCase() === 'TABLE') {
                    this.nativeElement.classList.add('hljs-line-numbers')
                } else {
                    this.nativeElement.classList.remove('hljs-line-numbers')
                }
            }
        })
    }
}
