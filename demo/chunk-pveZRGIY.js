import"./main-TTAF535P.js";var e=`<div class="input-group">
    <input class="form-control"
        aria-label="Date and time"
        [(ngModel)]="date"
        placeholder="Date and time"
        [nxtDateTime]="picker">
    <nxt-date-time #picker
        pickerMode="dialog" />
    <button class="btn btn-outline-secondary"
        type="button"
        aria-label="Open the calendar"
        [nxtDateTimeTrigger]="picker"
        [dialogOrigin]="true">
        <svg viewBox="0 0 16 16">
            <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"></path>
            <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"></path>
        </svg>
    </button>
</div>
`;export{e as default};