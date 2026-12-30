const e="DefaultDataServiceConfig",t="@ngrx/data!DefaultDataServiceConfig:class",a="Class",s="../../dist/modules/data/types/ngrx-data.d.ts",i=!1,n=[{kind:"Class",canonicalReference:"@ngrx/data!DefaultDataServiceConfig:class",docComment:`/**
 * Optional configuration settings for an entity collection data service such as the \`DefaultDataService<T>\`.
 */
`,excerptTokens:[{kind:"Content",text:"declare abstract class DefaultDataServiceConfig "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!0,name:"DefaultDataServiceConfig",preserveMemberOrder:!1,members:[{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#delete404OK:member",docComment:`/**
 * Is a DELETE 404 really OK? (default: true)
 */
`,excerptTokens:[{kind:"Content",text:"delete404OK?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"delete404OK",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Is a DELETE 404 really OK? (default: true)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#entityHttpResourceUrls:member",docComment:`/**
 * Known entity HttpResourceUrls. HttpUrlGenerator will create these URLs for entity types not listed here.
 */
`,excerptTokens:[{kind:"Content",text:"entityHttpResourceUrls?: "},{kind:"Reference",text:"EntityHttpResourceUrls",canonicalReference:"@ngrx/data!EntityHttpResourceUrls:class"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"entityHttpResourceUrls",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Known entity HttpResourceUrls. HttpUrlGenerator will create these URLs for entity types not listed here.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#getDelay:member",docComment:`/**
 * Simulate GET latency in a demo (default: 0)
 */
`,excerptTokens:[{kind:"Content",text:"getDelay?: "},{kind:"Content",text:"number"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"getDelay",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Simulate GET latency in a demo (default: 0)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#root:member",docComment:`/**
 * root path of the web api. may also include protocol, domain, and port for remote api, e.g.: \`'https://api-domain.com:8000/api/v1'\` (default: 'api')
 */
`,excerptTokens:[{kind:"Content",text:"root?: "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"root",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"root path of the web api. may also include protocol, domain, and port for remote api, e.g.: `'https://api-domain.com:8000/api/v1'` (default: 'api')\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#saveDelay:member",docComment:`/**
 * Simulate save method (PUT/POST/DELETE) latency in a demo (default: 0)
 */
`,excerptTokens:[{kind:"Content",text:"saveDelay?: "},{kind:"Content",text:"number"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"saveDelay",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Simulate save method (PUT/POST/DELETE) latency in a demo (default: 0)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#timeout:member",docComment:`/**
 * request timeout in MS (default: 0)
 */
`,excerptTokens:[{kind:"Content",text:"timeout?: "},{kind:"Content",text:"number"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"timeout",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`request timeout in MS (default: 0)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!DefaultDataServiceConfig#trailingSlashEndpoints:member",docComment:`/**
 * to keep leading & trailing slashes or not; false by default
 */
`,excerptTokens:[{kind:"Content",text:"trailingSlashEndpoints?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"trailingSlashEndpoints",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`to keep leading & trailing slashes or not; false by default
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Optional configuration settings for an entity collection data service such as the `DefaultDataService<T>`.\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:t,kind:a,fileUrlPath:s,isDeprecated:!1,members:n};export{t as canonicalReference,r as default,s as fileUrlPath,i as isDeprecated,a as kind,n as members,e as name};
