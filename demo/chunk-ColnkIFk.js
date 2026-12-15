import"./main-GPK6NSM3.js";var i=`<input class="form-control"
    [class.is-invalid]="dateTimeControl.invalid"
    [(ngModel)]="value"
    #dateTimeControl="ngModel"
    placeholder="Date and time"
    selectMode="range"
    [nxtDateTimeTrigger]="picker"
    [nxtDateTime]="picker">
<nxt-date-time #picker />
@if (dateTimeControl.errors?.['dateTimeRange']) {
<div class="invalid-feedback">
    "Range.to" should be greater than "range.from".
</div>
}
`;export{i as default};