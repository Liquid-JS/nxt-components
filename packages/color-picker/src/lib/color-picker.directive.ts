import { ConnectedPosition, Overlay, OverlayRef } from '@angular/cdk/overlay'
import { ComponentPortal } from '@angular/cdk/portal'
import { ApplicationRef, booleanAttribute, ComponentRef, computed, Directive, effect, ElementRef, Injector, OnChanges, OnDestroy, SimpleChanges, ViewContainerRef, inject, output, input, linkedSignal, signal } from '@angular/core'
import { compositeColors, hsvaToRgba, stringToCmyk, stringToHsva } from '../util/color'
import { opaqueSliderLight } from '../util/contrast'
import { Hsva, Rgba } from '../util/formats'
import { composedPath, DirectiveCallbacks } from '../util/helpers'
import { AlphaChannel, AlphaChannelEnum, ColorMode, DialogDisplay, DialogDisplayEnum, DialogPosition, DialogPositionEnum, InputChangeEvent, OutputFormat, OutputFormatEnum, SliderChangeEvent } from '../util/types'
import { ColorPickerComponent } from './color-picker/color-picker.component'

@Directive({
    selector: '[nxtColor]',
    exportAs: 'nxtColorPicker',
    host: {
        '(keydown)': 'handleKeydown($event)',
        '(focus)': 'handleOpen($event)',
        '(click)': 'handleOpen($event)',
        '(input)': 'handleInput($event)',
        '(change)': 'handleInput($event)'
    }
})
export class ColorPickerDirective implements OnChanges, OnDestroy {

    private dialog?: ColorPickerComponent

    private dialogCreated: boolean = false
    private ignoreChanges: boolean = false

    private cmpRef?: ComponentRef<ColorPickerComponent>
    /** The dialog's element, while there is one */
    private readonly dialogElement = signal<HTMLElement | undefined>(undefined)

    /** Set while focus returns to the element, so it doesn't open the dialog again */
    private returningFocus = false

    /** @internal Whether the dialog is open */
    readonly expanded = signal(false)

    private readonly _callbacks: DirectiveCallbacks = {
        stateChanged: (state: boolean) => {
            this.expanded.set(state)
            this.toggleChange.emit(state)

            if (state) {
                this.open.emit(this.nxtColor())
            } else {
                this.close.emit(this.nxtColor())
            }
        },
        cmykChanged: (value: string, ignore: boolean = true) => {
            this.ignoreChanges = ignore

            this.cmykColorChange.emit(value)
        },
        colorChanged: (value: string, ignore: boolean = true) => {
            this.ignoreChanges = ignore

            this.nxtColorChange.emit(value)
        },
        colorSelectCanceled: () => {
            this.colorSelectCancel.emit(undefined)
        },
        colorCleared: () => {
            this.clearColor()
        },
        colorSelected: (value: string) => {
            this.colorSelect.emit(value)
        },
        inputChanged: (event: InputChangeEvent) => {
            this.inputChange.emit(event)
        },
        sliderDragStart: (event: SliderChangeEvent) => {
            this.sliderDragStart.emit(event)
        },
        sliderChanged: (event: SliderChangeEvent) => {
            this.sliderChange.emit(event)
        },
        sliderDragEnd: (event: SliderChangeEvent) => {
            this.sliderDragEnd.emit(event)
        },
        presetColorsChanged: (value: string[]) => {
            this.presetColorsChange.emit(value)
        },
        focusTrigger: () => {
            this.returningFocus = true
            this.elRef.nativeElement.focus()
            this.returningFocus = false
        }
    }
    private overlayRef?: OverlayRef

    private get resIgnoredElements() {
        const ignoredElements = this.ignoredElements()
        const ign = Array.isArray(ignoredElements) ? ignoredElements : [ignoredElements]
        return ign.filter(el => !!el)
    }

    /** The color to show in the color picker dialog */
    readonly _nxtColor = input<string | undefined>(undefined, { alias: 'nxtColor' })
    readonly nxtColor = linkedSignal({
        source: () => this._nxtColor(),
        computation: v => v
    })

    /** Use this option to set color picker dialog width */
    readonly width = input<string>('230px')
    /** Use this option to force color picker dialog height */
    readonly height = input<string>('auto')

    /** Sets the default open / close state of the color picker */
    readonly toggle = input<boolean>(false)
    /** Disables opening of the color picker dialog via toggle */
    readonly disabled = input<boolean>(false)

    /** Disabled by a form, see `setDisabled` */
    private readonly disabledByForm = signal(false)

    /** @internal Whether it's disabled, by the input or a form */
    readonly isDisabled = computed(() => this.disabled() || this.disabledByForm())

    /** Dialog color mode */
    readonly mode = input<ColorMode>('color')

    /** Enables CMYK input format and color change event */
    readonly cmykEnabled = input<boolean>(false)

    /** Output color format */
    readonly outputFormat = input<OutputFormat>(OutputFormatEnum.auto)
    /** Alpha channel mode */
    readonly alphaChannel = input<AlphaChannel>(AlphaChannelEnum.enabled)
    /** Used when the color is not well-formed or is undefined */
    readonly fallbackColor = input<string>()

    /** Dialog position */
    readonly position = input<DialogPosition | DialogPosition[]>(DialogPositionEnum.auto)
    /** Dialog offset percentage relative to the directive element */
    readonly positionOffset = input<number>(0)

    /**
     * Show label for preset colors
     *
     * If string is given, it overrides the default label.
     */
    readonly presetLabel = input<boolean | string>(true)
    /** Array of preset colors to show in the color picker dialog */
    readonly presetColors = input<string[]>()

    /** Disables / hides the color input field from the dialog */
    readonly disableInput = input<boolean>(false)

    /** Dialog positioning mode */
    readonly dialogDisplay = input<DialogDisplay>(DialogDisplayEnum.popup)

    /**
     * Classes of the dialog's element, `nxt-color-picker`, e.g. to style one picker's dialog, which opens in the
     * overlay container, apart from the others
     */
    readonly dialogClass = input<string | string[]>()

    /** Array of HTML elements that will be ignored when clicked */
    readonly ignoredElements = input<any[]>()

    /** Save currently selected color when user clicks outside */
    readonly saveClickOutside = input<boolean>(true)
    /** Close the color picker dialog when user clicks outside */
    readonly closeClickOutside = input<boolean>(true)

    /** Show an OK / Apply button which saves the color */
    readonly okButton = input<boolean>(false)

    /** Show a Cancel / Reset button which resets the color */
    readonly cancelButton = input<boolean>(false)

    /**
     * Lets the user clear the color: the dialog has a Clear button, and emptying the input clears it; the color is
     * then an empty string
     */
    readonly clearable = input(false, { transform: booleanAttribute })

    /** Show buttons to add / remove preset colors */
    readonly presetColorsEditable = input<boolean>(false)

    /** Use this option to set the max colors allowed in presets */
    readonly maxPresetColors = input<number>()

    /**
     * Create dialog component in the root view container
     *
     * Note: The root component needs to have public viewContainerRef.
     */
    readonly useRootViewContainer = input<boolean>(false)

    /** Current color value, emit when dialog is isOpen */
    readonly open = output<string | undefined>()
    /** Current color value, emit when dialog is closed */
    readonly close = output<string | undefined>()

    /** Input name and its value, emit when user changes color through inputs */
    readonly inputChange = output<InputChangeEvent>()

    /** Status of the dialog, emit when dialog is isOpen / closed */
    readonly toggleChange = output<boolean>()

    /** Slider name and current color, emit when slider dragging starts */
    readonly sliderDragStart = output<SliderChangeEvent>()
    /** Slider name and its value, emit when user changes color through slider */
    readonly sliderChange = output<SliderChangeEvent>()
    /** Slider name and current color, emit when slider dragging ends */
    readonly sliderDragEnd = output<SliderChangeEvent>()

    /** Selected color value, emit when OK button pressed or user clicks outside (if saveClickOutside is true) */
    readonly colorSelect = output<string>()
    /** Color select canceled, emit when Cancel button is pressed */
    readonly colorSelectCancel = output<void>()
    /** Changed color value, emit when color changes */
    readonly nxtColorChange = output<string>()

    /** Outputs the color as CMYK string if CMYK is enabled */
    readonly cmykColorChange = output<string>()

    /** Preset colors, emit when preset color is added / removed */
    readonly presetColorsChange = output<string[]>()

    private readonly injector = inject(Injector)
    private readonly appRef = inject(ApplicationRef)
    private readonly vcRef = inject(ViewContainerRef)
    private readonly elRef = inject(ElementRef)
    private readonly overlay = inject(Overlay)

    constructor() {
        // A text field that opens the dialog is a combobox, the role that may say it has a popup, unless the app gave
        // it a role of its own
        const node: Node | undefined = this.elRef.nativeElement
        const host = node?.nodeType == Node.ELEMENT_NODE ? node as Element : undefined
        const tag = host?.tagName.toUpperCase()
        if (tag == 'INPUT' && !host?.hasAttribute('role'))
            host?.setAttribute('role', 'combobox')

        // Not host bindings: the host may be an ng-container, which can't have attributes, or an element without a
        // role, which can't say it opens a popup
        const opensPopup = tag == 'INPUT' || tag == 'BUTTON' || !!host?.hasAttribute('role')
        effect(() => {
            if (!host || !opensPopup)
                return

            if (this.dialogDisplay() == DialogDisplayEnum.popup) {
                const expanded = this.expanded()
                host.setAttribute('aria-haspopup', 'dialog')
                host.setAttribute('aria-expanded', `${expanded}`)
                const dialogId = expanded ? this.dialog?.dialogId : undefined
                if (dialogId)
                    host.setAttribute('aria-controls', dialogId)
                else
                    host.removeAttribute('aria-controls')
            } else {
                host.removeAttribute('aria-haspopup')
                host.removeAttribute('aria-expanded')
                host.removeAttribute('aria-controls')
            }
        })

        // The dialog has the classes it's given, and loses the ones it no longer is
        let applied: string[] = []
        effect(() => {
            const element = this.dialogElement()
            const value = this.dialogClass() ?? []
            const classes = (Array.isArray(value) ? value : value.split(/\s+/)).filter(Boolean)
            element?.classList.remove(...applied.filter(name => !classes.includes(name)))
            element?.classList.add(...classes)
            applied = element ? classes : []
        })
    }

    /** @internal */
    handleOpen(event: Event) {
        if (this.returningFocus) {
            return
        }
        const path = new Set(composedPath(event))
        const ignored = this.resIgnoredElements.find(el => path.has(el))

        if (!this.isDisabled() && !ignored) {
            this.openDialog()
        }
    }

    /** @internal */
    handleKeydown(event: KeyboardEvent) {
        if (event.key != 'ArrowDown' || this.isDisabled() || this.dialogDisplay() != DialogDisplayEnum.popup) {
            return
        }
        event.preventDefault()
        this.openDialog()
        this.cmpRef?.changeDetectorRef.detectChanges()
        this.dialog?.focusFirst()
    }

    /** @internal */
    handleInput(event: Event) {
        const value = (((event?.target as HTMLInputElement | null)?.['value'] || '') + '').trim()

        if (!value && this.clearable()) {
            this.clearColor()
        } else if (this.dialog) {
            this.dialog.setColorFromString(value, true)
        } else if (stringToHsva(value, true) || stringToCmyk(value, true)) {
            // Before the dialog first opens, e.g. text the browser fills in: text that isn't a color doesn't change it, as in the dialog
            this.nxtColor.set(value)
            this.nxtColorChange.emit(value)
        }
    }

    /** @internal */
    ngOnDestroy() {
        this.dispose()
    }

    /** @internal */
    ngOnChanges(changes: SimpleChanges) {
        if (changes['toggle'] && !this.isDisabled()) {
            if (changes['toggle'].currentValue) {
                this.openDialog()
            } else {
                this.closeDialog()
            }
        }

        if (changes['_nxtColor']) {
            if (this.dialog && !this.ignoreChanges) {
                if (this.dialogDisplay() == DialogDisplayEnum.inline) {
                    this.dialog.setInitialColor(changes['_nxtColor'].currentValue)
                }

                this.dialog.setColorFromString(changes['_nxtColor'].currentValue, false)

                if (this.useRootViewContainer() && this.dialogDisplay() != DialogDisplayEnum.inline) {
                    this.cmpRef?.changeDetectorRef.detectChanges()
                }
            }

            this.ignoreChanges = false
        }

        if ((changes['presetLabel'] || changes['presetColors']) && this.dialog) {
            this.dialog.setPresetConfig(this.presetLabel(), this.presetColors())
        }

        if (changes['dialogDisplay']) {
            this.dispose()
            this.create()
        }

        if ((changes['position'] || changes['positionOffset']) && this.dialogDisplay() == DialogDisplayEnum.popup) {
            if (this.overlayRef) {
                this.overlayRef.updatePositionStrategy(this.overlay.position()
                    .flexibleConnectedTo(this.elRef)
                    .withPositions(this.getPositions(this.positionOffset())))
            }
        }
    }

    setColor(value: string) {
        this.nxtColor.set(value)
        if (this.dialog) {
            this.dialog.setColorFromString(value, false)
        }
    }

    setDisabled(disabled: boolean) {
        this.disabledByForm.set(disabled)
        if (disabled) {
            this.closeDialog()
        }
    }

    openDialog() {
        if (!this.dialogCreated) {
            this.create()
        } else if (this.dialog) {
            if (this.overlayRef && !this.overlayRef.hasAttached()) {
                this.cmpRef = this.overlayRef.attach(new ComponentPortal(ColorPickerComponent, null, this.injector))
                this.dialog = this.cmpRef.instance
                this.setupDialog()
            }
            this.dialog.openDialog(this.nxtColor())
        }
    }

    closeDialog() {
        if (this.dialog && this.dialogDisplay() == DialogDisplayEnum.popup) {
            this.dialog.closeDialog()
        }
    }

    /** Clears the color, which is then an empty string */
    private clearColor() {
        this.nxtColor.set('')
        if (this.cmykEnabled()) {
            this.cmykColorChange.emit('')
        }
        this.nxtColorChange.emit('')
    }

    /**
     * Get text color mode to ensure good contrast with selected color
     *
     * @param bg    Solid background color; this is used when selected color has transparency
     * @param fg    Foreground color, defaults to current picker value
     * @returns
     */
    textColorMode(
        bg: string | Rgba = new Rgba(1, 1, 1, 1, true),
        fg = this.dialog?.rgbaText
    ) {
        if (typeof bg == 'string')
            bg = hsvaToRgba(stringToHsva(bg) ?? new Hsva(1, 1, 1, 1, true))
        const color = compositeColors(fg || bg, new Rgba(bg.r, bg.g, bg.b, 1, bg.normalized))
        const useLightColor = opaqueSliderLight(color)
        return useLightColor ? 'light' : 'dark'
    }

    private dispose() {
        if (this.cmpRef)
            this.cmpRef.destroy()
        if (this.overlayRef)
            this.overlayRef.dispose()

        this.cmpRef = undefined
        this.overlayRef = undefined
        this.dialogElement.set(undefined)
        this.dialogCreated = false
    }

    private create() {
        let vcRef = this.vcRef

        this.dialogCreated = true

        if (this.useRootViewContainer() && this.dialogDisplay() != DialogDisplayEnum.inline) {
            const classOfRootComponent = this.appRef.componentTypes[0]
            const appInstance = this.injector.get(classOfRootComponent)

            vcRef = appInstance.vcRef || appInstance.viewContainerRef || this.vcRef

            if (vcRef == this.vcRef) {
                console.warn('You are using useRootViewContainer, but the root component is not exposing viewContainerRef! Please expose it by adding \'vcRef: ViewContainerRef\' to the constructor.')
            }
        }

        if (this.dialogDisplay() != DialogDisplayEnum.inline) {
            const pos = this.overlay.position()
                .flexibleConnectedTo(this.elRef)
                .withFlexibleDimensions(false)
                .withPush(false)
                .withPositions(this.getPositions(this.positionOffset()))
            this.overlayRef = this.overlay.create({ positionStrategy: pos, scrollStrategy: this.overlay.scrollStrategies.reposition({ autoClose: true }) })
            this.cmpRef = this.overlayRef.attach(new ComponentPortal(ColorPickerComponent, null, this.injector))
        } else {
            this.cmpRef = vcRef.createComponent(ColorPickerComponent, { injector: this.injector, index: 0 })
        }

        this.dialog = this.cmpRef.instance

        this.setupDialog()

        if (this.vcRef != vcRef) {
            this.cmpRef.changeDetectorRef.detectChanges()
        }
    }

    private setupDialog() {
        this.dialogElement.set(this.cmpRef?.location.nativeElement)
        this.dialog?.setupDialog({ ...this, callbacks: this._callbacks, elementRef: this.elRef, color: this.nxtColor() })
    }

    private getPositions(offset = 0) {
        const pos: ConnectedPosition[] = []
        const position = this.position()
        const positions = Array.isArray(position)
            ? position
            : [position || DialogPositionEnum.auto]

        const bb = this.elRef.nativeElement.getBoundingClientRect()
        const positionCfg = {
            [DialogPositionEnum.right]: {
                originX: 'end',
                originY: 'top',
                overlayX: 'start',
                overlayY: 'top',
                panelClass: 'color-picker__arrow--right',
                offsetX: bb.width * offset
            } as ConnectedPosition,
            [DialogPositionEnum.left]: {
                originX: 'start',
                originY: 'top',
                overlayX: 'end',
                overlayY: 'top',
                panelClass: 'color-picker__arrow--left',
                offsetX: -bb.width * offset
            } as ConnectedPosition,
            [DialogPositionEnum.top]: {
                originX: 'start',
                originY: 'top',
                overlayX: 'start',
                overlayY: 'bottom',
                panelClass: 'color-picker__arrow--top',
                offsetY: -bb.height * offset
            } as ConnectedPosition,
            [DialogPositionEnum.bottom]: {
                originX: 'start',
                originY: 'bottom',
                overlayX: 'start',
                overlayY: 'top',
                panelClass: 'color-picker__arrow--bottom',
                offsetY: bb.height * offset
            } as ConnectedPosition
        }
        const usedPositions = new Set<DialogPosition>()
        positions.forEach(p => {
            // Add positions in order as specified
            if (!usedPositions.has(p) && p in positionCfg) {
                usedPositions.add(p)
                pos.push(positionCfg[p as keyof typeof positionCfg])
            }
        })
        if (positions.find(p => p == DialogPositionEnum.auto)) {
            // If using auto positioning, append the remaining positioning strategies
            [
                DialogPositionEnum.right,
                DialogPositionEnum.top,
                DialogPositionEnum.bottom,
                DialogPositionEnum.left
            ].forEach(p => {
                if (!usedPositions.has(p) && p in positionCfg) {
                    usedPositions.add(p)
                    pos.push(positionCfg[p as keyof typeof positionCfg])
                }
            })
        }

        return pos
    }
}
