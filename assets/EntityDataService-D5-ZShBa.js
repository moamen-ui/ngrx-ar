const e="EntityDataService",t="@ngrx/data!EntityDataService:class",a="Class",n="../../dist/modules/data/types/ngrx-data.d.ts",i=!1,r=[{kind:"Class",canonicalReference:"@ngrx/data!EntityDataService:class",docComment:`/**
 * Registry of EntityCollection data services that make REST-like CRUD calls to entity collection endpoints.
 */
`,excerptTokens:[{kind:"Content",text:"declare class EntityDataService "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!1,name:"EntityDataService",preserveMemberOrder:!1,members:[{kind:"Constructor",canonicalReference:"@ngrx/data!EntityDataService:constructor(1)",docComment:`/**
 * Constructs a new instance of the \`EntityDataService\` class
 */
`,excerptTokens:[{kind:"Content",text:"constructor(defaultDataServiceFactory: "},{kind:"Reference",text:"DefaultDataServiceFactory",canonicalReference:"@ngrx/data!DefaultDataServiceFactory:class"},{kind:"Content",text:");"}],releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"defaultDataServiceFactory",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Constructs a new instance of the `EntityDataService` class\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!EntityDataService#defaultDataServiceFactory:member",docComment:"",excerptTokens:[{kind:"Content",text:"protected defaultDataServiceFactory: "},{kind:"Reference",text:"DefaultDataServiceFactory",canonicalReference:"@ngrx/data!DefaultDataServiceFactory:class"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"defaultDataServiceFactory",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDataService#getService:member(1)",docComment:`/**
 * Get (or create) a data service for entity type
 *
 * @param entityName - the name of the type
 *
 * Examples: getService('Hero'); // data service for Heroes, untyped getService<Hero>('Hero'); // data service for Heroes, typed as Hero
 */
`,excerptTokens:[{kind:"Content",text:"getService<T>(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityCollectionDataService",canonicalReference:"@ngrx/data!EntityCollectionDataService:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:5},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"getService",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Get (or create) a data service for entity type

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`the name of the type

Examples: getService('Hero'); // data service for Heroes, untyped getService<Hero>('Hero'); // data service for Heroes, typed as Hero
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDataService#registerService:member(1)",docComment:`/**
 * Register an EntityCollectionDataService for an entity type
 *
 * @param entityName - the name of the entity type
 *
 * @param service - data service for that entity type
 *
 * Examples: registerService('Hero', myHeroDataService); registerService('Villain', myVillainDataService);
 */
`,excerptTokens:[{kind:"Content",text:"registerService<T>(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", service: "},{kind:"Reference",text:"EntityCollectionDataService",canonicalReference:"@ngrx/data!EntityCollectionDataService:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],isStatic:!1,returnTypeTokenRange:{startIndex:6,endIndex:7},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"service",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerService",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register an EntityCollectionDataService for an entity type

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`the name of the entity type

`},{name:"service",description:`data service for that entity type

Examples: registerService('Hero', myHeroDataService); registerService('Villain', myVillainDataService);
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDataService#registerServices:member(1)",docComment:`/**
 * Register a batch of data services.
 *
 * @param services - data services to merge into existing services
 *
 * Examples: registerServices({ Hero: myHeroDataService, Villain: myVillainDataService });
 */
`,excerptTokens:[{kind:"Content",text:"registerServices(services: "},{kind:"Content",text:`{
        [name: string]: `},{kind:"Reference",text:"EntityCollectionDataService",canonicalReference:"@ngrx/data!EntityCollectionDataService:interface"},{kind:"Content",text:`<any>;
    }`},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:5,endIndex:6},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"services",parameterTypeTokenRange:{startIndex:1,endIndex:4},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerServices",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register a batch of data services.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"services",description:`data services to merge into existing services

Examples: registerServices({ Hero: myHeroDataService, Villain: myVillainDataService });
`}]}},{kind:"Property",canonicalReference:"@ngrx/data!EntityDataService#services:member",docComment:"",excerptTokens:[{kind:"Content",text:"protected services: "},{kind:"Content",text:`{
        [name: string]: `},{kind:"Reference",text:"EntityCollectionDataService",canonicalReference:"@ngrx/data!EntityCollectionDataService:interface"},{kind:"Content",text:`<any>;
    }`},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"services",propertyTypeTokenRange:{startIndex:1,endIndex:4},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Registry of EntityCollection data services that make REST-like CRUD calls to entity collection endpoints.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:a,fileUrlPath:n,isDeprecated:!1,members:r};export{t as canonicalReference,s as default,n as fileUrlPath,i as isDeprecated,a as kind,r as members,e as name};
