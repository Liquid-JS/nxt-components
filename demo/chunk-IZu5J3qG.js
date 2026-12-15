import"./main-TTAF535P.js";var r=`<input class="form-control"
    aria-label="Color"
    [value]="color"
    [style.background]="color"
    [style.color]="picker.textColorMode('#fff') == 'light' ? '#f8f9fa': '#212529'"
    #picker="nxtColorPicker"
    [okButton]="true"
    [saveClickOutside]="false"
    [(nxtColor)]="color" />
`;export{r as default};