import{t as ee}from"./chunk-D8cepDEu.js";import"./chunk-Bt-2MG9m.js";import{t as Ht}from"./chunk-BVCF68--.js";import"./chunk-B8nTF-4C.js";import{n as b,t as S}from"./chunk-K9WNeJkw.js";import{$ as Es,Nn as lM,Wt as Vu,bn as fy,dn as dy,gt as K_,nr as sC,un as dw}from"./main-GPK6NSM3.js";import"./chunk-Ci07cPe2.js";var v={pipes:[],interfaces:[{name:`LevelLabels`,id:`interface-LevelLabels-b3bf53d2b0a9e1ab8e0207c39f8d242961d91431b8822f4821f4b37a58f8dae6dde7878085d361cf4f67915f11c2858eba6f7ac8d9a0615ee59b47790fd5d8ca`,file:`src/lib/utils/interfaces.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`LevelLabels`,properties:[],indexSignatures:[{id:`index-declaration-b3bf53d2b0a9e1ab8e0207c39f8d242961d91431b8822f4821f4b37a58f8dae6dde7878085d361cf4f67915f11c2858eba6f7ac8d9a0615ee59b47790fd5d8ca`,args:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],returnType:`{  }`,line:1,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``}],kind:182,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}}],injectables:[{name:`ExpanderService`,id:`injectable-ExpanderService-de67e23c077052248e3de37d122c6c8b90b638298e4ab114d417f2333c5e604e3232de0feb524fb0bf4c791f47b6c930fb6d3a6cf7a96201b7f192a794b77daa`,file:`src/lib/expander/expander.service.ts`,coverageIgnore:!1,properties:[],methods:[{name:`addItem`,coverageIgnore:!1,args:[{name:`item`,type:`JsonViewItemComponent`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:10,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,jsdoctags:[{name:`item`,type:`JsonViewItemComponent`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`collapseTo`,coverageIgnore:!1,args:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:27,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,jsdoctags:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`expandTo`,coverageIgnore:!1,args:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:18,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,jsdoctags:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`removeItem`,coverageIgnore:!1,args:[{name:`item`,type:`JsonViewItemComponent`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:14,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,jsdoctags:[{name:`item`,type:`JsonViewItemComponent`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],deprecated:!1,deprecationMessage:``,description:``,rawdescription:`
`,extends:[],providedIn:`root`,type:`injectable`,relationships:{incoming:[{name:`JsonViewComponent`,type:`component`}],outgoing:[]}}],guards:[],interceptors:[],classes:[],directives:[],components:[{name:`JsonViewComponent`,id:`component-JsonViewComponent-0cfa4a2d6f565620256395c5c3fe2ff8cd9a774845aeb496fa5b456cf332d08f70b33147a111d7f9ca783245bfa1cd3afd6bc89b733e2f145b66d47e3fd32c92`,file:`src/lib/json-view/json-view.component.ts`,encapsulation:[`ViewEncapsulation.Emulated`],entryComponents:[],inputs:[],outputs:[],providers:[{name:`ExpanderService`,type:`injectable`}],selector:`nxt-json-view`,styleUrls:[`./json-view.component.scss`],styles:[],templateUrl:[`./json-view.component.html`],templateVariables:[],viewProviders:[],hostDirectives:[],inputsClass:[{name:`data`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`any`,indexKey:``,optional:!1,description:`<p>JSON data, any valid JSON object</p>
`,line:23,rawdescription:`
JSON data, any valid JSON object`,modifierKind:[148],required:!1},{name:`levelLabels`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`LevelLabels`,indexKey:``,optional:!1,description:`<p>Custom labels for elements within the hierarcy</p>
`,line:27,rawdescription:`
Custom labels for elements within the hierarcy`,modifierKind:[148],required:!1},{name:`levelOpen`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:`<p>Initial number of levels to be expanded; to expand / collapse the view after initial render, use <code>expandTo</code> / <code>collapseTo</code></p>
`,line:25,rawdescription:"\nInitial number of levels to be expanded; to expand / collapse the view after initial render, use `expandTo` / `collapseTo`",modifierKind:[148],required:!1}],outputsClass:[],propertiesClass:[],methodsClass:[{name:`collapseTo`,coverageIgnore:!1,args:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:51,deprecated:!1,deprecationMessage:``,rawdescription:`
Collapse any open items above the given level`,description:`<p>Collapse any open items above the given level</p>
`,jsdoctags:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`expandTo`,coverageIgnore:!1,args:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:45,deprecated:!1,deprecationMessage:``,rawdescription:`
Expand all items up to the given level`,description:`<p>Expand all items up to the given level</p>
`,jsdoctags:[{name:`level`,type:`number`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`ngAfterViewChecked`,coverageIgnore:!1,args:[],optional:!1,returnType:`void`,typeParameters:[],line:37,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``}],coverageIgnore:!1,deprecated:!1,deprecationMessage:``,hostBindings:[],hostListeners:[],standalone:!1,imports:[{name:`JsonViewItemComponent`,type:`component`}],description:``,rawdescription:`
`,type:`component`,assetsDirs:[],extends:[],implements:[`AfterViewChecked`],relationships:{incoming:[],outgoing:[{name:`JsonViewItemComponent`,type:`component`},{name:`ExpanderService`,type:`injectable`},{name:`AfterViewChecked`,type:`interface`}]}}],modules:[],miscellaneous:[]};var w=()=>[`shell`];var u=()=>[`typescript`];var h=()=>[`html`];var k=(()=>{class d{constructor(){this.installScript=`npm install --save nxt-json-view`,this.importComponent=`import { JsonViewComponent } from 'nxt-json-view'

@Component({
    ...
    imports: [
        ...
        JsonViewComponent
    ]
})`,this.data=`data = {
    "name": "nxt-json-view",
    "url": "https://github.com/Liquid-JS/nxt-components/tree/master/packages/json-view",
    "string": "github",
    "number": 88,
    "boolean": true,
    "object": {
        "obj1": "obj1",
        "obj2": "obj2",
        "object": {
            "obj11": "obj11",
            "obj22": "obj22"
        },
        "emptyArray": []
    },
    "array": [
        1,
        2,
        3
    ],
    "date": new Date(),
    "null": null
}`,this.includeHTML=`<nxt-json-view [data]="data"></nxt-json-view>`,this.componentDocs=v.components.find(r=>r.selector==`nxt-json-view`),this.inputs=this.componentDocs?.inputsClass.sort((r,o)=>r.line-o.line)??[]}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=sC({type:d,selectors:[[`app-getting-started`]],decls:23,vars:13,consts:[[`title`,`Getting started | nxt-json-view`,`description`,`Getting started with nxt-json-view`],[1,`h4`],[3,`code`,`languages`],[1,`h3`],[3,`inputs`]],template:function(o,p){o&1&&(fy(0,`app-meta`,0),Es(1,`app-content-wrap`)(2,`h1`),K_(3,`Getting started with nxt-json-view`),Vu(),Es(4,`h2`,1),K_(5,`Installing`),Vu(),fy(6,`app-code-block`,2)(7,`br`),Es(8,`h2`,1),K_(9,`Import JSON view component`),Vu(),fy(10,`app-code-block`,2)(11,`br`),Es(12,`h2`,1),K_(13,`Prepare JSON data`),Vu(),fy(14,`app-code-block`,2)(15,`br`),Es(16,`h2`,1),K_(17,`Use it in a template`),Vu(),fy(18,`app-code-block`,2)(19,`br`),Es(20,`h2`,3),K_(21,`Configuration options`),Vu(),fy(22,`app-inputs-table`,4),Vu()),o&2&&(dw(6),dy(`code`,p.installScript)(`languages`,lM(9,w)),dw(4),dy(`code`,p.importComponent)(`languages`,lM(10,u)),dw(4),dy(`code`,p.data)(`languages`,lM(11,u)),dw(4),dy(`code`,p.includeHTML)(`languages`,lM(12,h)),dw(4),dy(`inputs`,p.inputs))},dependencies:[b,Ht,ee,S],encapsulation:2})}}return d})();export{k as GettingStartedComponent};