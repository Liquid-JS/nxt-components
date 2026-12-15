import"./main-TTAF535P.js";var i=`<input class="form-control"
    [class.is-invalid]="minDateTimeControl.invalid"
    [(ngModel)]="value"
    #minDateTimeControl="ngModel"
    placeholder="Date and time"
    [nxtDateTimeTrigger]="pickerMin"
    [nxtDateTime]="pickerMin"
    [min]="min">
<nxt-date-time #pickerMin />
@if (minDateTimeControl.errors?.['dateTimeMin']; as minError) {
<div class="invalid-feedback">
    Selected value should be after "{{ minError.min | date:'short' }}", received "{{ minError.actual | date:'short' }}".
</div>
}
<br>
<input class="form-control"
    [class.is-invalid]="maxDateTimeControl.invalid"
    [(ngModel)]="value"
    #maxDateTimeControl="ngModel"
    placeholder="Date and time"
    [nxtDateTimeTrigger]="pickerMax"
    [nxtDateTime]="pickerMax"
    [max]="max">
<nxt-date-time #pickerMax />
@if (maxDateTimeControl.errors?.['dateTimeMax']; as maxError) {
<div class="invalid-feedback">
    Selected value should be before "{{ maxError.max | date:'short' }}", received "{{ maxError.actual | date:'short' }}".
</div>
}
`;export{i as default};