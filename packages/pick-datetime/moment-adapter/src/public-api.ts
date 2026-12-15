export { MomentDateTimeAdapterOptions, NXT_MOMENT_DATE_TIME_ADAPTER_OPTIONS } from './date-time-adapter.class'
import { LOCALE_ID, Provider } from '@angular/core'
import { DateTimeAdapter } from '../../src/lib/class/date-time-adapter.class'
import { NXT_DATE_TIME_FORMATS } from '../../src/lib/class/date-time-format.class'
import { MomentDateTimeAdapter, NXT_MOMENT_DATE_TIME_ADAPTER_OPTIONS } from './date-time-adapter.class'
import { NXT_MOMENT_DATE_TIME_FORMATS } from './date-time-format.class'

export function provideMomentDateTimeAdapter(): Provider[] {
    return [
        {
            provide: DateTimeAdapter,
            useClass: MomentDateTimeAdapter,
            deps: [LOCALE_ID, NXT_MOMENT_DATE_TIME_ADAPTER_OPTIONS]
        },
        {
            provide: NXT_DATE_TIME_FORMATS,
            useValue: NXT_MOMENT_DATE_TIME_FORMATS
        }
    ]
}
