const s="on",e="@ngrx/store!on:function",n="Function",t="../../dist/modules/store/types/ngrx-store.d.ts",r=!1,a=[{kind:"Function",canonicalReference:"@ngrx/store!on:function(1)",docComment:`/**
 * @description Associates actions with a given state change function. A state change function must be provided as the last parameter.
 *
 * @param args - \`ActionCreator\`'s followed by a state change function.
 *
 * @returns an association of action types with a state change function.
 *
 * @usageNotes
 * \`\`\`ts
 * on(AuthApiActions.loginSuccess, (state, { user }) => ({ ...state, user }))
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function on<State, Creators extends "},{kind:"Content",text:"readonly "},{kind:"Reference",text:"ActionCreator",canonicalReference:"@ngrx/store!ActionCreator:type"},{kind:"Content",text:"[]"},{kind:"Content",text:", InferredState = "},{kind:"Content",text:"State"},{kind:"Content",text:">(...args: "},{kind:"Content",text:`[
    ...creators: Creators,
    reducer: `},{kind:"Reference",text:"OnReducer",canonicalReference:"@ngrx/store!~OnReducer:interface"},{kind:"Content",text:`<State extends infer S ? S : never, Creators, InferredState>
]`},{kind:"Content",text:"): "},{kind:"Reference",text:"ReducerTypes",canonicalReference:"@ngrx/store!ReducerTypes:interface"},{kind:"Content",text:"<unknown extends State ? InferredState : State, Creators>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:11,endIndex:13},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"args",parameterTypeTokenRange:{startIndex:7,endIndex:10},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Creators",constraintTokenRange:{startIndex:1,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"InferredState",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:5,endIndex:6}}],name:"on",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Associates actions with a given state change function. A state change function must be provided as the last parameter.

`,usageNotes:"\n```ts\non(AuthApiActions.loginSuccess, (state, { user }) => ({ ...state, user }))\n```\n\n",remarks:"",deprecated:"",returns:` an association of action types with a state change function.

`,see:[],params:[{name:"args",description:"`ActionCreator`'s followed by a state change function.\n\n"}]}}],o={name:"on",canonicalReference:e,kind:n,fileUrlPath:t,isDeprecated:!1,members:a};export{e as canonicalReference,o as default,t as fileUrlPath,r as isDeprecated,n as kind,a as members,s as name};
