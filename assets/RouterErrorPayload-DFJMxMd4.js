const e="RouterErrorPayload",t="@ngrx/router-store!RouterErrorPayload:type",r="TypeAlias",n="../../dist/modules/router-store/types/ngrx-router-store.d.ts",o=!1,a=[{kind:"TypeAlias",canonicalReference:"@ngrx/router-store!RouterErrorPayload:type",docComment:`/**
 * Payload of ROUTER_ERROR.
 */
`,excerptTokens:[{kind:"Content",text:"type RouterErrorPayload<T, V extends "},{kind:"Reference",text:"BaseRouterStoreState",canonicalReference:"@ngrx/router-store!BaseRouterStoreState:interface"},{kind:"Content",text:" = "},{kind:"Reference",text:"SerializedRouterStateSnapshot",canonicalReference:"@ngrx/router-store!SerializedRouterStateSnapshot:interface"},{kind:"Content",text:"> = "},{kind:"Content",text:`{
    routerState: V;
    storeState: T;
    event: `},{kind:"Reference",text:"NavigationError",canonicalReference:"@angular/router!NavigationError:class"},{kind:"Content",text:`;
}`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/router-store/types/ngrx-router-store.d.ts",releaseTag:"Public",name:"RouterErrorPayload",typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"V",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:3,endIndex:4}}],typeTokenRange:{startIndex:5,endIndex:8},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Payload of ROUTER_ERROR.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:r,fileUrlPath:n,isDeprecated:!1,members:a};export{t as canonicalReference,s as default,n as fileUrlPath,o as isDeprecated,r as kind,a as members,e as name};
