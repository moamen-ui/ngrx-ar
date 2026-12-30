const e="extendResource",n="@ngrx/signals/resource!extendResource:function",t="Function",o="../../dist/modules/signals/types/ngrx-signals-resource.d.ts",r=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/resource!extendResource:function(1)",docComment:`/**
 * @description
 *
 * Applies extensions to a resource and returns it with its original type preserved.
 *
 * Extensions registered for the current injector scope via \`provideResourceExtensions\` are applied first, followed by the extensions passed as arguments. When multiple extensions share the same \`type\`, the last one wins.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Component } from '@angular/core';
 * import { httpResource } from '@angular/common/http';
 * import {
 *   extendResource,
 *   withPreviousValueOnLoading,
 *   withValueOnError,
 * } from '@ngrx/signals/resource';
 *
 * \\@Component({
 *   // ...
 * })
 * export class TodoList {
 *   readonly todosResource = extendResource(
 *     httpResource<Todo[]>(() => \`/api/todos\`),
 *     withPreviousValueOnLoading(),
 *     withValueOnError(undefined)
 *   );
 * }
 * \`\`\`
 *
 * When global extensions are registered, passing the resource alone is enough to apply them:
 * \`\`\`ts
 * readonly todosResource = extendResource(
 *   httpResource<Todo[]>(() => \`/api/todos\`)
 * );
 * \`\`\`
 *
 * @experimental
 */
`,excerptTokens:[{kind:"Content",text:"declare function extendResource<R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<unknown>"},{kind:"Content",text:">(resource: "},{kind:"Content",text:"R"},{kind:"Content",text:", ...extensions: "},{kind:"Reference",text:"ResourceExtension",canonicalReference:"@ngrx/signals/resource!ResourceExtension:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"NoInfer",canonicalReference:"!NoInfer:type"},{kind:"Content",text:"<R>>[]"},{kind:"Content",text:"): "},{kind:"Content",text:"R"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-resource.d.ts",returnTypeTokenRange:{startIndex:11,endIndex:12},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"resource",parameterTypeTokenRange:{startIndex:4,endIndex:5},isOptional:!1},{parameterName:"extensions",parameterTypeTokenRange:{startIndex:6,endIndex:10},isOptional:!1}],typeParameters:[{typeParameterName:"R",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"extendResource",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!0},summary:`

Applies extensions to a resource and returns it with its original type preserved.

Extensions registered for the current injector scope via \`provideResourceExtensions\` are applied first, followed by the extensions passed as arguments. When multiple extensions share the same \`type\`, the last one wins.

`,usageNotes:`
\`\`\`ts
import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withPreviousValueOnLoading,
  withValueOnError,
} from '@ngrx/signals/resource';

\\@Component({
  // ...
})
export class TodoList {
  readonly todosResource = extendResource(
    httpResource<Todo[]>(() => \`/api/todos\`),
    withPreviousValueOnLoading(),
    withValueOnError(undefined)
  );
}
\`\`\`

When global extensions are registered, passing the resource alone is enough to apply them:
\`\`\`ts
readonly todosResource = extendResource(
  httpResource<Todo[]>(() => \`/api/todos\`)
);
\`\`\`


`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],a={name:e,canonicalReference:n,kind:t,fileUrlPath:o,isDeprecated:!1,members:s};export{n as canonicalReference,a as default,o as fileUrlPath,r as isDeprecated,t as kind,s as members,e as name};
