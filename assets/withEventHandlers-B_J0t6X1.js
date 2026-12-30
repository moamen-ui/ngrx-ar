const e="withEventHandlers",n="@ngrx/signals/events!withEventHandlers:function",t="Function",r="../../dist/modules/signals/types/ngrx-signals-events.d.ts",s=!1,a=[{kind:"Function",canonicalReference:"@ngrx/signals/events!withEventHandlers:function(1)",docComment:`/**
 * @description
 *
 * SignalStore feature for defining event handlers.
 *
 * @usageNotes
 * \`\`\`ts
 * import { signalStore, withState } from '@ngrx/signals';
 * import { event, Events, withEventHandlers } from '@ngrx/signals/events';
 *
 * const increment = event('[Counter Page] Increment');
 * const decrement = event('[Counter Page] Decrement');
 *
 * const CounterStore = signalStore(
 *   withState({ count: 0 }),
 *   withEventHandlers(({ count }, events = inject(Events)) => ({
 *     logCount$: events.on(increment, decrement).pipe(
 *       tap(({ type }) => console.log(type, count())),
 *     ),
 *   })),
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function withEventHandlers<Input extends "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:">(handlersFactory: "},{kind:"Content",text:"(store: "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"StateSignals",canonicalReference:"@ngrx/signals!StateSignals:type"},{kind:"Content",text:"<Input['state']> & Input['props'] & Input['methods'] & "},{kind:"Reference",text:"WritableStateSource",canonicalReference:"@ngrx/signals!WritableStateSource:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<Input['state']>>>) => "},{kind:"Reference",text:"Record",canonicalReference:"!Record:type"},{kind:"Content",text:"<string, "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<unknown>> | "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<unknown>[]"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:"<Input, "},{kind:"Reference",text:"EmptyFeatureResult",canonicalReference:"@ngrx/signals!EmptyFeatureResult:type"},{kind:"Content",text:">"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:19,endIndex:23},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"handlersFactory",parameterTypeTokenRange:{startIndex:3,endIndex:18},isOptional:!1}],typeParameters:[{typeParameterName:"Input",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withEventHandlers",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

SignalStore feature for defining event handlers.

`,usageNotes:`
\`\`\`ts
import { signalStore, withState } from '@ngrx/signals';
import { event, Events, withEventHandlers } from '@ngrx/signals/events';

const increment = event('[Counter Page] Increment');
const decrement = event('[Counter Page] Decrement');

const CounterStore = signalStore(
  withState({ count: 0 }),
  withEventHandlers(({ count }, events = inject(Events)) => ({
    logCount$: events.on(increment, decrement).pipe(
      tap(({ type }) => console.log(type, count())),
    ),
  })),
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:t,fileUrlPath:r,isDeprecated:!1,members:a};export{n as canonicalReference,i as default,r as fileUrlPath,s as isDeprecated,t as kind,a as members,e as name};
