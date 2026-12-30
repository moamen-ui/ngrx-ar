const e="createAction",n="@ngrx/store!createAction:function",t="Function",a="../../dist/modules/store/types/ngrx-store.d.ts",o=!1,r=[{kind:"Function",canonicalReference:"@ngrx/store!createAction:function(1)",docComment:`/**
 * @description Creates a configured \`Creator\` function that, when called, returns an object in the shape of the \`Action\` interface with no additional metadata.
 *
 * @param type - Describes the action that will be dispatched
 *
 * @usageNotes
 *
 * Declaring an action creator:
 * \`\`\`ts
 * export const increment = createAction('[Counter] Increment');
 * \`\`\`
 *
 * Dispatching an action:
 * \`\`\`ts
 * store.dispatch(increment());
 * \`\`\`
 *
 * Referencing the action in a reducer:
 * \`\`\`ts
 * on(CounterActions.increment, (state) => ({ ...state, count: state.count + 1 }))
 * \`\`\`
 *
 * Referencing the action in an effect:
 * \`\`\`ts
 * effectName$ = createEffect(
 *   () => this.actions$.pipe(
 *     ofType(CounterActions.increment),
 *     // ...
 *   )
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function createAction<T extends "},{kind:"Content",text:"string"},{kind:"Content",text:">(type: "},{kind:"Content",text:"T"},{kind:"Content",text:"): "},{kind:"Reference",text:"ActionCreator",canonicalReference:"@ngrx/store!ActionCreator:type"},{kind:"Content",text:"<T, () => "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:"<T>>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:5,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"type",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createAction",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:" Creates a configured `Creator` function that, when called, returns an object in the shape of the `Action` interface with no additional metadata.\n\n",usageNotes:`

Declaring an action creator:
\`\`\`ts
export const increment = createAction('[Counter] Increment');
\`\`\`

Dispatching an action:
\`\`\`ts
store.dispatch(increment());
\`\`\`

Referencing the action in a reducer:
\`\`\`ts
on(CounterActions.increment, (state) => ({ ...state, count: state.count + 1 }))
\`\`\`

Referencing the action in an effect:
\`\`\`ts
effectName$ = createEffect(
  () => this.actions$.pipe(
    ofType(CounterActions.increment),
    // ...
  )
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[{name:"type",description:`Describes the action that will be dispatched

`}]}},{kind:"Function",canonicalReference:"@ngrx/store!createAction:function(2)",docComment:`/**
 * @description Creates a configured \`Creator\` function that, when called, returns an object in the shape of the \`Action\` interface with metadata provided by the \`props\` or \`emptyProps\` functions.
 *
 * @param type - Describes the action that will be dispatched
 *
 * @usageNotes
 *
 * Declaring an action creator:
 * \`\`\`ts
 * export const loginSuccess = createAction(
 *   '[Auth/API] Login Success',
 *   props<{ user: User }>()
 * );
 * \`\`\`
 *
 * Dispatching an action:
 * \`\`\`ts
 * store.dispatch(loginSuccess({ user: newUser }));
 * \`\`\`
 *
 * Referencing the action in a reducer:
 * \`\`\`ts
 * on(AuthApiActions.loginSuccess, (state, { user }) => ({ ...state, user }))
 * \`\`\`
 *
 * Referencing the action in an effect:
 * \`\`\`ts
 * effectName$ = createEffect(
 *   () => this.actions$.pipe(
 *     ofType(AuthApiActions.loginSuccess),
 *     // ...
 *   )
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function createAction<T extends "},{kind:"Content",text:"string"},{kind:"Content",text:", P extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(type: "},{kind:"Content",text:"T"},{kind:"Content",text:", config: "},{kind:"Reference",text:"ActionCreatorProps",canonicalReference:"@ngrx/store!ActionCreatorProps:interface"},{kind:"Content",text:"<P> & "},{kind:"Reference",text:"NotAllowedCheck",canonicalReference:"@ngrx/store!NotAllowedCheck:type"},{kind:"Content",text:"<P>"},{kind:"Content",text:"): "},{kind:"Reference",text:"ActionCreator",canonicalReference:"@ngrx/store!ActionCreator:type"},{kind:"Content",text:"<T, (props: P & "},{kind:"Reference",text:"NotAllowedCheck",canonicalReference:"@ngrx/store!NotAllowedCheck:type"},{kind:"Content",text:"<P>) => P & "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:"<T>>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:12,endIndex:18},releaseTag:"Public",overloadIndex:2,parameters:[{parameterName:"type",parameterTypeTokenRange:{startIndex:5,endIndex:6},isOptional:!1},{parameterName:"config",parameterTypeTokenRange:{startIndex:7,endIndex:11},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"P",constraintTokenRange:{startIndex:3,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createAction",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:" Creates a configured `Creator` function that, when called, returns an object in the shape of the `Action` interface with metadata provided by the `props` or `emptyProps` functions.\n\n",usageNotes:`

Declaring an action creator:
\`\`\`ts
export const loginSuccess = createAction(
  '[Auth/API] Login Success',
  props<{ user: User }>()
);
\`\`\`

Dispatching an action:
\`\`\`ts
store.dispatch(loginSuccess({ user: newUser }));
\`\`\`

Referencing the action in a reducer:
\`\`\`ts
on(AuthApiActions.loginSuccess, (state, { user }) => ({ ...state, user }))
\`\`\`

Referencing the action in an effect:
\`\`\`ts
effectName$ = createEffect(
  () => this.actions$.pipe(
    ofType(AuthApiActions.loginSuccess),
    // ...
  )
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[{name:"type",description:`Describes the action that will be dispatched

`}]}},{kind:"Function",canonicalReference:"@ngrx/store!createAction:function(3)",docComment:"",excerptTokens:[{kind:"Content",text:"declare function createAction<T extends "},{kind:"Content",text:"string"},{kind:"Content",text:", P extends "},{kind:"Content",text:"any[]"},{kind:"Content",text:", R extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(type: "},{kind:"Content",text:"T"},{kind:"Content",text:", creator: "},{kind:"Reference",text:"Creator",canonicalReference:"@ngrx/store!Creator:type"},{kind:"Content",text:"<P, R & "},{kind:"Reference",text:"NotAllowedCheck",canonicalReference:"@ngrx/store!NotAllowedCheck:type"},{kind:"Content",text:"<R>>"},{kind:"Content",text:"): "},{kind:"Reference",text:"FunctionWithParametersType",canonicalReference:"@ngrx/store!FunctionWithParametersType:type"},{kind:"Content",text:"<P, R & "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:"<T>> & "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:14,endIndex:20},releaseTag:"Public",overloadIndex:3,parameters:[{parameterName:"type",parameterTypeTokenRange:{startIndex:7,endIndex:8},isOptional:!1},{parameterName:"creator",parameterTypeTokenRange:{startIndex:9,endIndex:13},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"P",constraintTokenRange:{startIndex:3,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"R",constraintTokenRange:{startIndex:5,endIndex:6},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createAction",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:t,fileUrlPath:a,isDeprecated:!1,members:r};export{n as canonicalReference,i as default,a as fileUrlPath,o as isDeprecated,t as kind,r as members,e as name};
