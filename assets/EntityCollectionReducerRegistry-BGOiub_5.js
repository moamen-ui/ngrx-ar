const e="EntityCollectionReducerRegistry",t="@ngrx/data!EntityCollectionReducerRegistry:class",n="Class",r="../../dist/modules/data/types/ngrx-data.d.ts",i=!1,a=[{kind:"Class",canonicalReference:"@ngrx/data!EntityCollectionReducerRegistry:class",docComment:`/**
 * Registry of entity types and their previously-constructed reducers. Can create a new CollectionReducer, which it registers for subsequent use.
 */
`,excerptTokens:[{kind:"Content",text:"declare class EntityCollectionReducerRegistry "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!1,name:"EntityCollectionReducerRegistry",preserveMemberOrder:!1,members:[{kind:"Constructor",canonicalReference:"@ngrx/data!EntityCollectionReducerRegistry:constructor(1)",docComment:`/**
 * Constructs a new instance of the \`EntityCollectionReducerRegistry\` class
 */
`,excerptTokens:[{kind:"Content",text:"constructor(entityCollectionReducerFactory: "},{kind:"Reference",text:"EntityCollectionReducerFactory",canonicalReference:"@ngrx/data!EntityCollectionReducerFactory:class"},{kind:"Content",text:", entityCollectionMetaReducers?: "},{kind:"Reference",text:"MetaReducer",canonicalReference:"@ngrx/store!MetaReducer:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"EntityCollection",canonicalReference:"@ngrx/data!EntityCollection:interface"},{kind:"Content",text:", "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:">[]"},{kind:"Content",text:");"}],releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityCollectionReducerFactory",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"entityCollectionMetaReducers",parameterTypeTokenRange:{startIndex:3,endIndex:9},isOptional:!0}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Constructs a new instance of the `EntityCollectionReducerRegistry` class\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!EntityCollectionReducerRegistry#entityCollectionReducers:member",docComment:"",excerptTokens:[{kind:"Content",text:"protected entityCollectionReducers: "},{kind:"Reference",text:"EntityCollectionReducers",canonicalReference:"@ngrx/data!EntityCollectionReducers:interface"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"entityCollectionReducers",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityCollectionReducerRegistry#getOrCreateReducer:member(1)",docComment:`/**
 * Get the registered EntityCollectionReducer<T> for this entity type or create one and register it.
 *
 * @param entityName - Name of the entity type for this reducer
 */
`,excerptTokens:[{kind:"Content",text:"getOrCreateReducer<T>(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityCollectionReducer",canonicalReference:"@ngrx/data!EntityCollectionReducer:type"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:5},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"getOrCreateReducer",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Get the registered EntityCollectionReducer<T> for this entity type or create one and register it.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`Name of the entity type for this reducer
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityCollectionReducerRegistry#registerReducer:member(1)",docComment:`/**
 * Register an EntityCollectionReducer for an entity type
 *
 * @param entityName - the name of the entity type
 *
 * @param reducer - reducer for that entity type
 *
 * Examples: registerReducer('Hero', myHeroReducer); registerReducer('Villain', myVillainReducer);
 */
`,excerptTokens:[{kind:"Content",text:"registerReducer<T>(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", reducer: "},{kind:"Reference",text:"EntityCollectionReducer",canonicalReference:"@ngrx/data!EntityCollectionReducer:type"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityCollectionReducer",canonicalReference:"@ngrx/data!EntityCollectionReducer:type"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],isStatic:!1,returnTypeTokenRange:{startIndex:6,endIndex:8},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"reducer",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerReducer",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register an EntityCollectionReducer for an entity type

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`the name of the entity type

`},{name:"reducer",description:`reducer for that entity type

Examples: registerReducer('Hero', myHeroReducer); registerReducer('Villain', myVillainReducer);
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityCollectionReducerRegistry#registerReducers:member(1)",docComment:`/**
 * Register a batch of EntityCollectionReducers.
 *
 * @param reducers - reducers to merge into existing reducers
 *
 * Examples: registerReducers({ Hero: myHeroReducer, Villain: myVillainReducer });
 */
`,excerptTokens:[{kind:"Content",text:"registerReducers(reducers: "},{kind:"Reference",text:"EntityCollectionReducers",canonicalReference:"@ngrx/data!EntityCollectionReducers:interface"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"reducers",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerReducers",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register a batch of EntityCollectionReducers.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"reducers",description:`reducers to merge into existing reducers

Examples: registerReducers({ Hero: myHeroReducer, Villain: myVillainReducer });
`}]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Registry of entity types and their previously-constructed reducers. Can create a new CollectionReducer, which it registers for subsequent use.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:r,isDeprecated:!1,members:a};export{t as canonicalReference,s as default,r as fileUrlPath,i as isDeprecated,n as kind,a as members,e as name};
