const e="ofEntityType",t="@ngrx/data!ofEntityType:function",n="Function",i="../../dist/modules/data/types/ngrx-data.d.ts",o=!1,a=[{kind:"Function",canonicalReference:"@ngrx/data!ofEntityType:function(1)",docComment:`/**
 * Select actions concerning one of the allowed Entity types
 *
 * @param allowedEntityNames - Entity-type names (e.g, 'Hero') whose actions should be selected Example:
 * \`\`\`
 *  this.actions.pipe(ofEntityType(), ...) // ayn EntityAction with a defined entity type property
 *  this.actions.pipe(ofEntityType('Hero'), ...) // EntityActions for the Hero entity
 *  this.actions.pipe(ofEntityType('Hero', 'Villain', 'Sidekick'), ...)
 *  this.actions.pipe(ofEntityType(...theChosen), ...)
 *  this.actions.pipe(ofEntityType(theChosen), ...)
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function ofEntityType<T extends "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:">(allowedEntityNames?: "},{kind:"Content",text:"string[]"},{kind:"Content",text:"): "},{kind:"Reference",text:"OperatorFunction",canonicalReference:"rxjs!OperatorFunction:interface"},{kind:"Content",text:"<"},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:", T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",returnTypeTokenRange:{startIndex:5,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"allowedEntityNames",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"ofEntityType",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Select actions concerning one of the allowed Entity types

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"allowedEntityNames",description:`Entity-type names (e.g, 'Hero') whose actions should be selected Example:
\`\`\`
 this.actions.pipe(ofEntityType(), ...) // ayn EntityAction with a defined entity type property
 this.actions.pipe(ofEntityType('Hero'), ...) // EntityActions for the Hero entity
 this.actions.pipe(ofEntityType('Hero', 'Villain', 'Sidekick'), ...)
 this.actions.pipe(ofEntityType(...theChosen), ...)
 this.actions.pipe(ofEntityType(theChosen), ...)
\`\`\`

`}]}},{kind:"Function",canonicalReference:"@ngrx/data!ofEntityType:function(2)",docComment:"",excerptTokens:[{kind:"Content",text:"declare function ofEntityType<T extends "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:">(...allowedEntityNames: "},{kind:"Content",text:"string[]"},{kind:"Content",text:"): "},{kind:"Reference",text:"OperatorFunction",canonicalReference:"rxjs!OperatorFunction:interface"},{kind:"Content",text:"<"},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:", T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",returnTypeTokenRange:{startIndex:5,endIndex:9},releaseTag:"Public",overloadIndex:2,parameters:[{parameterName:"allowedEntityNames",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"ofEntityType",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:i,isDeprecated:!1,members:a};export{t as canonicalReference,s as default,i as fileUrlPath,o as isDeprecated,n as kind,a as members,e as name};
