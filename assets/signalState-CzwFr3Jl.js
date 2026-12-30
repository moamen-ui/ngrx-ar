const n="signalState",t="@ngrx/signals!signalState:function",e="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",o=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals!signalState:function(1)",docComment:`/**
 * @description
 *
 * Creates a state container with deeply nested signals for each property that is an object literal.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Component } from '@angular/core';
 * import { signalState, patchState } from '@ngrx/signals';
 *
 * \\@Component(...)
 * export class Counter {
 *   readonly state = signalState({ count: 0 });
 *
 *   logCount(): void {
 *     console.log(this.state.count());
 *   }
 *
 *   increment(): void {
 *     patchState(this.state, ({ count }) => ({ count: count + 1 }));
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function signalState<State extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(initialState: "},{kind:"Content",text:"State"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalState",canonicalReference:"@ngrx/signals!SignalState:type"},{kind:"Content",text:"<State>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:5,endIndex:7},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"initialState",parameterTypeTokenRange:{startIndex:3,endIndex:4},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"signalState",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates a state container with deeply nested signals for each property that is an object literal.

`,usageNotes:`
\`\`\`ts
import { Component } from '@angular/core';
import { signalState, patchState } from '@ngrx/signals';

\\@Component(...)
export class Counter {
  readonly state = signalState({ count: 0 });

  logCount(): void {
    console.log(this.state.count());
  }

  increment(): void {
    patchState(this.state, ({ count }) => ({ count: count + 1 }));
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:n,canonicalReference:t,kind:e,fileUrlPath:a,isDeprecated:!1,members:s};export{t as canonicalReference,i as default,a as fileUrlPath,o as isDeprecated,e as kind,s as members,n as name};
