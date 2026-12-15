import"./main-TTAF535P.js";var g=`<input class="form-control"
    aria-label="Color"
    #ignoredInput
    [style.background]="color"
    fallbackColor="#f200bd"
    [ignoredElements]="[ignoredButton, ignoredInput]"
    [(toggle)]="toggle"
    [(nxtColor)]="color" />
<br>
<button #ignoredButton
    class="btn btn-primary"
    (click)="toggle =! toggle;">Toggle</button>
<br><br>
<strong>Toggle status: {{ toggle }}</strong>
`;export{g as default};