import"./main-TTAF535P.js";var t=`<ul class="list-group"
    [nxtSortablejs]="scrollableItems"
    [config]="scrollableOptions">
    @for (item of scrollableItems; track item) {
    <li class="list-group-item">
        Element {{ item }}
    </li>
    }
</ul>
`;export{t as default};