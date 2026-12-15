import"./main-TTAF535P.js";var r=`<input class="form-control"
    aria-label="Color with opacity"
    [value]="color1"
    [style.background]="color1"
    [style.color]="picker1.textColorMode('#fff') == 'light' ? '#f8f9fa': '#212529'"
    #picker1="nxtColorPicker"
    alphaChannel="always"
    outputFormat="rgba"
    [(nxtColor)]="color1" />
<br>
<input class="form-control"
    aria-label="Color without opacity"
    [value]="color2"
    [style.background]="color2"
    [style.color]="picker2.textColorMode('#fff') == 'light' ? '#f8f9fa': '#212529'"
    #picker2="nxtColorPicker"
    alphaChannel="disabled"
    outputFormat="rgba"
    [(nxtColor)]="color2" />
<br>
<input class="form-control"
    aria-label="Color with opacity, as hex"
    [value]="color3"
    [style.background]="rgbaText"
    [style.color]="picker3.textColorMode('#fff') == 'light' ? '#f8f9fa': '#212529'"
    #picker3="nxtColorPicker"
    alphaChannel="always"
    outputFormat="hex"
    [nxtColor]="color3"
    (nxtColorChange)="rgbaText = onChangeColorHex8($event); color3 = $event" />
<br>
<input class="form-control"
    aria-label="Color always with opacity"
    [value]="color4"
    [style.background]="color4"
    [style.color]="picker4.textColorMode('#fff') == 'light' ? '#f8f9fa': '#212529'"
    #picker4="nxtColorPicker"
    alphaChannel="forced"
    outputFormat="hex"
    [(nxtColor)]="color4" />
`;export{r as default};