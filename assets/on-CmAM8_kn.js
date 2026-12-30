const s="on",e="@ngrx/signals/events!on:function",n="Function",t="../../dist/modules/signals/types/ngrx-signals-events.d.ts",r=!1,a=[{kind:"Function",canonicalReference:"@ngrx/signals/events!on:function(1)",docComment:`/**
 * @description
 *
 * Creates a case reducer that can be used with the \`withReducer\` feature.
 */
`,excerptTokens:[{kind:"Content",text:"declare function on<State extends "},{kind:"Content",text:"object"},{kind:"Content",text:", EventCreators extends "},{kind:"Reference",text:"EventCreator",canonicalReference:"@ngrx/signals/events!EventCreator:type"},{kind:"Content",text:"<string, any>[]"},{kind:"Content",text:">(...args: "},{kind:"Content",text:`[
    ...events: [...EventCreators],
    reducer: `},{kind:"Reference",text:"CaseReducer",canonicalReference:"@ngrx/signals/events!~CaseReducer:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"NoInfer",canonicalReference:"!NoInfer:type"},{kind:"Content",text:"<State>, "},{kind:"Reference",text:"NoInfer",canonicalReference:"!NoInfer:type"},{kind:"Content",text:`<EventCreators>>
]`},{kind:"Content",text:"): "},{kind:"Reference",text:"CaseReducerResult",canonicalReference:"@ngrx/signals/events!~CaseReducerResult:type"},{kind:"Content",text:"<State, EventCreators>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:14,endIndex:16},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"args",parameterTypeTokenRange:{startIndex:6,endIndex:13},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"EventCreators",constraintTokenRange:{startIndex:3,endIndex:5},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"on",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates a case reducer that can be used with the \`withReducer\` feature.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],d={name:"on",canonicalReference:e,kind:n,fileUrlPath:t,isDeprecated:!1,members:a};export{e as canonicalReference,d as default,t as fileUrlPath,r as isDeprecated,n as kind,a as members,s as name};
