import"./main-TTAF535P.js";var n=`<textarea class="form-control"
    aria-label="JSON"
    rows="15"
    [ngModel]="jsonString"
    (ngModelChange)="load($event)"></textarea>
<br>
@if (!invalidInput) {
<nxt-json-view [data]="data"
    [levelOpen]="1" />
} @else {
<p>Failed to parse input string; please enter valid JSON</p>
}
`;export{n as default};