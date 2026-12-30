const e="RouterCancelPayload",t="@ngrx/router-store!RouterCancelPayload:type",n="TypeAlias",a="../../dist/modules/router-store/types/ngrx-router-store.d.ts",o=!1,r=[{kind:"TypeAlias",canonicalReference:"@ngrx/router-store!RouterCancelPayload:type",docComment:`/**
 * Payload of ROUTER_CANCEL.
 */
`,excerptTokens:[{kind:"Content",text:"type RouterCancelPayload<T, V extends "},{kind:"Reference",text:"BaseRouterStoreState",canonicalReference:"@ngrx/router-store!BaseRouterStoreState:interface"},{kind:"Content",text:" = "},{kind:"Reference",text:"SerializedRouterStateSnapshot",canonicalReference:"@ngrx/router-store!SerializedRouterStateSnapshot:interface"},{kind:"Content",text:"> = "},{kind:"Content",text:`{
    routerState: V;
    storeState: T;
    event: `},{kind:"Reference",text:"NavigationCancel",canonicalReference:"@angular/router!NavigationCancel:class"},{kind:"Content",text:`;
}`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/router-store/types/ngrx-router-store.d.ts",releaseTag:"Public",name:"RouterCancelPayload",typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"V",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:3,endIndex:4}}],typeTokenRange:{startIndex:5,endIndex:8},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Payload of ROUTER_CANCEL.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:r};export{t as canonicalReference,s as default,a as fileUrlPath,o as isDeprecated,n as kind,r as members,e as name};
