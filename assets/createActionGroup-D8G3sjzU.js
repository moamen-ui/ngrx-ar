const e="createActionGroup",n="@ngrx/store!createActionGroup:function",t="Function",o="../../dist/modules/store/types/ngrx-store.d.ts",a=!1,r=[{kind:"Function",canonicalReference:"@ngrx/store!createActionGroup:function(1)",docComment:`/**
 * @description A function that creates a group of action creators with the same source.
 *
 * @param config - An object that contains a source and dictionary of events. An event is a key-value pair of an event name and event props.
 *
 * @returns A dictionary of action creators. The name of each action creator is created by camel casing the event name. The type of each action is created using the "[Source] Event Name" pattern.
 *
 * @usageNotes
 * \`\`\`ts
 * const authApiActions = createActionGroup({
 *   source: 'Auth API',
 *   events: {
 *     // defining events with payload using the \`props\` function
 *     'Login Success': props<{ userId: number; token: string }>(),
 *     'Login Failure': props<{ error: string }>(),
 *
 *     // defining an event without payload using the \`emptyProps\` function
 *     'Logout Success': emptyProps(),
 *
 *     // defining an event with payload using the props factory
 *     'Logout Failure': (error: Error) => ({ error }),
 *   },
 * });
 *
 * // action type: "[Auth API] Login Success"
 * authApiActions.loginSuccess({ userId: 10, token: 'ngrx' });
 *
 * // action type: "[Auth API] Login Failure"
 * authApiActions.loginFailure({ error: 'Login Failure!' });
 *
 * // action type: "[Auth API] Logout Success"
 * authApiActions.logoutSuccess();
 *
 * // action type: "[Auth API] Logout Failure";
 * authApiActions.logoutFailure(new Error('Logout Failure!'));
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function createActionGroup<Source extends "},{kind:"Content",text:"string"},{kind:"Content",text:", Events extends "},{kind:"Reference",text:"Record",canonicalReference:"!Record:type"},{kind:"Content",text:"<string, "},{kind:"Reference",text:"ActionCreatorProps",canonicalReference:"@ngrx/store!ActionCreatorProps:interface"},{kind:"Content",text:"<unknown> | "},{kind:"Reference",text:"Creator",canonicalReference:"@ngrx/store!Creator:type"},{kind:"Content",text:">"},{kind:"Content",text:">(config: "},{kind:"Reference",text:"ActionGroupConfig",canonicalReference:"@ngrx/store!~ActionGroupConfig:interface"},{kind:"Content",text:"<Source, Events>"},{kind:"Content",text:"): "},{kind:"Reference",text:"ActionGroup",canonicalReference:"@ngrx/store!~ActionGroup:type"},{kind:"Content",text:"<Source, Events>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:13,endIndex:15},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:10,endIndex:12},isOptional:!1}],typeParameters:[{typeParameterName:"Source",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Events",constraintTokenRange:{startIndex:3,endIndex:9},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createActionGroup",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` A function that creates a group of action creators with the same source.

`,usageNotes:`
\`\`\`ts
const authApiActions = createActionGroup({
  source: 'Auth API',
  events: {
    // defining events with payload using the \`props\` function
    'Login Success': props<{ userId: number; token: string }>(),
    'Login Failure': props<{ error: string }>(),

    // defining an event without payload using the \`emptyProps\` function
    'Logout Success': emptyProps(),

    // defining an event with payload using the props factory
    'Logout Failure': (error: Error) => ({ error }),
  },
});

// action type: "[Auth API] Login Success"
authApiActions.loginSuccess({ userId: 10, token: 'ngrx' });

// action type: "[Auth API] Login Failure"
authApiActions.loginFailure({ error: 'Login Failure!' });

// action type: "[Auth API] Logout Success"
authApiActions.logoutSuccess();

// action type: "[Auth API] Logout Failure";
authApiActions.logoutFailure(new Error('Logout Failure!'));
\`\`\`

`,remarks:"",deprecated:"",returns:` A dictionary of action creators. The name of each action creator is created by camel casing the event name. The type of each action is created using the "[Source] Event Name" pattern.

`,see:[],params:[{name:"config",description:`An object that contains a source and dictionary of events. An event is a key-value pair of an event name and event props.

`}]}}],i={name:e,canonicalReference:n,kind:t,fileUrlPath:o,isDeprecated:!1,members:r};export{n as canonicalReference,i as default,o as fileUrlPath,a as isDeprecated,t as kind,r as members,e as name};
