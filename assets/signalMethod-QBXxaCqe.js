const n="signalMethod",e="@ngrx/signals!signalMethod:function",t="Function",o="../../dist/modules/signals/types/ngrx-signals.d.ts",a=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals!signalMethod:function(1)",docComment:`/**
 * @description
 *
 * Creates a method for managing side effects with signals. The method accepts a signal, a computation function, or a static value.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Component, signal } from '@angular/core';
 * import { signalMethod } from '@ngrx/signals';
 *
 * \\@Component(...)
 * export class Counter {
 *   readonly count = signal(1);
 *   readonly logDoubledNumber = signalMethod<number>(
 *     (num) => console.log(num * 2)
 *   );
 *
 *   constructor() {
 *     this.logDoubledNumber(10); // logs: 20
 *
 *     this.logDoubledNumber(this.count); // logs: 2
 *     setTimeout(() => this.count.set(2), 1_000); // logs: 4 (after 1s)
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function signalMethod<Input>(processingFn: "},{kind:"Content",text:"(value: Input) => void"},{kind:"Content",text:", config?: "},{kind:"Content",text:`{
    injector?: `},{kind:"Reference",text:"Injector",canonicalReference:"@angular/core!Injector:class"},{kind:"Content",text:`;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalMethod",canonicalReference:"@ngrx/signals!SignalMethod:type"},{kind:"Content",text:"<Input>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:7,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"processingFn",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1},{parameterName:"config",parameterTypeTokenRange:{startIndex:3,endIndex:6},isOptional:!0}],typeParameters:[{typeParameterName:"Input",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"signalMethod",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates a method for managing side effects with signals. The method accepts a signal, a computation function, or a static value.

`,usageNotes:`
\`\`\`ts
import { Component, signal } from '@angular/core';
import { signalMethod } from '@ngrx/signals';

\\@Component(...)
export class Counter {
  readonly count = signal(1);
  readonly logDoubledNumber = signalMethod<number>(
    (num) => console.log(num * 2)
  );

  constructor() {
    this.logDoubledNumber(10); // logs: 20

    this.logDoubledNumber(this.count); // logs: 2
    setTimeout(() => this.count.set(2), 1_000); // logs: 4 (after 1s)
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:n,canonicalReference:e,kind:t,fileUrlPath:o,isDeprecated:!1,members:s};export{e as canonicalReference,i as default,o as fileUrlPath,a as isDeprecated,t as kind,s as members,n as name};
