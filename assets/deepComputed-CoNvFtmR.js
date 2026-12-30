const e="deepComputed",n="@ngrx/signals!deepComputed:function",t="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",s=!1,o=[{kind:"Function",canonicalReference:"@ngrx/signals!deepComputed:function(1)",docComment:`/**
 * @description
 *
 * Creates a computed signal with deeply nested signals for each property when the result is an object literal.
 *
 * @usageNotes
 * \`\`\`ts
 * import { signal } from '@angular/core';
 * import { deepComputed } from '@ngrx/signals';
 *
 * const limit = signal(10);
 * const offset = signal(0);
 *
 * const pagination = deepComputed(() => ({
 *   currentPage: Math.floor(offset() / limit()) + 1,
 *   pageSize: limit(),
 * }));
 *
 * console.log(pagination()); // { currentPage: 1, pageSize: 10 }
 * console.log(pagination.currentPage()); // 1
 * console.log(pagination.pageSize()); // 10
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function deepComputed<T>(computation: "},{kind:"Content",text:"() => T"},{kind:"Content",text:"): "},{kind:"Reference",text:"DeepSignalOf",canonicalReference:"@ngrx/signals!DeepSignalOf:type"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:3,endIndex:5},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"computation",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"deepComputed",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates a computed signal with deeply nested signals for each property when the result is an object literal.

`,usageNotes:`
\`\`\`ts
import { signal } from '@angular/core';
import { deepComputed } from '@ngrx/signals';

const limit = signal(10);
const offset = signal(0);

const pagination = deepComputed(() => ({
  currentPage: Math.floor(offset() / limit()) + 1,
  pageSize: limit(),
}));

console.log(pagination()); // { currentPage: 1, pageSize: 10 }
console.log(pagination.currentPage()); // 1
console.log(pagination.pageSize()); // 10
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:t,fileUrlPath:a,isDeprecated:!1,members:o};export{n as canonicalReference,i as default,a as fileUrlPath,s as isDeprecated,t as kind,o as members,e as name};
