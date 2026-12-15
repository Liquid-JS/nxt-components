import"./main-GPK6NSM3.js";var o=`import { Component, ViewEncapsulation } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { DateTimeComponent, DateTimeInputDirective, DateTimeTriggerDirective } from 'nxt-pick-datetime'

@Component({
    selector: 'app-select-range',
    templateUrl: './select-range.component.html',
    styleUrls: ['./select-range.component.scss'],
    encapsulation: ViewEncapsulation.Emulated,
    imports: [
        DateTimeTriggerDirective,
        DateTimeInputDirective,
        DateTimeComponent,
        FormsModule
    ]
})
export class SelectRangeComponent {
    range?: Date[]
}
`;export{o as default};