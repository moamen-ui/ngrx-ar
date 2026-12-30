const e="getState",t="@ngrx/signals!getState:function",n="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",s=!1,o=[{kind:"Function",canonicalReference:"@ngrx/signals!getState:function(1)",docComment:`/**
 * @description
 *
 * Returns a snapshot of the current state from a SignalStore or SignalState. When used within a reactive context, state changes are automatically tracked.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Component, effect, inject } from '@angular/core';
 * import { getState, signalStore, withState } from '@ngrx/signals';
 *
 * export const CounterStore = signalStore(
 *   withState({ count1: 0, count2: 0 })
 * );
 *
 * \\@Component(...)
 * export class Counter {
 *   readonly store = inject(CounterStore);
 *
 *   constructor() {
 *     effect(() => {
 *       const state = getState(this.store);
 *       // 👇 Logs on state changes.
 *       console.log(state);
 *     });
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function getState<State extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(stateSource: "},{kind:"Reference",text:"StateSource",canonicalReference:"@ngrx/signals!StateSource:type"},{kind:"Content",text:"<State>"},{kind:"Content",text:"): "},{kind:"Content",text:"State"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:7},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"stateSource",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"getState",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Returns a snapshot of the current state from a SignalStore or SignalState. When used within a reactive context, state changes are automatically tracked.

`,usageNotes:`
\`\`\`ts
import { Component, effect, inject } from '@angular/core';
import { getState, signalStore, withState } from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count1: 0, count2: 0 })
);

\\@Component(...)
export class Counter {
  readonly store = inject(CounterStore);

  constructor() {
    effect(() => {
      const state = getState(this.store);
      // 👇 Logs on state changes.
      console.log(state);
    });
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:o};export{t as canonicalReference,r as default,a as fileUrlPath,s as isDeprecated,n as kind,o as members,e as name};
