const e="DevToolsFeatureOptions",t="@ngrx/store-devtools!DevToolsFeatureOptions:interface",s="Interface",n="../../dist/modules/store-devtools/types/ngrx-store-devtools.d.ts",o=!1,a=[{kind:"Interface",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions:interface",docComment:`/**
 * Chrome extension documentation
 *
 * @see
 *
 * https://github.com/reduxjs/redux-devtools/blob/main/extension/docs/API/Arguments.md#features Firefox extension documentation
 *
 * @see
 *
 * https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#features
 */
`,excerptTokens:[{kind:"Content",text:"interface DevToolsFeatureOptions "}],fileUrlPath:"../../dist/modules/store-devtools/types/ngrx-store-devtools.d.ts",releaseTag:"Public",name:"DevToolsFeatureOptions",preserveMemberOrder:!1,members:[{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#dispatch:member",docComment:`/**
 * Dispatch custom actions or action creators
 */
`,excerptTokens:[{kind:"Content",text:"dispatch?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"dispatch",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Dispatch custom actions or action creators
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#export:member",docComment:`/**
 * Export history of actions in a file
 */
`,excerptTokens:[{kind:"Content",text:"export?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"export",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Export history of actions in a file
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#import:member",docComment:`/**
 * Import history of actions from a file
 */
`,excerptTokens:[{kind:"Content",text:"import?: "},{kind:"Content",text:"'custom' | boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"import",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Import history of actions from a file
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#jump:member",docComment:`/**
 * Jump back and forth (time travelling)
 */
`,excerptTokens:[{kind:"Content",text:"jump?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"jump",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Jump back and forth (time travelling)
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#lock:member",docComment:`/**
 * Lock/unlock dispatching actions and side effects
 */
`,excerptTokens:[{kind:"Content",text:"lock?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"lock",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Lock/unlock dispatching actions and side effects
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#pause:member",docComment:`/**
 * Start/pause recording of dispatched actions
 */
`,excerptTokens:[{kind:"Content",text:"pause?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"pause",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Start/pause recording of dispatched actions
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#persist:member",docComment:`/**
 * Persist states on page reloading
 */
`,excerptTokens:[{kind:"Content",text:"persist?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"persist",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Persist states on page reloading
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#reorder:member",docComment:`/**
 * Drag and drop actions in the history list
 */
`,excerptTokens:[{kind:"Content",text:"reorder?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"reorder",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Drag and drop actions in the history list
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#skip:member",docComment:`/**
 * Skip (cancel) actions
 */
`,excerptTokens:[{kind:"Content",text:"skip?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"skip",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Skip (cancel) actions
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"PropertySignature",canonicalReference:"@ngrx/store-devtools!DevToolsFeatureOptions#test:member",docComment:`/**
 * Generate tests for the selected actions
 */
`,excerptTokens:[{kind:"Content",text:"test?: "},{kind:"Content",text:"boolean"},{kind:"Content",text:";"}],isReadonly:!1,isOptional:!0,releaseTag:"Public",name:"test",propertyTypeTokenRange:{startIndex:1,endIndex:2},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Generate tests for the selected actions
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Chrome extension documentation

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[`

https://github.com/reduxjs/redux-devtools/blob/main/extension/docs/API/Arguments.md#features Firefox extension documentation

`,`

https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#features
`],params:[]}}],r={name:e,canonicalReference:t,kind:s,fileUrlPath:n,isDeprecated:!1,members:a};export{t as canonicalReference,r as default,n as fileUrlPath,o as isDeprecated,s as kind,a as members,e as name};
