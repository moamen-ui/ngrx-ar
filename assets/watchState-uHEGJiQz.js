const e="watchState",t="@ngrx/signals!watchState:function",n="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",s=!1,o=[{kind:"Function",canonicalReference:"@ngrx/signals!watchState:function(1)",docComment:`/**
 * @description
 *
 * Synchronously tracks state changes of a SignalStore or SignalState.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Component } from '@angular/core';
 * import { signalState, watchState } from '@ngrx/signals';
 *
 * \\@Component(...)
 * export class Counter {
 *   readonly state = signalState({ count1: 0, count2: 0 });
 *
 *   constructor() {
 *     // 👇 Synchronously logs every state change without debouncing.
 *     watchState(this.state, console.log);
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function watchState<State extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(stateSource: "},{kind:"Reference",text:"StateSource",canonicalReference:"@ngrx/signals!StateSource:type"},{kind:"Content",text:"<State>"},{kind:"Content",text:", watcher: "},{kind:"Reference",text:"StateWatcher",canonicalReference:"@ngrx/signals!StateWatcher:type"},{kind:"Content",text:"<State>"},{kind:"Content",text:", config?: "},{kind:"Content",text:`{
    injector?: `},{kind:"Reference",text:"Injector",canonicalReference:"@angular/core!Injector:class"},{kind:"Content",text:`;
}`},{kind:"Content",text:"): "},{kind:"Content",text:`{
    destroy(): void;
}`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:13,endIndex:14},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"stateSource",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1},{parameterName:"watcher",parameterTypeTokenRange:{startIndex:6,endIndex:8},isOptional:!1},{parameterName:"config",parameterTypeTokenRange:{startIndex:9,endIndex:12},isOptional:!0}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"watchState",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Synchronously tracks state changes of a SignalStore or SignalState.

`,usageNotes:`
\`\`\`ts
import { Component } from '@angular/core';
import { signalState, watchState } from '@ngrx/signals';

\\@Component(...)
export class Counter {
  readonly state = signalState({ count1: 0, count2: 0 });

  constructor() {
    // 👇 Synchronously logs every state change without debouncing.
    watchState(this.state, console.log);
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:o};export{t as canonicalReference,r as default,a as fileUrlPath,s as isDeprecated,n as kind,o as members,e as name};
