import"./main-TTAF535P.js";var a=`<div class="row">
    <div class="col">

        <label class="form-label"
            for="language">Language</label>
        <select [(ngModel)]="language"
            class="form-select"
            id="language"
            name="language">
            @for (i of languages; track i) {
            <option [value]="i[1]">{{ i[0] }}</option>
            }
        </select>

        <br>

        <label class="form-label"
            for="theme">Theme</label>
        <select [(ngModel)]="theme"
            class="form-select"
            id="theme"
            name="theme">
            @for (i of themes; track i) {
            <option [value]="i">{{ i }}</option>
            }
        </select>

        <br>

        <div class="form-check form-switch">
            <input class="form-check-input"
                type="checkbox"
                role="switch"
                id="is-directive"
                name="is-directive"
                [(ngModel)]="lineNumbers">
            <label class="form-check-label"
                for="is-directive">Show line numbers</label>
        </div>

        <br>

        <textarea class="form-control"
            rows="15"
            placeholder="Paste code here"
            [(ngModel)]="code"></textarea>

    </div>
    <div class="col highlighted-result $-{{ theme }}">

        @if(lineNumbers){
        <pre><code [nxtHighlightAuto]="code"
                [languages]="[language]"
              lineNumbers></code></pre>
        } @else {
        <pre><code [nxtHighlightAuto]="code"
              [languages]="[language]"></code></pre>
        }

    </div>
</div>
`;export{a as default};