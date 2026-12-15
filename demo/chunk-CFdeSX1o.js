import{t as Z}from"./chunk-DrYJUzWj.js";import{t as ee}from"./chunk-GOKNfsa4.js";import"./chunk-B08FdiVO.js";import{t as Ht}from"./chunk-DrcXVg6l.js";import"./chunk-Cs1GdUGc.js";import{n as b,t as S$1}from"./chunk-B8t6obm0.js";import{$ as Es,Fn as l_,Gn as o_,Nn as lM,Wt as Vu,ar as s_,bn as fy,ct as Hy,dn as dy,fr as v_,gt as K_,nr as sC,un as dw,ur as u_}from"./main-TTAF535P.js";import"./chunk-DqgNncEN.js";var y={pipes:[{name:`GistFilePipe`,id:`pipe-GistFilePipe-e943cd33ea18ea65dc3111664e7791d09847b0be06621fc0e9afaa38cdb48a2b5dc72ac93914198e0ccffc216d9191a0eaf5ea5836b7b00b34f8378d4aee6e95`,file:`src/extras/gist.ts`,type:`pipe`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,description:``,rawdescription:`
`,properties:[],methods:[{name:`transform`,coverageIgnore:!1,args:[{name:`gist`,type:`Gist | null`,optional:!0,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``},{name:`fileName`,type:`string | null`,optional:!0,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`GistFile | undefined`,typeParameters:[],line:8,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,jsdoctags:[{name:`gist`,type:`Gist | null`,optional:!0,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}},{name:`fileName`,type:`string | null`,optional:!0,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],standalone:!1,ngname:`gistFile`,relationships:{incoming:[],outgoing:[]}}],interfaces:[{name:`ChangeStatus`,id:`interface-ChangeStatus-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`ChangeStatus`,properties:[{name:`additions`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:72,rawdescription:`
`},{name:`deletions`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:73,rawdescription:`
`},{name:`total`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:71,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`Files`,id:`interface-Files-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`Files`,properties:[],indexSignatures:[{id:`index-declaration-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,args:[{name:`fileName`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],returnType:`GistFile`,line:94,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``}],kind:182,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`Gist`,id:`interface-Gist-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`Gist`,properties:[{name:`comments`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:112,rawdescription:`
`},{name:`comments_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:114,rawdescription:`
`},{name:`commits_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:101,rawdescription:`
`},{name:`created_at`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Date`,indexKey:``,optional:!1,description:``,line:109,rawdescription:`
`},{name:`description`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:111,rawdescription:`
`},{name:`files`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Files`,indexKey:``,optional:!1,description:``,line:107,rawdescription:`
`},{name:`forks`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`any[]`,indexKey:``,optional:!1,description:``,line:116,rawdescription:`
`},{name:`forks_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:100,rawdescription:`
`},{name:`git_pull_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:104,rawdescription:`
`},{name:`git_push_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:105,rawdescription:`
`},{name:`history`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`History[]`,indexKey:``,optional:!1,description:``,line:117,rawdescription:`
`},{name:`html_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:106,rawdescription:`
`},{name:`id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:102,rawdescription:`
`},{name:`node_id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:103,rawdescription:`
`},{name:`owner`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Owner`,indexKey:``,optional:!1,description:``,line:115,rawdescription:`
`},{name:`public`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!1,description:``,line:108,rawdescription:`
`},{name:`truncated`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!1,description:``,line:118,rawdescription:`
`},{name:`updated_at`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Date`,indexKey:``,optional:!1,description:``,line:110,rawdescription:`
`},{name:`url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:99,rawdescription:`
`},{name:`user`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`any`,indexKey:``,optional:!0,description:``,line:113,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`GistFile`,id:`interface-GistFile-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`GistFile`,properties:[{name:`content`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:91,rawdescription:`
`},{name:`filename`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:85,rawdescription:`
`},{name:`language`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:87,rawdescription:`
`},{name:`raw_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:88,rawdescription:`
`},{name:`size`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:89,rawdescription:`
`},{name:`truncated`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!1,description:``,line:90,rawdescription:`
`},{name:`type`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:86,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`GistOptions`,id:`interface-GistOptions-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`GistOptions`,properties:[{name:`clientId`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:10,rawdescription:`
`},{name:`clientSecret`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:11,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`HighlightJSOptions`,id:`interface-HighlightJSOptions-d6c60e1d8030dbf4c70ad81259879baeb124fe8d92e289f0d38ef1034bd10db1504b00e981500b74d6e3a8bfd6f9193d3ec704b362170d9b1ccfbd6b6c9fe118`,file:`src/lib/highlight.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`HighlightJSOptions`,properties:[{name:`coreLibraryLoader`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`function`,indexKey:``,optional:!0,description:``,line:17,rawdescription:`
`},{name:`fullLibraryLoader`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`function`,indexKey:``,optional:!0,description:``,line:18,rawdescription:`
`},{name:`highlightOptions`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Partial<HLJSOptions>`,indexKey:``,optional:!0,description:``,line:14,rawdescription:`
`},{name:`languages`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Record<string, () => Promise<LanguageFn>>`,indexKey:``,optional:!0,description:``,line:16,rawdescription:`
`},{name:`lineNumbersLoader`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`function`,indexKey:``,optional:!0,description:``,line:19,rawdescription:`
`},{name:`lineNumbersOptions`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`LineNumbersOptions`,indexKey:``,optional:!0,description:``,line:15,rawdescription:`
`},{name:`themePath`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!0,description:``,line:20,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`History`,id:`interface-History-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`History`,properties:[{name:`change_status`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`ChangeStatus`,indexKey:``,optional:!1,description:``,line:80,rawdescription:`
`},{name:`committed_at`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`Date`,indexKey:``,optional:!1,description:``,line:79,rawdescription:`
`},{name:`url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:81,rawdescription:`
`},{name:`user`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`User`,indexKey:``,optional:!1,description:``,line:77,rawdescription:`
`},{name:`version`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:78,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`LineNumbersOptions`,id:`interface-LineNumbersOptions-d6c60e1d8030dbf4c70ad81259879baeb124fe8d92e289f0d38ef1034bd10db1504b00e981500b74d6e3a8bfd6f9193d3ec704b362170d9b1ccfbd6b6c9fe118`,file:`src/lib/highlight.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`LineNumbersOptions`,properties:[{name:`singleLine`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!0,description:``,line:10,rawdescription:`
`},{name:`startFrom`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!0,description:``,line:9,rawdescription:`
`}],indexSignatures:[],kind:172,description:`<p>Full documentation is available here <a href="https://highlightjs.readthedocs.io/en/latest/api.html">https://highlightjs.readthedocs.io/en/latest/api.html</a></p>
`,rawdescription:`

Full documentation is available here https://highlightjs.readthedocs.io/en/latest/api.html
`,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`Owner`,id:`interface-Owner-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`Owner`,properties:[{name:`avatar_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:32,rawdescription:`
`},{name:`events_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:43,rawdescription:`
`},{name:`followers_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:36,rawdescription:`
`},{name:`following_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:37,rawdescription:`
`},{name:`gists_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:38,rawdescription:`
`},{name:`gravatar_id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:33,rawdescription:`
`},{name:`html_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:35,rawdescription:`
`},{name:`id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:30,rawdescription:`
`},{name:`login`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:29,rawdescription:`
`},{name:`node_id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:31,rawdescription:`
`},{name:`organizations_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:41,rawdescription:`
`},{name:`received_events_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:44,rawdescription:`
`},{name:`repos_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:42,rawdescription:`
`},{name:`site_admin`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!1,description:``,line:46,rawdescription:`
`},{name:`starred_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:39,rawdescription:`
`},{name:`subscriptions_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:40,rawdescription:`
`},{name:`type`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:45,rawdescription:`
`},{name:`url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:34,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}},{name:`User`,id:`interface-User-e1ddffe858cb6eea0837ca6efafcf099d77bf6645d26a4b6d34baa8aba6b4a234315494e5d8d7d0e52b1f51b48adb22499a6e969995ad8c2a167f460e4d11ecb`,file:`src/extras/gist.model.ts`,deprecated:!1,deprecationMessage:``,type:`interface`,displayName:`User`,properties:[{name:`avatar_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:53,rawdescription:`
`},{name:`events_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:64,rawdescription:`
`},{name:`followers_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:57,rawdescription:`
`},{name:`following_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:58,rawdescription:`
`},{name:`gists_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:59,rawdescription:`
`},{name:`gravatar_id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:54,rawdescription:`
`},{name:`html_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:56,rawdescription:`
`},{name:`id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`number`,indexKey:``,optional:!1,description:``,line:51,rawdescription:`
`},{name:`login`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:50,rawdescription:`
`},{name:`node_id`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:52,rawdescription:`
`},{name:`organizations_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:62,rawdescription:`
`},{name:`received_events_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:65,rawdescription:`
`},{name:`repos_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:63,rawdescription:`
`},{name:`site_admin`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!1,description:``,line:67,rawdescription:`
`},{name:`starred_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:60,rawdescription:`
`},{name:`subscriptions_url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:61,rawdescription:`
`},{name:`type`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:66,rawdescription:`
`},{name:`url`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:``,line:55,rawdescription:`
`}],indexSignatures:[],kind:172,methods:[],extends:[],relationships:{incoming:[],outgoing:[]}}],injectables:[{name:`HighlightJS`,id:`injectable-HighlightJS-083aa106e1d9ea667b56977793e1d3616956e8dcde3b0751110814d6269cd188aa3764d3271e4463af9d0112a3072b2b309f60cc91313e24a6b97506953e4c99`,file:`src/lib/highlight.service.ts`,coverageIgnore:!1,properties:[{name:`hljs`,coverageIgnore:!1,defaultValue:`this.loader.hljs.value`,deprecated:!1,deprecationMessage:``,type:`unknown`,indexKey:``,optional:!1,description:``,line:12,rawdescription:`
`,modifierKind:[148]}],methods:[],deprecated:!1,deprecationMessage:``,description:``,rawdescription:`
`,extends:[],providedIn:`root`,type:`injectable`,relationships:{incoming:[],outgoing:[]}},{name:`HighlightLoader`,id:`injectable-HighlightLoader-568e1cd7f7499591651501145fb2ecb2b771aa9daf72161f4e766f4fb7137138147c79065a3bc44f5e4af5adbb75435af2e71022c601487ed52c65cdfeaf8929`,file:`src/lib/highlight.loader.ts`,coverageIgnore:!1,properties:[{name:`hljs`,coverageIgnore:!1,defaultValue:`resource({
        loader: () => this.loadLibrary()
            .then(async hljs => {
                if (this.options?.lineNumbersLoader) {
                    const plugin = await this.options.lineNumbersLoader();
                    (hljs as any).lineNumbersBlock = plugin.activateLineNumbers(this.document)
                }

                hljs.configure({
                    __emitter: TokenTreeEmitter
                })

                if (this.options?.highlightOptions)
                    hljs.configure(this.options.highlightOptions)

                return hljs
            })
            .finally(this._t)
    }).asReadonly()`,deprecated:!1,deprecationMessage:``,type:`unknown`,indexKey:``,optional:!1,description:``,line:17,rawdescription:`
`,modifierKind:[148]}],methods:[{name:`setTheme`,coverageIgnore:!1,args:[{name:`path`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`void`,typeParameters:[],line:84,deprecated:!1,deprecationMessage:``,rawdescription:`

Reload theme styles
`,description:`<p>Reload theme styles</p>
`,jsdoctags:[{name:`path`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],deprecated:!1,deprecationMessage:``,description:``,rawdescription:`
`,constructorObj:{name:`constructor`,description:``,deprecated:!1,deprecationMessage:``,args:[],line:37,rawdescription:`
`},extends:[],providedIn:`root`,type:`injectable`,relationships:{incoming:[],outgoing:[]}},{name:`HighlightLoaderStub`,id:`injectable-HighlightLoaderStub-2b41e8c88aabf7226072ba41b90a17d409e3581cfc325e5ce8522c7c59972b68103e945fcaa49a40799beb9ed15c8f89a0a38d29c2a2290cbe695501e5e1de19`,file:`src/test-helpers.ts`,coverageIgnore:!1,properties:[{name:`hljs`,coverageIgnore:!1,defaultValue:`resource({
        loader: () => this.ready
    }).asReadonly()`,deprecated:!1,deprecationMessage:``,type:`unknown`,indexKey:``,optional:!1,description:``,line:18,rawdescription:`
`,modifierKind:[148]},{name:`ready`,coverageIgnore:!1,defaultValue:`new Promise<HLJSApi>((resolve) => {
        (hljs as any).lineNumbersBlock = activateLineNumbers(document)
        resolve(hljs)
    })`,deprecated:!1,deprecationMessage:``,type:`unknown`,indexKey:``,optional:!1,description:``,line:13,rawdescription:`
`}],methods:[],deprecated:!1,deprecationMessage:``,description:``,rawdescription:`
`,extends:[],providedIn:`root`,type:`injectable`,relationships:{incoming:[],outgoing:[]}}],guards:[],interceptors:[],classes:[],directives:[{name:`HighlightAutoDirective`,id:`directive-HighlightAutoDirective-1ae948816a7d8a8df64defd41f6e587026a7d67922426e4506a492a3cf9309a1464edba598c4a814e627008539d6ffc63b01ac0f8abfc82acd521d0730c4f583`,file:`src/lib/highlight-auto.directive.ts`,type:`directive`,description:``,rawdescription:`
`,selector:`[nxtHighlightAuto]`,providers:[{name:`HighlightAutoDirective`,type:`directive`}],hostDirectives:[],standalone:!1,inputsClass:[{name:`nxtHighlightAuto`,coverageIgnore:!1,defaultValue:`undefined`,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:`<p>Code to highlight</p>
`,line:22,rawdescription:`

Code to highlight
`,modifierKind:[148],required:!1},{name:`languages`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string[]`,indexKey:``,optional:!1,description:`<p>An optional array of language names and aliases restricting detection to only those languages</p>
<p>The subset can also be set with configure, but the local parameter overrides the option if set.</p>
`,line:34,rawdescription:`

An optional array of language names and aliases restricting detection to only those languages

The subset can also be set with configure, but the local parameter overrides the option if set.
`,modifierKind:[148],required:!1}],outputsClass:[{name:`highlighted`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`AutoHighlightResult`,indexKey:``,optional:!1,description:`<p>Stream that emits when code string is highlighted</p>
`,line:39,rawdescription:`

Stream that emits when code string is highlighted
`,modifierKind:[148],required:!1}],deprecated:!1,deprecationMessage:``,hostBindings:[],hostListeners:[],propertiesClass:[{name:`highlightResult`,coverageIgnore:!1,defaultValue:`signal<AutoHighlightResult | undefined>(undefined)`,deprecated:!1,deprecationMessage:``,type:`unknown`,indexKey:``,optional:!1,description:`<p>Highlighted result</p>
`,line:27,rawdescription:`

Highlighted result
`,modifierKind:[148],inheritance:{file:`HighlightBase`}},{name:`code`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`InputSignal<string | undefined>`,indexKey:``,optional:!1,description:`<p>Code to highlight</p>
`,line:27,rawdescription:`

Code to highlight
`,modifierKind:[128,148],inheritance:{file:`HighlightBase`}},{name:`highlighted`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`OutputEmitterRef<HighlightResult | AutoHighlightResult | undefined>`,indexKey:``,optional:!1,description:`<p>Stream that emits when code string is highlighted</p>
`,line:37,rawdescription:`

Stream that emits when code string is highlighted
`,modifierKind:[128,148],inheritance:{file:`HighlightBase`}},{name:`hljs`,coverageIgnore:!1,defaultValue:`inject(HighlightJS)`,deprecated:!1,deprecationMessage:``,type:`HighlightJS`,indexKey:``,optional:!1,description:``,line:19,rawdescription:`
`,modifierKind:[124,148],inheritance:{file:`HighlightBase`}}],methodsClass:[{name:`highlightElement`,coverageIgnore:!1,args:[{name:`code`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`any`,typeParameters:[],line:41,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,modifierKind:[124],jsdoctags:[{name:`code`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}],inheritance:{file:`HighlightBase`}}],coverageIgnore:!1,extends:[`HighlightBase`],relationships:{incoming:[],outgoing:[{name:`HighlightBase`,type:`directive`}]}},{name:`HighlightBase`,id:`directive-HighlightBase-3653e10df7334955d4ab5809a4972295d9b803ee8b480e7718bb8ec89434682cf2657d27f116d4b4dd56bbe6ac6a158c65c3dfe86616a1e117bce23ac5a1886a`,file:`src/lib/highlight-base.directive.ts`,type:`directive`,description:``,rawdescription:`
`,providers:[],hostDirectives:[],standalone:!1,inputsClass:[],outputsClass:[],deprecated:!1,deprecationMessage:``,hostBindings:[],hostListeners:[],propertiesClass:[{name:`code`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`InputSignal<string | undefined>`,indexKey:``,optional:!1,description:`<p>Code to highlight</p>
`,line:27,rawdescription:`

Code to highlight
`,modifierKind:[128,148]},{name:`highlighted`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`OutputEmitterRef<HighlightResult | AutoHighlightResult | undefined>`,indexKey:``,optional:!1,description:`<p>Stream that emits when code string is highlighted</p>
`,line:37,rawdescription:`

Stream that emits when code string is highlighted
`,modifierKind:[128,148]},{name:`highlightResult`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`WritableSignal<HighlightResult | AutoHighlightResult | undefined>`,indexKey:``,optional:!1,description:`<p>Highlighted result</p>
`,line:32,rawdescription:`

Highlighted result
`,modifierKind:[128,148]},{name:`hljs`,coverageIgnore:!1,defaultValue:`inject(HighlightJS)`,deprecated:!1,deprecationMessage:``,type:`HighlightJS`,indexKey:``,optional:!1,description:``,line:19,rawdescription:`
`,modifierKind:[124,148]}],methodsClass:[{name:`highlightElement`,coverageIgnore:!1,args:[{name:`code`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`HighlightResult | AutoHighlightResult | undefined`,typeParameters:[],line:88,deprecated:!1,deprecationMessage:``,rawdescription:`

Highlights the code with the loaded Highlight.js, or returns \`undefined\` to show it as text
`,description:`<p>Highlights the code with the loaded Highlight.js, or returns <code>undefined</code> to show it as text</p>
`,modifierKind:[124,128],jsdoctags:[{name:`code`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],coverageIgnore:!1,extends:[],constructorObj:{name:`constructor`,description:``,deprecated:!1,deprecationMessage:``,args:[],line:42,rawdescription:`
`},relationships:{incoming:[{name:`HighlightAutoDirective`,type:`directive`},{name:`HighlightDirective`,type:`directive`}],outgoing:[]}},{name:`HighlightDirective`,id:`directive-HighlightDirective-2bf72409700ae41e8d47834b4bd7f8eb98df2e9fc4cb6bd122e1932350e417e73bbec15581f12852da4db5634e9192720a06228e3dc74116366dae572707b354`,file:`src/lib/highlight.directive.ts`,type:`directive`,description:``,rawdescription:`
`,selector:`[nxtHighlight]`,providers:[{name:`HighlightDirective`,type:`directive`}],hostDirectives:[],standalone:!1,inputsClass:[{name:`nxtHighlight`,coverageIgnore:!1,defaultValue:`undefined`,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:`<p>Code to highlight</p>
`,line:23,rawdescription:`

Code to highlight
`,modifierKind:[148],required:!1},{name:`ignoreIllegals`,coverageIgnore:!1,defaultValue:`undefined`,deprecated:!1,deprecationMessage:``,type:`boolean`,indexKey:``,optional:!1,description:`<p>An optional flag, when set to true it forces highlighting to finish even in case of detecting
illegal syntax for the language instead of throwing an exception</p>
`,line:41,rawdescription:`

An optional flag, when set to true it forces highlighting to finish even in case of detecting
illegal syntax for the language instead of throwing an exception
`,modifierKind:[148],required:!1},{name:`language`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`string`,indexKey:``,optional:!1,description:`<p>The language name highlight only one language</p>
<p>Without it, or with a language that isn&#39;t loaded, the code shows as text.</p>
`,line:35,rawdescription:`

The language name highlight only one language

Without it, or with a language that isn't loaded, the code shows as text.
`,modifierKind:[148],required:!1}],outputsClass:[{name:`highlighted`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`HighlightResult`,indexKey:``,optional:!1,description:`<p>Stream that emits when code string is highlighted</p>
`,line:48,rawdescription:`

Stream that emits when code string is highlighted
`,modifierKind:[148],required:!1}],deprecated:!1,deprecationMessage:``,hostBindings:[],hostListeners:[],propertiesClass:[{name:`highlightResult`,coverageIgnore:!1,defaultValue:`signal<HighlightResult | undefined>(undefined)`,deprecated:!1,deprecationMessage:``,type:`unknown`,indexKey:``,optional:!1,description:`<p>Highlighted result</p>
`,line:28,rawdescription:`

Highlighted result
`,modifierKind:[148],inheritance:{file:`HighlightBase`}},{name:`code`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`InputSignal<string | undefined>`,indexKey:``,optional:!1,description:`<p>Code to highlight</p>
`,line:27,rawdescription:`

Code to highlight
`,modifierKind:[128,148],inheritance:{file:`HighlightBase`}},{name:`highlighted`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`OutputEmitterRef<HighlightResult | AutoHighlightResult | undefined>`,indexKey:``,optional:!1,description:`<p>Stream that emits when code string is highlighted</p>
`,line:37,rawdescription:`

Stream that emits when code string is highlighted
`,modifierKind:[128,148],inheritance:{file:`HighlightBase`}},{name:`hljs`,coverageIgnore:!1,defaultValue:`inject(HighlightJS)`,deprecated:!1,deprecationMessage:``,type:`HighlightJS`,indexKey:``,optional:!1,description:``,line:19,rawdescription:`
`,modifierKind:[124,148],inheritance:{file:`HighlightBase`}}],methodsClass:[{name:`highlightElement`,coverageIgnore:!1,args:[{name:`code`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``}],optional:!1,returnType:`any`,typeParameters:[],line:50,deprecated:!1,deprecationMessage:``,rawdescription:`
`,description:``,jsdoctags:[{name:`code`,type:`string`,optional:!1,dotDotDotToken:!1,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}],inheritance:{file:`HighlightBase`}}],coverageIgnore:!1,extends:[`HighlightBase`],relationships:{incoming:[],outgoing:[{name:`HighlightBase`,type:`directive`}]}},{name:`HighlightLineNumbersDirective`,id:`directive-HighlightLineNumbersDirective-313fc47d4415972524446d877493a4ef53b61aab58cdf56a5b4b4a5e3bfc384d0f399108d0ff8c37fdf9598cd50df6f3487ac576f226ca583a97ccdb2f0e51a2`,file:`src/line-numbers/line-numbers.directive.ts`,type:`directive`,description:``,rawdescription:`
`,selector:`[nxtHighlight][lineNumbers], [nxtHighlightAuto][lineNumbers]`,providers:[],hostDirectives:[],standalone:!1,inputsClass:[{name:`singleLine`,coverageIgnore:!1,defaultValue:`this.options?.singleLine`,deprecated:!1,deprecationMessage:``,type:`boolean | undefined`,indexKey:``,optional:!1,description:``,line:28,rawdescription:`
`,modifierKind:[148],required:!1},{name:`startFrom`,coverageIgnore:!1,defaultValue:`this.options?.startFrom`,deprecated:!1,deprecationMessage:``,type:`number | undefined`,indexKey:``,optional:!1,description:``,line:24,rawdescription:`
`,modifierKind:[148],required:!1}],outputsClass:[],deprecated:!1,deprecationMessage:``,hostBindings:[],hostListeners:[],propertiesClass:[],methodsClass:[],coverageIgnore:!1,extends:[],constructorObj:{name:`constructor`,description:``,deprecated:!1,deprecationMessage:``,args:[],line:30,rawdescription:`
`},relationships:{incoming:[],outgoing:[]}}],components:[],modules:[],miscellaneous:{variables:[{name:`NXT_HIGHLIGHT_FILE_LOCATION`,ctype:`miscellaneous`,subtype:`variable`,file:`src/extras/code-file-location.ts`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`unknown`,defaultValue:`new InjectionToken<CodeFileLocation>('NXT_HIGHLIGHT_FILE_LOCATION', {
    providedIn: 'root',
    factory: CODE_FILE_LOCATION_FACTORY
})`,rawdescription:"Injection token used to provide the current location to `codeFromUrl` pipe.\nUsed to handle server-side rendering and to stub out during unit tests.",description:`<p>Injection token used to provide the current location to <code>codeFromUrl</code> pipe.
Used to handle server-side rendering and to stub out during unit tests.</p>
`}],functions:[{name:`activateLineNumbers`,file:`src/line-numbers/line-numbers-lib.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`activateLineNumbers`,args:[{name:`document`,type:`Document`,deprecated:!1,deprecationMessage:``}],jsdoctags:[{name:`document`,type:`Document`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`afterTimeout`,file:`src/test-helpers.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`afterTimeout`,args:[{name:`timeout`,type:`number`,deprecated:!1,deprecationMessage:``}],returnType:`Promise<void>`,jsdoctags:[{name:`timeout`,type:`number`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`fileResource`,file:`src/extras/code-loader.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:`Code resource by URL`,description:`<p>Code resource by URL</p>
`,displayName:`fileResource`,args:[{name:`url`,deprecated:!1,deprecationMessage:``},{name:`_options`,deprecated:!1,deprecationMessage:``,defaultValue:`{}`}],jsdoctags:[{name:{pos:1640,end:1643,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`url`},deprecated:!1,deprecationMessage:``,tagName:{pos:1634,end:1639,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`param`},comment:`<p>File raw link</p>
`},{name:`_options`,deprecated:!1,deprecationMessage:``,defaultValue:`{}`,tagName:{text:`param`}}]},{name:`gistResource`,file:`src/extras/code-loader.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:`Gist resource by id`,description:`<p>Gist resource by id</p>
`,displayName:`gistResource`,args:[{name:`id`,deprecated:!1,deprecationMessage:``},{name:`options`,type:`Omit`,deprecated:!1,deprecationMessage:``,optional:!0}],jsdoctags:[{name:{pos:2454,end:2456,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`id`},deprecated:!1,deprecationMessage:``,tagName:{pos:2448,end:2453,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`param`},comment:`<p>Gist ID</p>
`},{name:`options`,type:`Omit`,deprecated:!1,deprecationMessage:``,optional:!0,tagName:{text:`param`}}]},{name:`provideGistOptions`,file:`src/extras/gist.model.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`provideGistOptions`,args:[{name:`options`,type:`GistOptions`,deprecated:!1,deprecationMessage:``}],returnType:`Provider[]`,jsdoctags:[{name:`options`,type:`GistOptions`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]},{name:`provideHighlightOptions`,file:`src/lib/highlight.model.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`provideHighlightOptions`,args:[{name:`options`,type:`HighlightJSOptions`,deprecated:!1,deprecationMessage:``}],jsdoctags:[{name:`options`,type:`HighlightJSOptions`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],typealiases:[],enumerations:[],groupedVariables:{"src/extras/code-file-location.ts":[{name:`NXT_HIGHLIGHT_FILE_LOCATION`,ctype:`miscellaneous`,subtype:`variable`,file:`src/extras/code-file-location.ts`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,type:`unknown`,defaultValue:`new InjectionToken<CodeFileLocation>('NXT_HIGHLIGHT_FILE_LOCATION', {
    providedIn: 'root',
    factory: CODE_FILE_LOCATION_FACTORY
})`,rawdescription:"Injection token used to provide the current location to `codeFromUrl` pipe.\nUsed to handle server-side rendering and to stub out during unit tests.",description:`<p>Injection token used to provide the current location to <code>codeFromUrl</code> pipe.
Used to handle server-side rendering and to stub out during unit tests.</p>
`}]},groupedFunctions:{"src/line-numbers/line-numbers-lib.ts":[{name:`activateLineNumbers`,file:`src/line-numbers/line-numbers-lib.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`activateLineNumbers`,args:[{name:`document`,type:`Document`,deprecated:!1,deprecationMessage:``}],jsdoctags:[{name:`document`,type:`Document`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],"src/test-helpers.ts":[{name:`afterTimeout`,file:`src/test-helpers.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`afterTimeout`,args:[{name:`timeout`,type:`number`,deprecated:!1,deprecationMessage:``}],returnType:`Promise<void>`,jsdoctags:[{name:`timeout`,type:`number`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],"src/extras/code-loader.ts":[{name:`fileResource`,file:`src/extras/code-loader.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:`Code resource by URL`,description:`<p>Code resource by URL</p>
`,displayName:`fileResource`,args:[{name:`url`,deprecated:!1,deprecationMessage:``},{name:`_options`,deprecated:!1,deprecationMessage:``,defaultValue:`{}`}],jsdoctags:[{name:{pos:1640,end:1643,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`url`},deprecated:!1,deprecationMessage:``,tagName:{pos:1634,end:1639,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`param`},comment:`<p>File raw link</p>
`},{name:`_options`,deprecated:!1,deprecationMessage:``,defaultValue:`{}`,tagName:{text:`param`}}]},{name:`gistResource`,file:`src/extras/code-loader.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:`Gist resource by id`,description:`<p>Gist resource by id</p>
`,displayName:`gistResource`,args:[{name:`id`,deprecated:!1,deprecationMessage:``},{name:`options`,type:`Omit`,deprecated:!1,deprecationMessage:``,optional:!0}],jsdoctags:[{name:{pos:2454,end:2456,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`id`},deprecated:!1,deprecationMessage:``,tagName:{pos:2448,end:2453,kind:80,id:0,flags:16777216,transformFlags:0,escapedText:`param`},comment:`<p>Gist ID</p>
`},{name:`options`,type:`Omit`,deprecated:!1,deprecationMessage:``,optional:!0,tagName:{text:`param`}}]}],"src/extras/gist.model.ts":[{name:`provideGistOptions`,file:`src/extras/gist.model.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`provideGistOptions`,args:[{name:`options`,type:`GistOptions`,deprecated:!1,deprecationMessage:``}],returnType:`Provider[]`,jsdoctags:[{name:`options`,type:`GistOptions`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}],"src/lib/highlight.model.ts":[{name:`provideHighlightOptions`,file:`src/lib/highlight.model.ts`,ctype:`miscellaneous`,subtype:`function`,coverageIgnore:!1,deprecated:!1,deprecationMessage:``,rawdescription:``,description:``,displayName:`provideHighlightOptions`,args:[{name:`options`,type:`HighlightJSOptions`,deprecated:!1,deprecationMessage:``}],jsdoctags:[{name:`options`,type:`HighlightJSOptions`,deprecated:!1,deprecationMessage:``,tagName:{text:`param`}}]}]},groupedEnumerations:{},groupedTypeAliases:{}}};var j=()=>[`shell`];var C=()=>[`typescript`];var O=()=>[`html`];var L=(e,l)=>l.selector;function S(e,l){e&1&&fy(0,`br`)}function k(e,l){if(e&1&&fy(0,`app-inputs-table`,5),e&2){let i=v_().$implicit;dy(`inputs`,i.inputs)}}function D(e,l){if(e&1&&fy(0,`app-outputs-table`,6),e&2){let i=v_().$implicit;dy(`outputs`,i.outputs)}}function F(e,l){if(e&1&&(o_(0,S,1,0,`br`),Es(1,`h3`,4),K_(2),Vu(),o_(3,k,1,1,`app-inputs-table`,5),o_(4,D,1,1,`app-outputs-table`,6)),e&2){let i=l.$implicit,t=l.$index;s_(t>0?0:-1),dw(2),Hy(i.selector),dw(),s_(i.inputs.length?3:-1),dw(),s_(i.outputs.length?4:-1)}}var U=(()=>{class e{constructor(){this.installScript=`npm install --save nxt-highlightjs highlight.js`,this.loadFull=`import { ApplicationConfig } from '@angular/core'
import { provideHighlightOptions } from 'nxt-highlightjs'

export const appConfig: ApplicationConfig = {
    providers: [
        provideHighlightOptions({
            fullLibraryLoader: () => import('highlight.js').then(r => r.default)
        })
    ]
}`,this.loadConfig=`import { ApplicationConfig } from '@angular/core'
import { provideHighlightOptions } from 'nxt-highlightjs'

export const appConfig: ApplicationConfig = {
    providers: [
        provideHighlightOptions({
            coreLibraryLoader: () => import('highlight.js/lib/core').then(r => r.default),
            lineNumbersLoader: () => import('nxt-highlightjs/line-numbers'), // Optional, add line numbers if needed
            languages: {
                typescript: () => import('highlight.js/lib/languages/typescript').then(r => r.default),
                css: () => import('highlight.js/lib/languages/css').then(r => r.default),
                xml: () => import('highlight.js/lib/languages/xml').then(r => r.default)
            },
            themePath: 'path-to-theme.css' // Optional, useful for dynamic theme changes
        })
    ]
}`,this.includeHTML=`<pre><code [nxtHighlight]="code"
    language="html"></code></pre>`,this.inps=[`[nxtHighlight]`,`[nxtHighlightAuto]`].map(i=>{let t=[...y.components,...y.directives].find(a=>a.selector==i);return{selector:i,inputs:(t?.inputsClass.sort((a,g)=>a.line-g.line)??[]).map(a=>{if(`defaultValue`in a&&typeof a.defaultValue==`string`){let g=a.defaultValue?.match(/alias:[\s\n\r]*["']([^"']+)["']/);g?.[1]&&(a.name=g[1]),a.defaultValue=a.defaultValue.split(`,`)[0]}return a}),outputs:t?.outputsClass.sort((a,g)=>a.line-g.line)??[]}})}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=sC({type:e,selectors:[[`app-getting-started`]],decls:24,vars:12,consts:[[`title`,`Getting started | nxt-highlightjs`,`description`,`Getting started with Angular highlightjs`],[1,`h4`],[3,`code`,`languages`],[1,`h3`],[1,`h5`],[3,`inputs`],[3,`outputs`]],template:function(t,p){t&1&&(fy(0,`app-meta`,0),Es(1,`app-content-wrap`)(2,`h1`),K_(3,`Getting started with nxt-highlightjs`),Vu(),Es(4,`h2`,1),K_(5,`Installing`),Vu(),fy(6,`app-code-block`,2)(7,`br`),Es(8,`h2`,1),K_(9,`Load and configure Highlight.js`),Vu(),fy(10,`app-code-block`,2)(11,`br`),Es(12,`p`),K_(13,`Above code loads the entire Highlight.js library. To improve performance you might want to load only the core library and neccesary languages.`),Vu(),fy(14,`app-code-block`,2)(15,`br`),Es(16,`h2`,1),K_(17,`Include it in HTML template`),Vu(),fy(18,`app-code-block`,2)(19,`br`),Es(20,`h2`,3),K_(21,`Configuration options`),Vu(),l_(22,F,5,4,null,null,L),Vu()),t&2&&(dw(6),dy(`code`,p.installScript)(`languages`,lM(8,j)),dw(4),dy(`code`,p.loadFull)(`languages`,lM(9,C)),dw(4),dy(`code`,p.loadConfig)(`languages`,lM(10,C)),dw(4),dy(`code`,p.includeHTML)(`languages`,lM(11,O)),dw(4),u_(p.inps))},dependencies:[S$1,b,Ht,ee,Z],encapsulation:2})}}return e})();export{U as GettingStartedComponent};