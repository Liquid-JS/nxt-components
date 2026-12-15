import"./main-GPK6NSM3.js";var a=`<app-code-block code="Updated {{ eventUpdateCounter }} times"
    [languages]="['text']"
    [copy]="false" />
<br>

<ul class="list-group"
    [nxtSortablejs]="eventItems"
    [config]="eventOptions">
    @for (item of eventItems; track item) {
    <li class="list-group-item">
        Element {{ item }}
    </li>
    }
</ul>
<br>

<div class="alert alert-info">Hint: for the <em>FormArray</em> using <em>onUpdate</em> is kinda overhead because the <em>FormArray.valueChanges</em> provides an event on every change.</div>
`;export{a as default};