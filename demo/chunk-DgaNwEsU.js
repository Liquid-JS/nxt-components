import"./main-TTAF535P.js";var i=`import { Component, ViewEncapsulation } from '@angular/core'
import { HighlightDirective } from 'nxt-highlightjs'
import { fileResource } from 'nxt-highlightjs/extras'

@Component({
    selector: 'app-file',
    imports: [
        HighlightDirective
    ],
    templateUrl: './file.component.html',
    styleUrl: './file.component.scss',
    encapsulation: ViewEncapsulation.Emulated
})
export class FileComponent {

    // A file the app serves, at a path relative to the base href
    readonly file = fileResource('assets/highlightjs/sample.component.ts.txt')

}
`;export{i as default};