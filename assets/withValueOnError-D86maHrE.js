const e="withValueOnError",n="@ngrx/signals/resource!withValueOnError:function",t="Function",r="../../dist/modules/signals/types/ngrx-signals-resource.d.ts",a=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/resource!withValueOnError:function(1)",docComment:`/**
 * @description
 *
 * Creates a resource extension that returns a specific fallback value when the resource enters the error state, instead of throwing when \`value()\` is read.
 *
 * @usageNotes
 * \`\`\`ts
 * import { httpResource } from '@angular/common/http';
 * import { extendResource, withValueOnError } from '@ngrx/signals/resource';
 *
 * const todosResource = extendResource(
 *   httpResource<Todo[]>(() => \`/api/todos\`),
 *   withValueOnError([])
 * );
 *
 * // If the request fails, \`value()\` returns \`[]\` instead of throwing.
 * \`\`\`
 *
 * @experimental
 */
`,excerptTokens:[{kind:"Content",text:"declare function withValueOnError<R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<unknown>"},{kind:"Content",text:">(value: "},{kind:"Content",text:"R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<infer V> ? V : never"},{kind:"Content",text:"): "},{kind:"Reference",text:"ResourceExtension",canonicalReference:"@ngrx/signals/resource!ResourceExtension:type"},{kind:"Content",text:"<R>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-resource.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:10},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"value",parameterTypeTokenRange:{startIndex:4,endIndex:7},isOptional:!1}],typeParameters:[{typeParameterName:"R",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withValueOnError",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!0},summary:`

Creates a resource extension that returns a specific fallback value when the resource enters the error state, instead of throwing when \`value()\` is read.

`,usageNotes:`
\`\`\`ts
import { httpResource } from '@angular/common/http';
import { extendResource, withValueOnError } from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => \`/api/todos\`),
  withValueOnError([])
);

// If the request fails, \`value()\` returns \`[]\` instead of throwing.
\`\`\`


`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:n,kind:t,fileUrlPath:r,isDeprecated:!1,members:s};export{n as canonicalReference,o as default,r as fileUrlPath,a as isDeprecated,t as kind,s as members,e as name};
