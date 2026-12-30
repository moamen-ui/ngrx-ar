const e="ClearCollections",t="@ngrx/data!ClearCollections:class",n="Class",a="../../dist/modules/data/types/ngrx-data.d.ts",r=!1,s=[{kind:"Class",canonicalReference:"@ngrx/data!ClearCollections:class",docComment:`/**
 * Clear the collections identified in the collectionSet.
 *
 * @param collections - Array of names of the collections to clear. If empty array, does nothing. If no array, clear all collections.
 *
 * @param tag - Optional tag to identify the operation from the app perspective.
 */
`,excerptTokens:[{kind:"Content",text:"declare class ClearCollections implements "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:" "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!1,name:"ClearCollections",preserveMemberOrder:!1,members:[{kind:"Constructor",canonicalReference:"@ngrx/data!ClearCollections:constructor(1)",docComment:`/**
 * Constructs a new instance of the \`ClearCollections\` class
 */
`,excerptTokens:[{kind:"Content",text:"constructor(collections?: "},{kind:"Content",text:"string[]"},{kind:"Content",text:", tag?: "},{kind:"Content",text:"string"},{kind:"Content",text:");"}],releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"collections",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!0},{parameterName:"tag",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!0}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Constructs a new instance of the `ClearCollections` class\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!ClearCollections#payload:member",docComment:"",excerptTokens:[{kind:"Content",text:"readonly payload: "},{kind:"Content",text:`{
        collections?: string[];
        tag?: string;
    }`},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"payload",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/data!ClearCollections#type:member",docComment:"",excerptTokens:[{kind:"Content",text:"readonly type = "},{kind:"Reference",text:"EntityCacheAction.CLEAR_COLLECTIONS",canonicalReference:"@ngrx/data!EntityCacheAction.CLEAR_COLLECTIONS:member"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"type",propertyTypeTokenRange:{startIndex:0,endIndex:0},initializerTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!1,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],implementsTokenRanges:[{startIndex:1,endIndex:2}],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Clear the collections identified in the collectionSet.

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"collections",description:`Array of names of the collections to clear. If empty array, does nothing. If no array, clear all collections.

`},{name:"tag",description:`Optional tag to identify the operation from the app perspective.
`}]}}],l={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:s};export{t as canonicalReference,l as default,a as fileUrlPath,r as isDeprecated,n as kind,s as members,e as name};
