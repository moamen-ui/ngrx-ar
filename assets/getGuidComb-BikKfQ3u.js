const e="getGuidComb",t="@ngrx/data!getGuidComb:function",n="Function",a="../../dist/modules/data/types/ngrx-data.d.ts",s=!1,i=[{kind:"Function",canonicalReference:"@ngrx/data!getGuidComb:function(1)",docComment:`/**
 * Creates a sortable, pseudo-GUID (globally unique identifier) whose trailing 6 bytes (12 hex digits) are time-based Start either with the given getTime() value, seedTime, or get the current time in ms.
 *
 * @param seed - optional seed for reproducible time-part
 */
`,excerptTokens:[{kind:"Content",text:"declare function getGuidComb(seed?: "},{kind:"Content",text:"number"},{kind:"Content",text:"): "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"seed",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!0}],name:"getGuidComb",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Creates a sortable, pseudo-GUID (globally unique identifier) whose trailing 6 bytes (12 hex digits) are time-based Start either with the given getTime() value, seedTime, or get the current time in ms.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"seed",description:`optional seed for reproducible time-part
`}]}}],r={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:i};export{t as canonicalReference,r as default,a as fileUrlPath,s as isDeprecated,n as kind,i as members,e as name};
