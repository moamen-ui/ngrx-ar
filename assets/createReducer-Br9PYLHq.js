const e="createReducer",n="@ngrx/store!createReducer:function",t="Function",a="../../dist/modules/store/types/ngrx-store.d.ts",i=!1,r=[{kind:"Function",canonicalReference:"@ngrx/store!createReducer:function(1)",docComment:`/**
 * @description Creates a reducer function to handle state transitions.
 *
 * Reducer creators reduce the explicitness of reducer functions with switch statements.
 *
 * @param initialState - Provides a state value if the current state is \`undefined\`, as it is initially.
 *
 * @param ons - Associations between actions and state changes.
 *
 * @returns A reducer function.
 *
 * @usageNotes
 *
 * - Must be used with \`ActionCreator\`'s (returned by \`createAction\`). Cannot be used with class-based action creators. - The returned \`ActionReducer\` does not require being wrapped with another function.
 *
 * **Declaring a reducer creator**
 * \`\`\`ts
 * export const reducer = createReducer(
 *   initialState,
 *   on(
 *     featureActions.actionOne,
 *     featureActions.actionTwo,
 *     (state, { updatedValue }) => ({ ...state, prop: updatedValue })
 *   ),
 *   on(featureActions.actionThree, () => initialState);
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function createReducer<S, A extends "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:" = "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:", R extends "},{kind:"Reference",text:"ActionReducer",canonicalReference:"@ngrx/store!ActionReducer:interface"},{kind:"Content",text:"<S, A>"},{kind:"Content",text:" = "},{kind:"Reference",text:"ActionReducer",canonicalReference:"@ngrx/store!ActionReducer:interface"},{kind:"Content",text:"<S, A>"},{kind:"Content",text:">(initialState: "},{kind:"Content",text:"S"},{kind:"Content",text:", ...ons: "},{kind:"Reference",text:"ReducerTypes",canonicalReference:"@ngrx/store!ReducerTypes:interface"},{kind:"Content",text:"<S, readonly "},{kind:"Reference",text:"ActionCreator",canonicalReference:"@ngrx/store!ActionCreator:type"},{kind:"Content",text:"[]>[]"},{kind:"Content",text:"): "},{kind:"Content",text:"R"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:18,endIndex:19},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"initialState",parameterTypeTokenRange:{startIndex:11,endIndex:12},isOptional:!1},{parameterName:"ons",parameterTypeTokenRange:{startIndex:13,endIndex:17},isOptional:!1}],typeParameters:[{typeParameterName:"S",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"A",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:3,endIndex:4}},{typeParameterName:"R",constraintTokenRange:{startIndex:5,endIndex:7},defaultTypeTokenRange:{startIndex:8,endIndex:10}}],name:"createReducer",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Creates a reducer function to handle state transitions.

Reducer creators reduce the explicitness of reducer functions with switch statements.

`,usageNotes:`

- Must be used with \`ActionCreator\`'s (returned by \`createAction\`). Cannot be used with class-based action creators. - The returned \`ActionReducer\` does not require being wrapped with another function.

**Declaring a reducer creator**
\`\`\`ts
export const reducer = createReducer(
  initialState,
  on(
    featureActions.actionOne,
    featureActions.actionTwo,
    (state, { updatedValue }) => ({ ...state, prop: updatedValue })
  ),
  on(featureActions.actionThree, () => initialState);
);
\`\`\`

`,remarks:"",deprecated:"",returns:` A reducer function.

`,see:[],params:[{name:"initialState",description:"Provides a state value if the current state is `undefined`, as it is initially.\n\n"},{name:"ons",description:`Associations between actions and state changes.

`}]}}],s={name:e,canonicalReference:n,kind:t,fileUrlPath:a,isDeprecated:!1,members:r};export{n as canonicalReference,s as default,a as fileUrlPath,i as isDeprecated,t as kind,r as members,e as name};
