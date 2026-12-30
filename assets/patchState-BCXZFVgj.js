const e="patchState",t="@ngrx/signals!patchState:function",n="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",s=!1,r=[{kind:"Function",canonicalReference:"@ngrx/signals!patchState:function(1)",docComment:`/**
 * @description
 *
 * Updates the state of a SignalStore or SignalState. Accepts a sequence of partial state objects and partial state updaters.
 *
 * @usageNotes
 * \`\`\`ts
 * import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
 *
 * export const CounterStore = signalStore(
 *   withState({ count1: 0, count2: 0 }),
 *   withMethods((store) => ({
 *     incrementFirst(): void {
 *       patchState(store, (state) => ({ count1: state.count1 + 1 }));
 *     },
 *     resetSecond(): void {
 *       patchState(store, { count2: 0 });
 *     },
 *   }))
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function patchState<State extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(stateSource: "},{kind:"Reference",text:"WritableStateSource",canonicalReference:"@ngrx/signals!WritableStateSource:type"},{kind:"Content",text:"<State>"},{kind:"Content",text:", ...updaters: "},{kind:"Reference",text:"Array",canonicalReference:"!Array:interface"},{kind:"Content",text:"<"},{kind:"Reference",text:"Partial",canonicalReference:"!Partial:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"NoInfer",canonicalReference:"!NoInfer:type"},{kind:"Content",text:"<State>> | "},{kind:"Reference",text:"PartialStateUpdater",canonicalReference:"@ngrx/signals!PartialStateUpdater:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"NoInfer",canonicalReference:"!NoInfer:type"},{kind:"Content",text:"<State>>>"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:17,endIndex:18},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"stateSource",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1},{parameterName:"updaters",parameterTypeTokenRange:{startIndex:6,endIndex:16},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"patchState",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Updates the state of a SignalStore or SignalState. Accepts a sequence of partial state objects and partial state updaters.

`,usageNotes:`
\`\`\`ts
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count1: 0, count2: 0 }),
  withMethods((store) => ({
    incrementFirst(): void {
      patchState(store, (state) => ({ count1: state.count1 + 1 }));
    },
    resetSecond(): void {
      patchState(store, { count2: 0 });
    },
  }))
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:r};export{t as canonicalReference,o as default,a as fileUrlPath,s as isDeprecated,n as kind,r as members,e as name};
