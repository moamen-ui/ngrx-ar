const e="EntityCollectionService",t="@ngrx/data!EntityCollectionService:interface",n="Interface",a="../../dist/modules/data/types/ngrx-data.d.ts",r=!1,i=[{kind:"Interface",canonicalReference:"@ngrx/data!EntityCollectionService:interface",docComment:`/**
 * A facade for managing a cached collection of T entities in the ngrx store.
 */
`,excerptTokens:[{kind:"Content",text:"interface EntityCollectionService<T> extends "},{kind:"Reference",text:"EntityCommands",canonicalReference:"@ngrx/data!EntityCommands:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:", "},{kind:"Reference",text:"EntitySelectors$",canonicalReference:"@ngrx/data!EntitySelectors$:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:" "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"EntityCollectionService",preserveMemberOrder:!1,members:[{kind:"MethodSignature",canonicalReference:"@ngrx/data!EntityCollectionService#createAndDispatch:member(1)",docComment:`/**
 * Create an {EntityAction} for this entity type and dispatch it immediately to the store.
 *
 * @param op - the entity operation
 *
 * @param data - the action data
 *
 * @param options - additional options
 *
 * @returns the dispatched EntityAction
 */
`,excerptTokens:[{kind:"Content",text:"createAndDispatch<P = "},{kind:"Content",text:"any"},{kind:"Content",text:">(op: "},{kind:"Reference",text:"EntityOp",canonicalReference:"@ngrx/data!EntityOp:enum"},{kind:"Content",text:", data?: "},{kind:"Content",text:"P"},{kind:"Content",text:", options?: "},{kind:"Reference",text:"EntityActionOptions",canonicalReference:"@ngrx/data!EntityActionOptions:interface"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:"<P>"},{kind:"Content",text:";"}],isOptional:!1,returnTypeTokenRange:{startIndex:9,endIndex:11},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"op",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1},{parameterName:"data",parameterTypeTokenRange:{startIndex:5,endIndex:6},isOptional:!0},{parameterName:"options",parameterTypeTokenRange:{startIndex:7,endIndex:8},isOptional:!0}],typeParameters:[{typeParameterName:"P",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],name:"createAndDispatch",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create an {EntityAction} for this entity type and dispatch it immediately to the store.

`,usageNotes:"",remarks:"",deprecated:"",returns:` the dispatched EntityAction
`,see:[],params:[{name:"op",description:`the entity operation

`},{name:"data",description:`the action data

`},{name:"options",description:`additional options

`}]}},{kind:"MethodSignature",canonicalReference:"@ngrx/data!EntityCollectionService#createEntityAction:member(1)",docComment:`/**
 * Create an {EntityAction} for this entity type.
 *
 * @param op - the entity operation
 *
 * @param data - the action data
 *
 * @param options - additional options
 *
 * @returns the EntityAction
 */
`,excerptTokens:[{kind:"Content",text:"createEntityAction(op: "},{kind:"Reference",text:"EntityOp",canonicalReference:"@ngrx/data!EntityOp:enum"},{kind:"Content",text:", payload?: "},{kind:"Content",text:"any"},{kind:"Content",text:", options?: "},{kind:"Reference",text:"EntityActionOptions",canonicalReference:"@ngrx/data!EntityActionOptions:interface"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],isOptional:!1,returnTypeTokenRange:{startIndex:7,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"op",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"payload",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!0},{parameterName:"options",parameterTypeTokenRange:{startIndex:5,endIndex:6},isOptional:!0}],name:"createEntityAction",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create an {EntityAction} for this entity type.

`,usageNotes:"",remarks:"",deprecated:"",returns:` the EntityAction
`,see:[],params:[{name:"op",description:`the entity operation

`},{name:"data",description:`the action data

`},{name:"options",description:`additional options

`}]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollectionService#dispatcher:member",docComment:`/**
 * Dispatcher of EntityCommands (EntityActions)
 */
`,excerptTokens:[{kind:"Content",text:"readonly dispatcher: "},{kind:"Reference",text:"EntityDispatcher",canonicalReference:"@ngrx/data!EntityDispatcher:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"dispatcher",propertyTypeTokenRange:{startIndex:1,endIndex:3},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Dispatcher of EntityCommands (EntityActions)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollectionService#entityName:member",docComment:`/**
 * Name of the entity type for this collection service
 */
`,excerptTokens:[{kind:"Content",text:"readonly entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"entityName",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Name of the entity type for this collection service
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollectionService#selectors:member",docComment:`/**
 * All selector functions of the entity collection
 */
`,excerptTokens:[{kind:"Content",text:"readonly selectors: "},{kind:"Reference",text:"EntitySelectors",canonicalReference:"@ngrx/data!EntitySelectors:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"selectors",propertyTypeTokenRange:{startIndex:1,endIndex:3},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`All selector functions of the entity collection
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollectionService#selectors$:member",docComment:`/**
 * All selectors$ (observables of the selectors of entity collection properties)
 */
`,excerptTokens:[{kind:"Content",text:"readonly selectors$: "},{kind:"Reference",text:"EntitySelectors$",canonicalReference:"@ngrx/data!EntitySelectors$:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"selectors$",propertyTypeTokenRange:{startIndex:1,endIndex:3},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`All selectors$ (observables of the selectors of entity collection properties)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRanges:[{startIndex:1,endIndex:3},{startIndex:4,endIndex:6}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`A facade for managing a cached collection of T entities in the ngrx store.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:i};export{t as canonicalReference,o as default,a as fileUrlPath,r as isDeprecated,n as kind,i as members,e as name};
