const e="withMethods",t="@ngrx/signals!withMethods:function",n="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",o=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals!withMethods:function(1)",docComment:`/**
 * @description
 *
 * Adds methods to a SignalStore.
 *
 * @usageNotes
 * \`\`\`ts
 * import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
 *
 * export const CounterStore = signalStore(
 *   withState({ count: 0 }),
 *   withMethods((store) => ({
 *     increment(): void {
 *       patchState(store, ({ count }) => ({ count: count + 1 }));
 *     },
 *     decrement(): void {
 *       patchState(store, ({ count }) => ({ count: count - 1 }));
 *     },
 *   }))
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function withMethods<Input extends "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:", Methods extends "},{kind:"Reference",text:"MethodsDictionary",canonicalReference:"@ngrx/signals!~MethodsDictionary:type"},{kind:"Content",text:">(methodsFactory: "},{kind:"Content",text:"(store: "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"StateSignals",canonicalReference:"@ngrx/signals!StateSignals:type"},{kind:"Content",text:"<Input['state']> & Input['props'] & Input['methods'] & "},{kind:"Reference",text:"WritableStateSource",canonicalReference:"@ngrx/signals!WritableStateSource:type"},{kind:"Content",text:"<Input['state']>>) => Methods"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:`<Input, {
    state: {};
    props: {};
    methods: Methods;
}>`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:13,endIndex:15},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"methodsFactory",parameterTypeTokenRange:{startIndex:5,endIndex:12},isOptional:!1}],typeParameters:[{typeParameterName:"Input",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Methods",constraintTokenRange:{startIndex:3,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withMethods",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Adds methods to a SignalStore.

`,usageNotes:`
\`\`\`ts
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment(): void {
      patchState(store, ({ count }) => ({ count: count + 1 }));
    },
    decrement(): void {
      patchState(store, ({ count }) => ({ count: count - 1 }));
    },
  }))
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:s};export{t as canonicalReference,r as default,a as fileUrlPath,o as isDeprecated,n as kind,s as members,e as name};
