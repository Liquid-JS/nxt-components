import"./main-TTAF535P.js";var a=`<input class="form-control"
    [class.is-invalid]="dateTimeControl.invalid"
    [(ngModel)]="value"
    #dateTimeControl="ngModel"
    placeholder="Date and time"
    [nxtDateTimeTrigger]="picker"
    [nxtDateTime]="picker">
<nxt-date-time #picker />
@if (dateTimeControl.errors?.['dateTimeParse']; as parseError) {
<div class="invalid-feedback">
    Input is not a valid date string, received "{{ parseError.text }}".
</div>
}
`;export{a as default};