const e="withReducer",n="@ngrx/signals/events!withReducer:function",t="Function",s="../../dist/modules/signals/types/ngrx-signals-events.d.ts",r=!1,a=[{kind:"Function",canonicalReference:"@ngrx/signals/events!withReducer:function(1)",docComment:`/**
 * @description
 *
 * SignalStore feature for defining state transitions based on dispatched events.
 *
 * @usageNotes
 * \`\`\`ts
 * import { signalStore, type, withState } from '@ngrx/signals';
 * import { event, on, withReducer } from '@ngrx/signals/events';
 *
 * const set = event('[Counter Page] Set', type<number>());
 *
 * const CounterStore = signalStore(
 *   withState({ count: 0 }),
 *   withReducer(
 *     on(set, ({ payload }) => ({ count: payload })),
 *   ),
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function withReducer<State extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(...caseReducers: "},{kind:"Reference",text:"CaseReducerResult",canonicalReference:"@ngrx/signals/events!~CaseReducerResult:type"},{kind:"Content",text:"<State, "},{kind:"Reference",text:"EventCreator",canonicalReference:"@ngrx/signals/events!EventCreator:type"},{kind:"Content",text:"<string, any>[]>[]"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:`<{
    state: State;
    props: {};
    methods: {};
}, `},{kind:"Reference",text:"EmptyFeatureResult",canonicalReference:"@ngrx/signals!EmptyFeatureResult:type"},{kind:"Content",text:">"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:12},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"caseReducers",parameterTypeTokenRange:{startIndex:3,endIndex:7},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withReducer",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

SignalStore feature for defining state transitions based on dispatched events.

`,usageNotes:`
\`\`\`ts
import { signalStore, type, withState } from '@ngrx/signals';
import { event, on, withReducer } from '@ngrx/signals/events';

const set = event('[Counter Page] Set', type<number>());

const CounterStore = signalStore(
  withState({ count: 0 }),
  withReducer(
    on(set, ({ payload }) => ({ count: payload })),
  ),
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:a};export{n as canonicalReference,i as default,s as fileUrlPath,r as isDeprecated,t as kind,a as members,e as name};
