import { Provider } from '@angular/core'
import { DateTimeAdapter } from '../../src/lib/class/date-time-adapter.class'
import { NXT_DATE_TIME_FORMATS } from '../../src/lib/class/date-time-format.class'
import { NativeDateTimeAdapter } from './date-time-adapter.class'
import { NXT_NATIVE_DATE_TIME_FORMATS } from './date-time-format.class'

export function provideNativeDateTimeAdapter(): Provider[] {
    return [
        {
            provide: DateTimeAdapter,
            useClass: NativeDateTimeAdapter
        },
        {
            provide: NXT_DATE_TIME_FORMATS,
            useValue: NXT_NATIVE_DATE_TIME_FORMATS
        }
    ]
}
