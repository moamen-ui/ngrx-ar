const e="EntityActionFactory",t="@ngrx/data!EntityActionFactory:class",n="Class",a="../../dist/modules/data/types/ngrx-data.d.ts",r=!1,i=[{kind:"Class",canonicalReference:"@ngrx/data!EntityActionFactory:class",docComment:"",excerptTokens:[{kind:"Content",text:"declare class EntityActionFactory "}],fileUrlPath:"../../dist/modules/data/types/ngrx-data.d.ts",releaseTag:"Public",isAbstract:!1,name:"EntityActionFactory",preserveMemberOrder:!1,members:[{kind:"Method",canonicalReference:"@ngrx/data!EntityActionFactory#create:member(1)",docComment:`/**
 * Create an EntityAction to perform an operation (op) for a particular entity type (entityName) with optional data and other optional flags
 *
 * @param entityName - Name of the entity type
 *
 * @param entityOp - Operation to perform (EntityOp)
 *
 * @param data - data for the operation
 *
 * @param options - additional options
 */
`,excerptTokens:[{kind:"Content",text:"create<P = "},{kind:"Content",text:"any"},{kind:"Content",text:">(entityName: "},{kind:"Content",text:"string"},{kind:"Content",text:", entityOp: "},{kind:"Reference",text:"EntityOp",canonicalReference:"@ngrx/data!EntityOp:enum"},{kind:"Content",text:", data?: "},{kind:"Content",text:"P"},{kind:"Content",text:", options?: "},{kind:"Reference",text:"EntityActionOptions",canonicalReference:"@ngrx/data!EntityActionOptions:interface"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:"<P>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"P",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],isStatic:!1,returnTypeTokenRange:{startIndex:11,endIndex:13},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"entityName",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1},{parameterName:"entityOp",parameterTypeTokenRange:{startIndex:5,endIndex:6},isOptional:!1},{parameterName:"data",parameterTypeTokenRange:{startIndex:7,endIndex:8},isOptional:!0},{parameterName:"options",parameterTypeTokenRange:{startIndex:9,endIndex:10},isOptional:!0}],isOptional:!1,isAbstract:!1,name:"create",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create an EntityAction to perform an operation (op) for a particular entity type (entityName) with optional data and other optional flags

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"entityName",description:`Name of the entity type

`},{name:"entityOp",description:`Operation to perform (EntityOp)

`},{name:"data",description:`data for the operation

`},{name:"options",description:`additional options
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityActionFactory#create:member(2)",docComment:`/**
 * Create an EntityAction to perform an operation (op) for a particular entity type (entityName) with optional data and other optional flags
 *
 * @param payload - Defines the EntityAction and its options
 */
`,excerptTokens:[{kind:"Content",text:"create<P = "},{kind:"Content",text:"any"},{kind:"Content",text:">(payload: "},{kind:"Reference",text:"EntityActionPayload",canonicalReference:"@ngrx/data!EntityActionPayload:interface"},{kind:"Content",text:"<P>"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:"<P>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"P",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],isStatic:!1,returnTypeTokenRange:{startIndex:6,endIndex:8},releaseTag:"Public",isProtected:!1,overloadIndex:2,parameters:[{parameterName:"payload",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"create",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create an EntityAction to perform an operation (op) for a particular entity type (entityName) with optional data and other optional flags

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"payload",description:`Defines the EntityAction and its options
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityActionFactory#createCore:member(1)",docComment:`/**
 * Create an EntityAction to perform an operation (op) for a particular entity type (entityName) with optional data and other optional flags
 *
 * @param payload - Defines the EntityAction and its options
 */
`,excerptTokens:[{kind:"Content",text:"protected createCore<P = "},{kind:"Content",text:"any"},{kind:"Content",text:">(payload: "},{kind:"Reference",text:"EntityActionPayload",canonicalReference:"@ngrx/data!EntityActionPayload:interface"},{kind:"Content",text:"<P>"},{kind:"Content",text:"): "},{kind:"Content",text:`{
        type: string;
        payload: `},{kind:"Reference",text:"EntityActionPayload",canonicalReference:"@ngrx/data!EntityActionPayload:interface"},{kind:"Content",text:`<P>;
    }`},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"P",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],isStatic:!1,returnTypeTokenRange:{startIndex:6,endIndex:9},releaseTag:"Public",isProtected:!0,overloadIndex:1,parameters:[{parameterName:"payload",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"createCore",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create an EntityAction to perform an operation (op) for a particular entity type (entityName) with optional data and other optional flags

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"payload",description:`Defines the EntityAction and its options
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityActionFactory#createFromAction:member(1)",docComment:`/**
 * Create an EntityAction from another EntityAction, replacing properties with those from newPayload;
 *
 * @param from - Source action that is the base for the new action
 *
 * @param newProperties - New EntityAction properties that replace the source action properties
 */
`,excerptTokens:[{kind:"Content",text:"createFromAction<P = "},{kind:"Content",text:"any"},{kind:"Content",text:">(from: "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:", newProperties: "},{kind:"Reference",text:"Partial",canonicalReference:"!Partial:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"EntityActionPayload",canonicalReference:"@ngrx/data!EntityActionPayload:interface"},{kind:"Content",text:"<P>>"},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAction",canonicalReference:"@ngrx/data!EntityAction:interface"},{kind:"Content",text:"<P>"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"P",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],isStatic:!1,returnTypeTokenRange:{startIndex:10,endIndex:12},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"from",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1},{parameterName:"newProperties",parameterTypeTokenRange:{startIndex:5,endIndex:9},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"createFromAction",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Create an EntityAction from another EntityAction, replacing properties with those from newPayload;

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[{name:"from",description:`Source action that is the base for the new action

`},{name:"newProperties",description:`New EntityAction properties that replace the source action properties
`}]}},{kind:"Method",canonicalReference:"@ngrx/data!EntityActionFactory#formatActionType:member(1)",docComment:"",excerptTokens:[{kind:"Content",text:"formatActionType(op: "},{kind:"Content",text:"string"},{kind:"Content",text:", tag: "},{kind:"Content",text:"string"},{kind:"Content",text:"): "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:5,endIndex:6},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"op",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"tag",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1}],isOptional:!1,isAbstract:!1,name:"formatActionType",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:i};export{t as canonicalReference,o as default,a as fileUrlPath,r as isDeprecated,n as kind,i as members,e as name};
