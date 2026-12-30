const e="EntityDefinitionService",t="@ngrx/data!EntityDefinitionService:class",n="Class",a="../../dist/modules/data/types/ngrx-data.d.ts",r=!1,i=[{kind:"Class",canonicalReference:"@ngrx/data!EntityDefinitionService:class",docComment:`/**
 * Registry of EntityDefinitions for all cached entity types
 */
`,excerptTokens:[{kind:"Content",text:"declare class EntityDefinitionService "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!1,name:"EntityDefinitionService",preserveMemberOrder:!1,members:[{kind:"Constructor",canonicalReference:"@ngrx/data!EntityDefinitionService:constructor(1)",docComment:`/**
 * Constructs a new instance of the \`EntityDefinitionService\` class
 */
`,excerptTokens:[{kind:"Content",text:"constructor(entityMetadataMaps: "},{kind:"Reference",text:"EntityMetadataMap",canonicalReference:"@ngrx/data!EntityMetadataMap:interface"},{kind:"Content",text:"[]"},{kind:"Content",text:");"}],releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityMetadataMaps",parameterTypeTokenRange:{startIndex:1,endIndex:3},isOptional:!1}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Constructs a new instance of the `EntityDefinitionService` class\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDefinitionService#getDefinition:member(1)",docComment:`/**
 * Get (or create) a data service for entity type
 *
 * @param entityName - the name of the type
 *
 * Examples: getDefinition('Hero'); // definition for Heroes, untyped getDefinition<Hero>(\`Hero\`); // definition for Heroes, typed with Hero interface
 */
`,excerptTokens:[{kind:"Content",text:"getDefinition<T>(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", shouldThrow?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityDefinition",canonicalReference:"@ngrx/data!EntityDefinition:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],isStatic:!1,returnTypeTokenRange:{startIndex:5,endIndex:7},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"shouldThrow",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!0}],isOptional:!1,isAbstract:!1,name:"getDefinition",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Get (or create) a data service for entity type

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`the name of the type

Examples: getDefinition('Hero'); // definition for Heroes, untyped getDefinition<Hero>(\`Hero\`); // definition for Heroes, typed with Hero interface
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDefinitionService#registerDefinition:member(1)",docComment:`/**
 * Register an {EntityDefinition} for an entity type
 *
 * @param definition - EntityDefinition of a collection for that entity type
 *
 * Examples: registerDefinition('Hero', myHeroEntityDefinition);
 */
`,excerptTokens:[{kind:"Content",text:"registerDefinition<T>(definition: "},{kind:"Reference",text:"EntityDefinition",canonicalReference:"@ngrx/data!EntityDefinition:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],isStatic:!1,returnTypeTokenRange:{startIndex:4,endIndex:5},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"definition",parameterTypeTokenRange:{startIndex:1,endIndex:3},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerDefinition",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register an {EntityDefinition} for an entity type

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"definition",description:`EntityDefinition of a collection for that entity type

Examples: registerDefinition('Hero', myHeroEntityDefinition);
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDefinitionService#registerDefinitions:member(1)",docComment:`/**
 * Register a batch of EntityDefinitions.
 *
 * @param definitions - map of entityType name and associated EntityDefinitions to merge.
 *
 * Examples: registerDefinitions({ 'Hero': myHeroEntityDefinition, Villain: myVillainEntityDefinition });
 */
`,excerptTokens:[{kind:"Content",text:"registerDefinitions(definitions: "},{kind:"Reference",text:"EntityDefinitions",canonicalReference:"@ngrx/data!EntityDefinitions:interface"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"definitions",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerDefinitions",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register a batch of EntityDefinitions.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"definitions",description:`map of entityType name and associated EntityDefinitions to merge.

Examples: registerDefinitions({ 'Hero': myHeroEntityDefinition, Villain: myVillainEntityDefinition });
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDefinitionService#registerMetadata:member(1)",docComment:`/**
 * Create and register the {EntityDefinition} for the {EntityMetadata} of an entity type
 *
 * @param name - the name of the entity type
 *
 * @param definition - for a collection for that entity type
 *
 * Examples: registerMetadata(myHeroEntityDefinition);
 */
`,excerptTokens:[{kind:"Content",text:"registerMetadata(metadata: "},{kind:"Reference",text:"EntityMetadata",canonicalReference:"@ngrx/data!EntityMetadata:interface"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"metadata",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerMetadata",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create and register the {EntityDefinition} for the {EntityMetadata} of an entity type

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"name",description:`the name of the entity type

`},{name:"definition",description:`for a collection for that entity type

Examples: registerMetadata(myHeroEntityDefinition);
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityDefinitionService#registerMetadataMap:member(1)",docComment:`/**
 * Register an EntityMetadataMap.
 *
 * @param metadataMap - a map of entityType names to entity metadata
 *
 * Examples: registerMetadataMap({ 'Hero': myHeroMetadata, Villain: myVillainMetadata });
 */
`,excerptTokens:[{kind:"Content",text:"registerMetadataMap(metadataMap?: "},{kind:"Reference",text:"EntityMetadataMap",canonicalReference:"@ngrx/data!EntityMetadataMap:interface"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"metadataMap",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!0}],isOptional:!1,isAbstract:!1,name:"registerMetadataMap",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register an EntityMetadataMap.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"metadataMap",description:`a map of entityType names to entity metadata

Examples: registerMetadataMap({ 'Hero': myHeroMetadata, Villain: myVillainMetadata });
`}]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Registry of EntityDefinitions for all cached entity types
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:i};export{t as canonicalReference,s as default,a as fileUrlPath,r as isDeprecated,n as kind,i as members,e as name};
