import"./main-GPK6NSM3.js";var t=`<input class="form-control"
    [class.is-invalid]="dateTimeControl.invalid"
    [(ngModel)]="value"
    #dateTimeControl="ngModel"
    placeholder="Date and time"
    [nxtDateTimeTrigger]="picker"
    [nxtDateTime]="picker"
    [dateTimeFilter]="dateTimeFilter">
<nxt-date-time #picker />
@if (dateTimeControl.errors?.['dateTimeFilter']) {
<div class="invalid-feedback">
    Selected date can't be a Sunday.
</div>
}
`;export{t as default};