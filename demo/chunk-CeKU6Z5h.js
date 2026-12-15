import"./main-GPK6NSM3.js";var t=`<ul class="list-group"
    [nxtSortablejs]="citiesControls">
    @for (city of citiesControls.controls; track city; let i = $index) {
    <li class="list-group-item">
        <input class="form-control"
            [attr.aria-label]="'City ' + (i + 1)"
            [formControl]="city">
    </li>
    }
</ul>
<br>

<h3 class="h4">FormArray value</h3>

<app-code-block [code]="citiesControls.value | json"
    [languages]="['json']"
    [copy]="false" />
`;export{t as default};