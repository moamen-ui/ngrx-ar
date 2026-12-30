const e="flattenArgs",t="@ngrx/data!flattenArgs:function",n="Function",a="../../dist/modules/data/types/ngrx-data.d.ts",r=!1,s=[{kind:"Function",canonicalReference:"@ngrx/data!flattenArgs:function(1)",docComment:`/**
 * Flatten first arg if it is an array Allows fn with ...rest signature to be called with an array instead of spread Example:
 * \`\`\`
 * // See entity-action-operators.ts
 * const persistOps = [EntityOp.QUERY_ALL, EntityOp.ADD, ...];
 * actions.pipe(ofEntityOp(...persistOps)) // works
 * actions.pipe(ofEntityOp(persistOps)) // also works
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function flattenArgs<T>(args?: "},{kind:"Content",text:"any[]"},{kind:"Content",text:"): "},{kind:"Content",text:"T[]"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"args",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"flattenArgs",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Flatten first arg if it is an array Allows fn with ...rest signature to be called with an array instead of spread Example:
\`\`\`
// See entity-action-operators.ts
const persistOps = [EntityOp.QUERY_ALL, EntityOp.ADD, ...];
actions.pipe(ofEntityOp(...persistOps)) // works
actions.pipe(ofEntityOp(persistOps)) // also works
\`\`\`

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:s};export{t as canonicalReference,i as default,a as fileUrlPath,r as isDeprecated,n as kind,s as members,e as name};
