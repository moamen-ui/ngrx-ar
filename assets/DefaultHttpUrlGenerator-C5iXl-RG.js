const e="DefaultHttpUrlGenerator",t="@ngrx/data!DefaultHttpUrlGenerator:class",n="Class",r="../../dist/modules/data/types/ngrx-data.d.ts",s=!1,a=[{kind:"Class",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator:class",docComment:"",excerptTokens:[{kind:"Content",text:"declare class DefaultHttpUrlGenerator implements "},{kind:"Reference",text:"HttpUrlGenerator",canonicalReference:"@ngrx/data!HttpUrlGenerator:class"},{kind:"Content",text:" "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!1,name:"DefaultHttpUrlGenerator",preserveMemberOrder:!1,members:[{kind:"Constructor",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator:constructor(1)",docComment:`/**
 * Constructs a new instance of the \`DefaultHttpUrlGenerator\` class
 */
`,excerptTokens:[{kind:"Content",text:"constructor(pluralizer: "},{kind:"Reference",text:"Pluralizer",canonicalReference:"@ngrx/data!Pluralizer:class"},{kind:"Content",text:");"}],releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"pluralizer",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Constructs a new instance of the `DefaultHttpUrlGenerator` class\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Method",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator#collectionResource:member(1)",docComment:`/**
 * Create the path to a multiple entity (collection) resource
 *
 * @param entityName - Name of the entity type, e.g, 'Hero'
 *
 * @param root - Root path to the resource, e.g., 'some-api\`
 *
 * @returns complete path to resource, e.g, 'some-api/heroes'
 */
`,excerptTokens:[{kind:"Content",text:"collectionResource(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", root: "},{kind:"Content",text:"string"},{kind:"Content",text:"): "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:5,endIndex:6},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"root",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"collectionResource",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create the path to a multiple entity (collection) resource

`,usageNotes:"",remarks:"",deprecated:"",returns:` complete path to resource, e.g, 'some-api/heroes'
`,see:[],params:[{name:"entityName",description:`Name of the entity type, e.g, 'Hero'

`},{name:"root",description:`Root path to the resource, e.g., 'some-api\`

`}]}},{kind:"Method",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator#entityResource:member(1)",docComment:`/**
 * Create the path to a single entity resource
 *
 * @param entityName - Name of the entity type, e.g, 'Hero'
 *
 * @param root - Root path to the resource, e.g., 'some-api\`
 *
 * @returns complete path to resource, e.g, 'some-api/hero'
 */
`,excerptTokens:[{kind:"Content",text:"entityResource(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", root: "},{kind:"Content",text:"string"},{kind:"Content",text:", trailingSlashEndpoints: "},{kind:"Content",text:"boolean"},{kind:"Content",text:"): "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:7,endIndex:8},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"root",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1},{parameterName:"trailingSlashEndpoints",parameterTypeTokenRange:{startIndex:5,endIndex:6},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"entityResource",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create the path to a single entity resource

`,usageNotes:"",remarks:"",deprecated:"",returns:` complete path to resource, e.g, 'some-api/hero'
`,see:[],params:[{name:"entityName",description:`Name of the entity type, e.g, 'Hero'

`},{name:"root",description:`Root path to the resource, e.g., 'some-api\`

`}]}},{kind:"Method",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator#getResourceUrls:member(1)",docComment:`/**
 * Get or generate the entity and collection resource URLs for the given entity type name
 *
 * @param entityName - Name of the entity type, e.g, 'Hero'
 *
 * @param root - Root path to the resource, e.g., 'some-api\`
 */
`,excerptTokens:[{kind:"Content",text:"protected getResourceUrls(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", root: "},{kind:"Content",text:"string"},{kind:"Content",text:", trailingSlashEndpoints?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:"): "},{kind:"Reference",text:"HttpResourceUrls",canonicalReference:"@ngrx/data!HttpResourceUrls:interface"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:7,endIndex:8},releaseTag:"Public",isProtected:!0,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"root",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1},{parameterName:"trailingSlashEndpoints",parameterTypeTokenRange:{startIndex:5,endIndex:6},isOptional:!0}],isOptional:!1,isAbstract:!1,name:"getResourceUrls",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Get or generate the entity and collection resource URLs for the given entity type name

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`Name of the entity type, e.g, 'Hero'

`},{name:"root",description:"Root path to the resource, e.g., 'some-api`\n"}]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator#knownHttpResourceUrls:member",docComment:`/**
 * Known single-entity and collection resource URLs for HTTP calls. Generator methods returns these resource URLs for a given entity type name. If the resources for an entity type name are not know, it generates and caches a resource name for future use
 */
`,excerptTokens:[{kind:"Content",text:"protected knownHttpResourceUrls: "},{kind:"Reference",text:"EntityHttpResourceUrls",canonicalReference:"@ngrx/data!EntityHttpResourceUrls:class"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!1,releaseTag:"Public",name:"knownHttpResourceUrls",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Known single-entity and collection resource URLs for HTTP calls. Generator methods returns these resource URLs for a given entity type name. If the resources for an entity type name are not know, it generates and caches a resource name for future use
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Method",canonicalReference:"@ngrx/data!DefaultHttpUrlGenerator#registerHttpResourceUrls:member(1)",docComment:`/**
 * Register known single-entity and collection resource URLs for HTTP calls
 *
 * @param entityHttpResourceUrls - resource urls for specific entity type names Well-formed resource urls end in a '/'; Note: this method does not ensure that resource urls are well-formed.
 */
`,excerptTokens:[{kind:"Content",text:"registerHttpResourceUrls(entityHttpResourceUrls: "},{kind:"Reference",text:"EntityHttpResourceUrls",canonicalReference:"@ngrx/data!EntityHttpResourceUrls:class"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityHttpResourceUrls",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"registerHttpResourceUrls",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Register known single-entity and collection resource URLs for HTTP calls

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityHttpResourceUrls",description:`resource urls for specific entity type names Well-formed resource urls end in a '/'; Note: this method does not ensure that resource urls are well-formed.
`}]}}],implementsTokenRanges:[{startIndex:1,endIndex:2}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:t,kind:n,fileUrlPath:r,isDeprecated:!1,members:a};export{t as canonicalReference,o as default,r as fileUrlPath,s as isDeprecated,n as kind,a as members,e as name};
