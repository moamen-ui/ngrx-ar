import{S as u,f as k,ɵ as _,u as J,w as Q,ah as W,M as X,t as Y,y as i,q as m,B as a,a7 as s,a4 as nn,ai as en,d as R,aj as tn,ak as rn,al as L,U as q,am as U,V as E,z as c,H as r,a5 as d,a1 as x,a6 as y,an as S,Z as w,ao as N,ap as F,aq as on,j as sn,l as j,k as an,a2 as mn,ar as cn,as as ln,at as K,au as pn,av as dn,aw as gn,ax as xn,ay as yn,az as un,aA as _n,aB as bn}from"./index-PVvJCPwk.js";import{S as A}from"./site-title-DAbokMYK.js";const b=class b{constructor(){this.fileUrlPath=u.required(),this.url=k(()=>{const[,e]=this.fileUrlPath().split("dist/");return`https://github.com/ngrx/platform/blob/main/${e.replace(".d.ts",".ts")}`})}};b.ɵfac=function(n){return new(n||b)},b.ɵcmp=_({type:b,selectors:[["ngrx-symbol-code-link"]],inputs:{fileUrlPath:[1,"fileUrlPath"]},decls:5,vars:1,consts:[["mat-stroked-button","","target","_blank","rel","noopener noreferrer",3,"href"],["dir","rtl"]],template:function(n,o){n&1&&(i(0,"a",0)(1,"mat-icon"),m(2,"code"),a(),i(3,"bdi",1),m(4,"عرض الشيفرة المصدرية على GitHub"),a()()),n&2&&s("href",o.url(),nn)},dependencies:[J,Q,W,X,Y],styles:[`a[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {
  margin-inline: -4px 8px !important;
}`]});let B=b;const f=class f{constructor(){this.marked=new en,this.domSanitizer=R(tn)}transform(e){return this.domSanitizer.bypassSecurityTrustHtml(this.marked.parseInline(e))}};f.ɵfac=function(n){return new(n||f)},f.ɵpipe=rn({name:"ngrxInlineMarkdown",type:f,pure:!0});let v=f;function fn(t,e){if(t&1&&(i(0,"div",0)(1,"code",1),m(2),a(),i(3,"code",2),m(4),a(),c(5,"ngrx-symbol-excerpt",3),a()),t&2){const n=e.$implicit;r(2),d("@type"),r(2),d(n.name),r(),s("excerptTokens",n.excerptTokens)}}const h=class h{constructor(){this.symbol=u.required(),this.params=k(()=>(this.symbol().typeParameters||[]).map(n=>({name:n.typeParameterName,excerptTokens:[...this.symbol().excerptTokens.slice(n.constraintTokenRange.startIndex,n.constraintTokenRange.endIndex)]})))}};h.ɵfac=function(n){return new(n||h)},h.ɵcmp=_({type:h,selectors:[["ngrx-symbol-type-params"]],inputs:{symbol:[1,"symbol"]},decls:2,vars:0,consts:[[1,"param"],[1,"paramSymbol"],[1,"name"],[3,"excerptTokens"]],template:function(n,o){n&1&&q(0,fn,6,3,"div",0,U),n&2&&E(o.params())},dependencies:[L],styles:[`[_nghost-%COMP%] {
  display: block;
  border-top: 1px solid var(--%NS%ngrx-border-color);
}

.param[_ngcontent-%COMP%] {
  display: grid;
  padding: 8px;
  align-items: center;
  grid-template-columns: 96px 112px 1fr;
  gap: 16px;
}

.param[_ngcontent-%COMP%]:last-child {
  border-bottom: 1px solid var(--%NS%ngrx-border-color);
}

.paramSymbol[_ngcontent-%COMP%] {
  font-weight: 700;
  color: var(--%NS%ngrx-link);
}

code[_ngcontent-%COMP%] {
  font-family: "Oxanium", sans-serif;
  padding: 0.25em 0.5em;
  border-radius: 4px;
  font-size: 15px;
}`]});let z=h;function hn(t,e){t&1&&(i(0,"code",2),m(1),a()),t&2&&(r(),d("@param"))}function Cn(t,e){t&1&&(i(0,"code",2),m(1),a()),t&2&&(r(),d("@optional"))}function Mn(t,e){if(t&1&&(c(0,"p",4),S(1,"ngrxInlineMarkdown")),t&2){const n=w().$implicit;s("innerHtml",N(1,1,n.description),F)}}function Pn(t,e){if(t&1&&(i(0,"div",0)(1,"div",1),x(2,hn,2,1,"code",2)(3,Cn,2,1,"code",2),i(4,"code",3),m(5),a(),x(6,Mn,2,3,"p",4),a(),c(7,"ngrx-symbol-excerpt",5),a()),t&2){const n=e.$implicit;r(2),y(n.required?2:3),r(3),d(n.name),r(),y(n.description?6:-1),r(),s("excerptTokens",n.excerptTokens)}}const C=class C{constructor(){this.symbol=u.required(),this.params=k(()=>(this.symbol().parameters||[]).map(n=>{const o=this.symbol().docs.params.find(p=>p.name===n.parameterName);return{name:n.parameterName,required:!n.isOptional,excerptTokens:this.symbol().excerptTokens.slice(n.parameterTypeTokenRange.startIndex,n.parameterTypeTokenRange.endIndex),description:o?.description||""}}))}};C.ɵfac=function(n){return new(n||C)},C.ɵcmp=_({type:C,selectors:[["ngrx-symbol-params"]],inputs:{symbol:[1,"symbol"]},decls:2,vars:0,consts:[[1,"param"],[1,"header"],[1,"paramSymbol"],[1,"name"],[3,"innerHtml"],[3,"excerptTokens"]],template:function(n,o){n&1&&q(0,Pn,8,4,"div",0,U),n&2&&E(o.params())},dependencies:[L,v],styles:[`[_nghost-%COMP%] {
  display: block;
  border-top: 1px solid var(--%NS%ngrx-border-color);
}

.param[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  padding: 8px;
}

.header[_ngcontent-%COMP%] {
  display: grid;
  align-items: center;
  grid-template-columns: 96px 112px 1fr;
  gap: 16px;
}

.paramSymbol[_ngcontent-%COMP%] {
  font-weight: 700;
  color: var(--%NS%ngrx-link);
}

code[_ngcontent-%COMP%] {
  font-family: "Oxanium", sans-serif;
  padding: 0.25em 0.5em;
  border-radius: 4px;
  font-size: 15px;
}

p[_ngcontent-%COMP%] {
  font-size: 13px;
  padding: 0;
  margin: 0;
}`]});let H=C;function Tn(t,e){if(t&1&&(i(0,"div",0)(1,"h4"),m(2),a(),c(3,"div",1),S(4,"ngrxInlineMarkdown"),c(5,"ngrx-symbol-excerpt",2),a()),t&2){const n=e;r(2),d("@returns"),r(),s("innerHtml",N(4,3,n.description),F),r(2),s("excerptTokens",n.excerptTokens)}}const M=class M{constructor(){this.symbol=u.required(),this.returns=k(()=>{const e=this.symbol(),n=e.returnTypeTokenRange;if(n)return{description:e.docs.returns,excerptTokens:e.excerptTokens.slice(n.startIndex,n.endIndex)}})}};M.ɵfac=function(n){return new(n||M)},M.ɵcmp=_({type:M,selectors:[["ngrx-symbol-returns"]],inputs:{symbol:[1,"symbol"]},decls:1,vars:1,consts:[[1,"returns"],[3,"innerHtml"],[3,"excerptTokens"]],template:function(n,o){if(n&1&&x(0,Tn,6,5,"div",0),n&2){let p;y((p=o.returns())?0:-1,p)}},dependencies:[L,v],styles:[`.returns[_ngcontent-%COMP%] {
  display: grid;
  column-gap: 16px;
  grid-template-areas: "h4 description" "excerpt excerpt";
  grid-template-columns: 104px 1fr;
  padding: 8px;
  align-items: center;
  border-bottom: 1px solid var(--%NS%ngrx-border-color);
}

h4[_ngcontent-%COMP%] {
  grid-area: h4;
  margin: 0;
  font-family: "Oxanium", sans-serif;
  font-size: 15px;
  font-weight: 700;
  padding: 8px;
  color: var(--%NS%ngrx-link);
}

div[_ngcontent-%COMP%] {
  grid-area: description;
  font-size: 13px;
}

ngrx-symbol-excerpt[_ngcontent-%COMP%] {
  grid-area: excerpt;
}`]});let I=M;function On(t,e){if(t&1&&(sn(0,"div",0)(1,"h3"),m(2),j(),an(3,"div",1),S(4,"ngrxMarkdown"),j()),t&2){const n=w();r(2),d("@usageNotes"),r(),mn("innerHTML",N(4,2,n.notes()),F)}}const P=class P{constructor(){this.symbol=u.required(),this.notes=k(()=>this.symbol().docs.usageNotes)}};P.ɵfac=function(n){return new(n||P)},P.ɵcmp=_({type:P,selectors:[["ngrx-symbol-usage-notes"]],inputs:{symbol:[1,"symbol"]},decls:1,vars:1,consts:[[1,"notes"],[3,"innerHTML"]],template:function(n,o){n&1&&x(0,On,5,4,"div",0),n&2&&y(o.notes()?0:-1)},dependencies:[on],styles:[`.notes[_ngcontent-%COMP%] {
  display: block;
  padding: 16px;
  border-bottom: 1px solid var(--%NS%ngrx-border-color);
}

h3[_ngcontent-%COMP%] {
  font-family: "Oxanium", monospace;
  font-size: 15px;
  font-weight: 700;
  margin: 0;
  color: var(--%NS%ngrx-link);
}

code[_ngcontent-%COMP%] {
  background: transparent;
}`]});let $=P;const kn=t=>({deprecated:t});function vn(t,e){if(t&1&&c(0,"ngrx-deprecated-chip",5),t&2){const n=w().$implicit;s("reason",n.docs.deprecated)}}function Sn(t,e){t&1&&(c(0,"p",6),S(1,"ngrxInlineMarkdown")),t&2&&s("innerHtml",N(1,1,e),F)}function wn(t,e){if(t&1&&(i(0,"div",1)(1,"div",2)(2,"div",3),c(3,"code",4),S(4,"ngrxCodeHighlight"),a(),x(5,vn,1,1,"ngrx-deprecated-chip",5),x(6,Sn,2,3,"p",6),a(),c(7,"ngrx-symbol-api",7)(8,"ngrx-symbol-returns",7)(9,"ngrx-symbol-params",7)(10,"ngrx-symbol-type-params",7)(11,"ngrx-symbol-usage-notes",7),a()),t&2){let n;const o=e.$implicit,p=w(2);r(2),s("ngClass",gn(11,kn,o.docs.deprecated)),r(),s("innerHTML",N(4,9,p.getMethodSignature(o)),F),r(2),y(o.docs.deprecated?5:-1),r(),y((n=o.docs.summary)?6:-1,n),r(),s("symbol",o),r(),s("symbol",o),r(),s("symbol",o),r(),s("symbol",o),r(),s("symbol",o)}}function Nn(t,e){if(t&1&&(i(0,"div",0)(1,"h3"),m(2),a(),q(3,wn,12,13,"div",1,U),a()),t&2){const n=w();r(2),d("@methods"),r(),E(n.methods())}}const T=class T{constructor(){this.symbol=u.required(),this.methods=k(()=>{const n=(this.symbol().members??[]).filter(l=>l.kind===cn.Method),[o,p]=n.reduce((l,g)=>(g.docs.deprecated?l[1].push(g):l[0].push(g),l),[[],[]]);return[...o,...p].map(l=>{const g=l.parameters??[];return{...l,simpleParameters:g.map((V,Z)=>({name:V.parameterName,isLast:Z===g.length-1}))}})})}getMethodSeparater(e){return e.isStatic?".":"#"}getMethodSignature(e){const n=this.symbol().name,o=e.isStatic?n:`${n[0].toLowerCase()}${n.slice(1)}`,l=(e.parameters??[]).map(g=>g.parameterName);return`${o}.${e.name}(${l.join(", ")})`}};T.ɵfac=function(n){return new(n||T)},T.ɵcmp=_({type:T,selectors:[["ngrx-symbol-methods"]],inputs:{symbol:[1,"symbol"]},decls:1,vars:1,consts:[[1,"methods"],[1,"method"],[1,"header"],[1,"methodName",3,"ngClass"],[3,"innerHTML"],[3,"reason"],[1,"summary",3,"innerHtml"],[3,"symbol"]],template:function(n,o){n&1&&x(0,Nn,5,1,"div",0),n&2&&y(o.methods().length?0:-1)},dependencies:[ln,K,H,z,I,$,pn,v,dn],styles:[`.methods[_ngcontent-%COMP%] {
  display: block;
  border-top: 1px solid var(--%NS%ngrx-border-color);
}

h3[_ngcontent-%COMP%] {
  font-family: "Oxanium", monospace;
  font-size: 15px;
  font-weight: 700;
  padding: 8px 16px;
  color: var(--%NS%ngrx-link);
}

.method[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  padding: 8px;
}

.header[_ngcontent-%COMP%] {
  display: grid;
  align-items: center;
  grid-template-columns: 1fr max-content;
  grid-template-areas: "name deprecated" "summary summary";
}

.summary[_ngcontent-%COMP%] {
  font-size: 16px;
  margin: 0;
  padding: 8px;
  grid-area: summary;
}

.methodSymbol[_ngcontent-%COMP%] {
  font-weight: 700;
}

.methodName[_ngcontent-%COMP%] {
  padding: 8px;
  display: flex;
  flex-direction: row;
  grid-area: name;
}

.methodName.deprecated[_ngcontent-%COMP%] {
  text-decoration: line-through;
  font-style: italic;
}

code[_ngcontent-%COMP%] {
  font-family: "Oxanium", sans-serif;
  font-size: 18px;
}

ngrx-deprecated-chip[_ngcontent-%COMP%] {
  grid-area: deprecated;
}

.returns[_ngcontent-%COMP%] {
  grid-area: returns;
}

.summary[_ngcontent-%COMP%] {
  grid-area: summary;
}

p[_ngcontent-%COMP%] {
  font-size: 13px;
  padding: 0;
  margin: 0;
}

ngrx-symbol-api[_ngcontent-%COMP%], 
ngrx-symbol-returns[_ngcontent-%COMP%], 
ngrx-symbol-params[_ngcontent-%COMP%], 
ngrx-symbol-type-params[_ngcontent-%COMP%], 
ngrx-symbol-usage-notes[_ngcontent-%COMP%] {
  
  margin-left: 8px;
  border-left: 16px solid var(--%NS%ngrx-border-color);
  border-right: 1px solid var(--%NS%ngrx-border-color);
}`]});let D=T;function Fn(t,e){if(t&1&&(i(0,"div",2),c(1,"ngrx-symbol-header",3)(2,"ngrx-symbol-summary",3)(3,"ngrx-symbol-api",3)(4,"ngrx-symbol-params",3)(5,"ngrx-symbol-type-params",3)(6,"ngrx-symbol-returns",3)(7,"ngrx-symbol-usage-notes",3)(8,"ngrx-symbol-methods",3),a()),t&2){const n=e.$implicit;r(),s("symbol",n),r(),s("symbol",n),r(),s("symbol",n),r(),s("symbol",n),r(),s("symbol",n),r(),s("symbol",n),r(),s("symbol",n),r(),s("symbol",n)}}const O=class O{constructor(){this.summary=u.required();const e=R(xn);yn(()=>e.setTitle(`${this.summary().name} • ${A}`)),R(un).onDestroy(()=>e.setTitle(A))}};O.ɵfac=function(n){return new(n||O)},O.ɵcmp=_({type:O,selectors:[["ngrx-symbol"]],hostAttrs:["dir","ltr"],inputs:{summary:[1,"summary"]},decls:6,vars:2,consts:[[1,"header"],[3,"fileUrlPath"],[1,"symbol-call-signature"],[3,"symbol"]],template:function(n,o){n&1&&(i(0,"div",0)(1,"h1"),m(2),a(),c(3,"ngrx-symbol-code-link",1),a(),q(4,Fn,9,8,"div",2,U)),n&2&&(r(2),d(o.summary().name),r(),s("fileUrlPath",o.summary().fileUrlPath),r(),E(o.summary().members))},dependencies:[H,z,_n,B,K,bn,D,I,$],styles:[`[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  max-width: 960px;
  margin: 0 auto;
  padding: 54px 0 24px;
}
@media only screen and (max-width: 1280px) {
  [_nghost-%COMP%] {
    padding: 90px 30px 24px;
    max-width: 100%;
  }
}

.header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
@media only screen and (max-width: 600px) {
  .header[_ngcontent-%COMP%] {
    flex-wrap: wrap;
  }
}

h1[_ngcontent-%COMP%] {
  margin: 0;
}
@media only screen and (max-width: 600px) {
  h1[_ngcontent-%COMP%] {
    margin-bottom: 10px;
  }
}

.symbol-call-signature[_ngcontent-%COMP%] {
  border: 1px solid var(--%NS%ngrx-border-color);
  border-radius: 8px;
  margin: 16px 0;
  max-width: 100%;
  overflow-y: auto;
}`]});let G=O;export{G as S};
