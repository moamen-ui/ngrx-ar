import{d as h,a9 as $,b3 as H,ax as z,v as G,D as k,b4 as V,ɵ as S,w as E,F as j,y as r,G as D,B as o,ad as R,q as c,a1 as x,U as L,am as T,H as a,n as b,a6 as m,$ as W,V as N,o as U,p as B,W as Q,Z as v,b5 as Y,aw as Z,a7 as C,a5 as f,Y as J,_ as K,a4 as X,S as A,x as nn,b6 as en,aa as tn,b7 as rn,b8 as on,L as an,ac as sn,f as F,b9 as cn,z as ln}from"./index-PVvJCPwk.js";import{S as y}from"./site-title-DAbokMYK.js";const dn=["article"],pn=["*"],gn=i=>({paddingInlineStart:i});function _n(i,e){i&1&&(r(0,"mat-icon"),c(1,"keyboard_arrow_up"),o())}function un(i,e){i&1&&(r(0,"mat-icon"),c(1,"keyboard_arrow_down"),o())}function hn(i,e){if(i&1){const n=Q();r(0,"a",5),R("click",function(s){const l=J(n).$implicit,p=v();return K(p.navigateToHeading(s,l))}),r(1,"bdi"),c(2),o()()}if(i&2){const n=e.$implicit,t=v();Y(Z(7,gn,24+(n.level-2)*8+"px")),W("active",t.activeHeadingId()===n.id),C("href",n.url,X),a(),b("dir",n.ltr?"ltr":null),a(),f(n.text)}}const g=class g{constructor(){this.router=h($),this.location=h(H),this.title=h(z),this.articleRef=G.required("article"),this.headings=k([]),this.activeHeadingId=k(null),this.isMenuOpen=k(!1),V(()=>{this.mutationObserver=new MutationObserver(()=>this.collectHeadings()),this.mutationObserver.observe(this.articleRef().nativeElement,{childList:!0,subtree:!0}),this.collectHeadings()})}ngOnDestroy(){this.title.setTitle(y),this.mutationObserver?.disconnect(),this.intersectionObserver?.disconnect()}navigateToHeading(e,n){e.preventDefault(),this.router.navigate([],{fragment:n.id}).then(()=>{const t=document.getElementById(n.id);if(t){const s=window?.matchMedia("(prefers-reduced-motion: reduce)")?.matches;t.scrollIntoView({behavior:s?"auto":"smooth"})}})}collectHeadings(){const e=this.articleRef().nativeElement,n=this.location.prepareExternalUrl(this.router.url.split("#")[0]),t=e.querySelectorAll('a[href^="#"]');for(const d of Array.from(t))d.setAttribute("href",`${n}${d.getAttribute("href")}`);const s=e.querySelectorAll("h1, h2, h3, h4, h5, h6"),l=[];for(const d of Array.from(s)){const M=d.textContent??"",O=d.getAttribute("data-id")??M.toLowerCase().replaceAll(" ","-").replaceAll(":","").replaceAll("@","").replaceAll("/","-");d.id=O;const q=`${n}#${O}`;l.push({level:parseInt(d.tagName[1]),text:M,ltr:!/[\u0600-\u06ff]/.test(M),id:O,url:q})}this.headings.set(l);const p=e.querySelector("h1")?.textContent?.trim();this.title.setTitle(p?`${p} • ${y}`:y),this.watchHeadings()}watchHeadings(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=void 0),this.intersectionObserver=new IntersectionObserver(n=>{const t=n.filter(l=>l.isIntersecting),s=this.headings().find(l=>t.some(p=>p.target.id===l.id));s&&this.activeHeadingId.set(s.id)},{threshold:1});const e=this.articleRef().nativeElement.querySelectorAll("h1, h2, h3, h4, h5, h6");for(const n of Array.from(e))this.intersectionObserver.observe(n)}};g.ɵfac=function(n){return new(n||g)},g.ɵcmp=S({type:g,selectors:[["ngrx-markdown-article"]],viewQuery:function(n,t){n&1&&U(t.articleRef,dn,5),n&2&&B()},ngContentSelectors:pn,decls:12,vars:4,consts:[["article",""],["aria-label","في هذه الصفحة",1,"page-menu"],["type","button","aria-label","فهرس المحتويات",1,"content-menu",3,"click"],[1,"content-menu-holder"],[3,"href","style","active"],[3,"click","href"]],template:function(n,t){n&1&&(j(),r(0,"article",null,0),D(2),o(),r(3,"nav",1)(4,"button",2),R("click",function(){return t.isMenuOpen.set(!t.isMenuOpen())}),r(5,"mat-icon"),c(6,"library_books"),o(),x(7,_n,2,0,"mat-icon")(8,un,2,0,"mat-icon"),o(),r(9,"div",3),L(10,hn,3,9,"a",4,T),o()()),n&2&&(a(4),b("aria-expanded",t.isMenuOpen()),a(3),m(t.isMenuOpen()?7:8),a(2),W("open",t.isMenuOpen()),a(),N(t.headings()))},dependencies:[E],styles:[`[_nghost-%COMP%] {
  display: block;
  width: 100%;
  position: relative;
  padding-inline-end: 240px;
}
@media only screen and (max-width: 1280px) {
  [_nghost-%COMP%] {
    padding-top: 40px;
    padding-inline-end: 0px;
    display: flex;
    flex-direction: column-reverse;
  }
}

.page-menu[_ngcontent-%COMP%] {
  display: flex;
  width: 240px;
  flex-direction: column;
  gap: 6px;
  position: fixed;
  top: calc(var(--%NS%top-banner-height, 0px) + 24px);
  inset-inline-end: 24px;
  margin: 0;
  padding: 0;
  border-inline-start: 1px solid var(--%NS%ngrx-border-color);
}
@media only screen and (max-width: 1280px) {
  .page-menu[_ngcontent-%COMP%] {
    position: relative;
    top: 0;
    width: 100%;
    padding: 24px 24px 0;
    inset-inline-end: 0px;
  }
}

.page-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  color: var(--%NS%ngrx-text-muted);
  font-size: 13px;
  border-inline-start: 2px solid transparent;
}

.page-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  color: var(--%NS%ngrx-text-primary);
}

.page-menu[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {
  color: var(--%NS%ngrx-text-primary);
  border-color: var(--%NS%ngrx-accent);
}

.content-menu-holder[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
@media only screen and (max-width: 1280px) {
  .content-menu-holder[_ngcontent-%COMP%] {
    display: none;
  }
  .content-menu-holder.open[_ngcontent-%COMP%] {
    display: flex;
  }
}

.content-menu[_ngcontent-%COMP%] {
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  background: var(--%NS%ngrx-bg-content-menu);
  border: none;
  border-radius: 5px;
  color: inherit;
  display: flex;
  margin-bottom: 10px;
  cursor: pointer;
  display: none;
}
@media only screen and (max-width: 1280px) {
  .content-menu[_ngcontent-%COMP%] {
    display: flex;
  }
}
.content-menu[_ngcontent-%COMP%]:hover {
  background: var(--%NS%ngrx-bg-content-menu-hover);
}

article[_ngcontent-%COMP%] {
  max-width: 960px;
  width: calc(100% - 120px);
  padding: 24px;
  margin: 0 auto;
}
@media only screen and (max-width: 1500px) {
  article[_ngcontent-%COMP%] {
    margin: 0px;
  }
}
@media only screen and (max-width: 1280px) {
  article[_ngcontent-%COMP%] {
    max-width: 100%;
    width: 100%;
    margin: 0px;
  }
}

article[_ngcontent-%COMP%]     h1 {
  font-size: 32px;
}



article[_ngcontent-%COMP%]     p:not(ngrx-alert p), 
article[_ngcontent-%COMP%]     li {
  color: var(--%NS%ngrx-text-secondary);
}

article[_ngcontent-%COMP%]     code:not(pre code) {
  font-weight: 600;
}

article[_ngcontent-%COMP%]     table {
  border-collapse: collapse;
  border-top: 1px solid var(--%NS%ngrx-border-color);
  border-inline-start: 1px solid var(--%NS%ngrx-border-color);
  border-inline-end: 1px solid var(--%NS%ngrx-border-color);
  margin: 14px 0;
}
@media only screen and (max-width: 1280px) {
  article[_ngcontent-%COMP%]     table {
    display: block;
    overflow-x: scroll;
  }
}

article[_ngcontent-%COMP%]     table thead {
  background-color: var(--%NS%ngrx-table-header-bg);
  font-family: "Thmanyah Sans", "Oxanium", sans-serif;
}

article[_ngcontent-%COMP%]     table tr {
  border-bottom: 1px solid var(--%NS%ngrx-border-color);
}

article[_ngcontent-%COMP%]     table th, 
article[_ngcontent-%COMP%]     table td {
  padding: 16px;
  text-align: start;
}

article[_ngcontent-%COMP%]     table td code {
  white-space: nowrap;
}

article[_ngcontent-%COMP%]     pre:has(code) {
  padding: 16px 20px;
}`]});let w=g;function xn(i,e){i&1&&(r(0,"span"),c(1," > "),o())}function mn(i,e){if(i&1&&(r(0,"span"),c(1),o(),x(2,xn,2,0,"span")),i&2){const n=e.$implicit,t=e.$index,s=v();a(),f(n),a(),m(t<s.parents.length-1?2:-1)}}function fn(i,e){if(i&1&&(r(0,"a",1)(1,"mat-icon"),c(2,"chevron_right"),o(),r(3,"div",3),L(4,mn,3,2,null,null,T),o(),r(6,"span",4),c(7),o()()),i&2){const n=e;C("routerLink",n.url),b("aria-label","الصفحة السابقة: "+n.text),a(4),N(n.parents),a(3),f(n.text)}}function vn(i,e){i&1&&(r(0,"span"),c(1," > "),o())}function bn(i,e){if(i&1&&(r(0,"span"),c(1),o(),x(2,vn,2,0,"span")),i&2){const n=e.$implicit,t=e.$index,s=v();a(),f(n),a(),m(t<s.parents.length-1?2:-1)}}function Cn(i,e){if(i&1&&(r(0,"a",1)(1,"div",3),L(2,bn,3,2,null,null,T),o(),r(4,"span",4),c(5),o(),r(6,"mat-icon"),c(7,"chevron_left"),o()()),i&2){const n=e;C("routerLink",n.url),b("aria-label","الصفحة التالية: "+n.text),a(2),N(n.parents),a(3),f(n.text)}}const _=class _{constructor(){this.previousLink=A.required(),this.nextLink=A.required()}};_.ɵfac=function(n){return new(n||_)},_.ɵcmp=S({type:_,selectors:[["ngrx-guide-footer"]],hostAttrs:["role","navigation","aria-label","الصفحة السابقة والتالية"],inputs:{previousLink:[1,"previousLink"],nextLink:[1,"nextLink"]},decls:4,vars:2,consts:[[1,"linkWrapper","previous"],[3,"routerLink"],[1,"linkWrapper","next"],["aria-hidden","true",1,"parents"],["aria-hidden","true",1,"linkText"]],template:function(n,t){if(n&1&&(r(0,"div",0),x(1,fn,8,3,"a",1),o(),r(2,"div",2),x(3,Cn,8,3,"a",1),o()),n&2){let s,l;a(),m((s=t.previousLink())?1:-1,s),a(2),m((l=t.nextLink())?3:-1,l)}},dependencies:[nn,E],styles:[`[_nghost-%COMP%] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  width: 960px;
  padding-top: 24px;
  margin-top: 24px;
  border-top: 1px solid var(--%NS%ngrx-border-color);
}
@media only screen and (max-width: 1280px) {
  [_nghost-%COMP%] {
    width: 100%;
  }
}
@media only screen and (max-width: 480px) {
  [_nghost-%COMP%] {
    grid-template-columns: 1fr;
  }
}

.linkWrapper[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  display: grid;
  column-gap: 16px;
  width: 100%;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--%NS%ngrx-border-color);
  align-items: center;
  transition: border-color 200ms;
  height: 100%;
}

.linkWrapper.previous[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  grid-template-areas: "icon parents" "icon linkText";
  grid-template-columns: 32px 1fr;
}

.linkWrapper.next[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  grid-template-areas: "parents icon" "linkText icon";
  grid-template-columns: 1fr 32px;
  text-align: end;
}

.parents[_ngcontent-%COMP%] {
  grid-area: parents;
  color: var(--%NS%ngrx-text-faint);
  font-weight: 600;
  font-size: 12px;
}

.parents[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  display: inline-block;
  margin-inline-end: 4px;
}

mat-icon[_ngcontent-%COMP%] {
  grid-area: icon;
  font-size: 32px;
  position: relative;
  top: -2px;
  color: var(--%NS%ngrx-text-faint);
  transition: color 200ms;
}

.linkText[_ngcontent-%COMP%] {
  grid-area: linkText;
}

.linkWrapper[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  border-color: var(--%NS%ngrx-accent);
}

.linkWrapper[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {
  color: var(--%NS%ngrx-accent);
}`]});let P=_;const u=class u{constructor(){this.router=h($),this.guideMenuService=h(en),this.location=h(H),this.path=tn(this.router.events.pipe(rn(e=>e instanceof on),an(()=>this.location.path(!1)),sn(this.location.path(!1)))),this.previousLink=F(()=>{const e=this.path();return e?this.guideMenuService.getPreviousLink(e):null}),this.nextLink=F(()=>{const e=this.path();return e?this.guideMenuService.getNextLink(e):null})}};u.ɵfac=function(n){return new(n||u)},u.ɵcmp=S({type:u,selectors:[["ngrx-guide-page"]],decls:3,vars:2,consts:[[3,"previousLink","nextLink"]],template:function(n,t){n&1&&(r(0,"ngrx-markdown-article"),ln(1,"router-outlet")(2,"ngrx-guide-footer",0),o()),n&2&&(a(2),C("previousLink",t.previousLink())("nextLink",t.nextLink()))},dependencies:[cn,w,P],styles:[`[_nghost-%COMP%] {
  display: block;
}`]});let I=u;export{I as default};
