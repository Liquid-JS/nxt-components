import{t as Ht}from"./chunk-BVCF68--.js";import"./chunk-B8nTF-4C.js";import{n as b,t as S$1}from"./chunk-K9WNeJkw.js";import{$ as Es,Nn as lM,Wt as Vu,bn as fy,dn as dy,gt as K_,nr as sC,un as dw}from"./main-GPK6NSM3.js";var g=()=>[`shell`];var f=()=>[`json`];var S=()=>[`typescript`];var A=(()=>{class l{constructor(){this.installScript=`ng add nxt-sitemap`,this.importGlobal=`ng run project:sitemap`,this.importLocal=`{
    "build": { 
        "..."
    },
    "sitemap": {
        "builder": "nxt-sitemap:sitemap",
        "options": {
            "srcDirectory": "./dist/demo/browser",
            "baseUrl": "https://liquid-js.github.io/nxt-components/demo"
        }
    }
}`,this.includeHTML=`import { DefaultUrlSerializer, UrlSerializer, UrlTree } from '@angular/router'

export class TrailingSlashUrlSerializer extends DefaultUrlSerializer {
    override serialize(tree: UrlTree): string {
        return this._withTrailingSlash(super.serialize(tree))
    }

    private _withTrailingSlash(url: string): string {
        const splitOn = url.indexOf('?') > -1 ? '?' : '#'
        const pathArr = url.split(splitOn)

        if (!pathArr[0].endsWith('/')) {
            const fileName: string = url.substring(url.lastIndexOf('/') + 1)
            if (fileName.indexOf('.') === -1) {
                pathArr[0] += '/'
            }
        }
        return pathArr.join(splitOn)
    }
}

export const appConfig: ApplicationConfig = {
    providers: [
        ...
        {
            provide: UrlSerializer,
            useClass: TrailingSlashUrlSerializer
        },
        ...
    ]
}`}static{this.ɵfac=function(o){return new(o||l)}}static{this.ɵcmp=sC({type:l,selectors:[[`app-sitemap`]],decls:51,vars:12,consts:[[`title`,`nxt-sitemap`,`description`,`Angular builder for generating sitemap from prerendered routes.`],[`href`,`https://github.com/Liquid-JS/nxt-components/blob/master/LICENSE`],[`src`,`https://img.shields.io/github/license/Liquid-JS/nxt-components.svg`,`alt`,`GitHub license`],[`href`,`https://www.npmjs.com/package/nxt-sitemap`],[`src`,`https://img.shields.io/npm/dm/nxt-sitemap.svg`,`alt`,`npm`],[`src`,`https://img.shields.io/npm/v/nxt-sitemap.svg`,`alt`,`scope`],[`href`,`https://liquid-js.github.io/nxt-components/nxt-sitemap`],[1,`no-padding`],[1,`h4`],[3,`code`,`languages`],[`href`,`https://github.com/angular/angular/issues/16051`],[`href`,`https://github.com/angular/angular/issues/16051#issuecomment-575346573`]],template:function(o,p){o&1&&(fy(0,`app-meta`,0),Es(1,`app-content-wrap`)(2,`h1`),K_(3,`Angular Sitemap builder`),Vu(),Es(4,`p`)(5,`a`,1),fy(6,`img`,2),Vu(),K_(7,`\xA0 `),Es(8,`a`,3),fy(9,`img`,4),Vu(),K_(10,`\xA0 `),Es(11,`a`,3),fy(12,`img`,5),Vu()(),Es(13,`p`),K_(14,`This package provides an Angular CLI builder to generate a sitemap from prerendered pages when using `),Es(15,`code`),K_(16,`@angular/ssr`),Vu(),K_(17,`.`),Vu(),Es(18,`ul`)(19,`li`)(20,`a`,6)(21,`strong`),K_(22,`API docs`),Vu()()()(),fy(23,`br`),Es(24,`h2`),K_(25,`Getting started`),Vu(),fy(26,`hr`,7)(27,`br`),Es(28,`h3`,8),K_(29,`Installing`),Vu(),fy(30,`app-code-block`,9)(31,`br`),Es(32,`h3`,8),K_(33,`Configuring the builder`),Vu(),fy(34,`app-code-block`,9)(35,`br`),Es(36,`h3`,8),K_(37,`Generating the sitemap`),Vu(),fy(38,`app-code-block`,9)(39,`br`),Es(40,`h3`,8),K_(41,`Prerendered URLs in Angular`),Vu(),Es(42,`p`),K_(43,`As described in `),Es(44,`a`,10),K_(45,`#16051`),Vu(),K_(46,`, Angular router, by default, removes trailing slashes from URLs; however, when serving prerendered pages most web servers add trailing slash which causes unneccessary redirects and degraded SEO performance. To avoid this, consider including the following code in your app configuration (based on `),Es(47,`a`,11),K_(48,`#16051 (comment)`),Vu(),K_(49,`):`),Vu(),fy(50,`app-code-block`,9),Vu()),o&2&&(dw(30),dy(`code`,p.installScript)(`languages`,lM(8,g)),dw(4),dy(`code`,p.importLocal)(`languages`,lM(9,f)),dw(4),dy(`code`,p.importGlobal)(`languages`,lM(10,g)),dw(12),dy(`code`,p.includeHTML)(`languages`,lM(11,S)))},dependencies:[Ht,S$1,b],encapsulation:2})}}return l})();export{A as AppSitemapComponent};