const e="withValueOnLoading",n="@ngrx/signals/resource!withValueOnLoading:function",t="Function",a="../../dist/modules/signals/types/ngrx-signals-resource.d.ts",r=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/resource!withValueOnLoading:function(1)",docComment:`/**
 * @description
 *
 * Creates a resource extension that returns a specific fallback value while the resource is loading, instead of resetting \`value()\` to \`undefined\`.
 *
 * @usageNotes
 * \`\`\`ts
 * import { httpResource } from '@angular/common/http';
 * import { extendResource, withValueOnLoading } from '@ngrx/signals/resource';
 *
 * const todosResource = extendResource(
 *   httpResource<Todo[]>(() => \`/api/todos\`),
 *   withValueOnLoading([])
 * );
 *
 * // \`value()\` returns \`[]\` on initial load and on every subsequent reload.
 * \`\`\`
 *
 * @experimental
 */
`,excerptTokens:[{kind:"Content",text:"declare function withValueOnLoading<R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<unknown>"},{kind:"Content",text:">(value: "},{kind:"Content",text:"R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<infer V> ? V : never"},{kind:"Content",text:"): "},{kind:"Reference",text:"ResourceExtension",canonicalReference:"@ngrx/signals/resource!ResourceExtension:type"},{kind:"Content",text:"<R>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-resource.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:10},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"value",parameterTypeTokenRange:{startIndex:4,endIndex:7},isOptional:!1}],typeParameters:[{typeParameterName:"R",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withValueOnLoading",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!0},summary:"\n\nCreates a resource extension that returns a specific fallback value while the resource is loading, instead of resetting `value()` to `undefined`.\n\n",usageNotes:`
\`\`\`ts
import { httpResource } from '@angular/common/http';
import { extendResource, withValueOnLoading } from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => \`/api/todos\`),
  withValueOnLoading([])
);

// \`value()\` returns \`[]\` on initial load and on every subsequent reload.
\`\`\`


`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:n,kind:t,fileUrlPath:a,isDeprecated:!1,members:s};export{n as canonicalReference,o as default,a as fileUrlPath,r as isDeprecated,t as kind,s as members,e as name};
