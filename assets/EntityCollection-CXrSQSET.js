const e="EntityCollection",t="@ngrx/data!EntityCollection:interface",n="Interface",a="../../dist/modules/data/types/ngrx-data.d.ts",s=!1,i=[{kind:"Interface",canonicalReference:"@ngrx/data!EntityCollection:interface",docComment:`/**
 * Data and information about a collection of entities of a single type. EntityCollections are maintained in the EntityCache within the ngrx store.
 */
`,excerptTokens:[{kind:"Content",text:"interface EntityCollection<T = "},{kind:"Content",text:"any"},{kind:"Content",text:"> extends "},{kind:"Reference",text:"EntityState",canonicalReference:"@ngrx/entity!EntityState:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:" "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],name:"EntityCollection",preserveMemberOrder:!1,members:[{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollection#changeState:member",docComment:`/**
 * A map of ChangeStates, keyed by id, for entities with unsaved changes
 */
`,excerptTokens:[{kind:"Content",text:"changeState: "},{kind:"Reference",text:"ChangeStateMap",canonicalReference:"@ngrx/data!ChangeStateMap:type"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"changeState",propertyTypeTokenRange:{startIndex:1,endIndex:3},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`A map of ChangeStates, keyed by id, for entities with unsaved changes
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollection#entityName:member",docComment:`/**
 * Name of the entity type for this collection
 */
`,excerptTokens:[{kind:"Content",text:"entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"entityName",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Name of the entity type for this collection
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollection#filter:member",docComment:`/**
 * The user's current collection filter pattern
 */
`,excerptTokens:[{kind:"Content",text:"filter?: "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"filter",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`The user's current collection filter pattern
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollection#loaded:member",docComment:`/**
 * true if collection was ever filled by QueryAll; forced false if cleared
 */
`,excerptTokens:[{kind:"Content",text:"loaded: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"loaded",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`true if collection was ever filled by QueryAll; forced false if cleared
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/data!EntityCollection#loading:member",docComment:`/**
 * true when a query or save operation is in progress
 */
`,excerptTokens:[{kind:"Content",text:"loading: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"loading",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`true when a query or save operation is in progress
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRanges:[{startIndex:3,endIndex:5}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Data and information about a collection of entities of a single type. EntityCollections are maintained in the EntityCache within the ngrx store.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:i};export{t as canonicalReference,r as default,a as fileUrlPath,s as isDeprecated,n as kind,i as members,e as name};
