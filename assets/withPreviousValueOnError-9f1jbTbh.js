const e="withPreviousValueOnError",n="@ngrx/signals/resource!withPreviousValueOnError:function",r="Function",t="../../dist/modules/signals/types/ngrx-signals-resource.d.ts",o=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/resource!withPreviousValueOnError:function(1)",docComment:`/**
 * @description
 *
 * Creates a resource extension that returns the last successfully resolved value when the resource enters the error state, instead of throwing when \`value()\` is read.
 *
 * @usageNotes
 * \`\`\`ts
 * import { httpResource } from '@angular/common/http';
 * import {
 *   extendResource,
 *   withPreviousValueOnError,
 * } from '@ngrx/signals/resource';
 *
 * const todosResource = extendResource(
 *   httpResource<Todo[]>(() => \`/api/todos\`),
 *   withPreviousValueOnError()
 * );
 *
 * // If the request fails, \`value()\` returns whatever was successfully loaded
 * // before, rather than throwing an error.
 * \`\`\`
 *
 * @experimental
 */
`,excerptTokens:[{kind:"Content",text:"declare function withPreviousValueOnError<R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<unknown>"},{kind:"Content",text:">(): "},{kind:"Reference",text:"ResourceExtension",canonicalReference:"@ngrx/signals/resource!ResourceExtension:type"},{kind:"Content",text:"<R>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-resource.d.ts",returnTypeTokenRange:{startIndex:4,endIndex:6},releaseTag:"Public",overloadIndex:1,parameters:[],typeParameters:[{typeParameterName:"R",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withPreviousValueOnError",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!0},summary:`

Creates a resource extension that returns the last successfully resolved value when the resource enters the error state, instead of throwing when \`value()\` is read.

`,usageNotes:`
\`\`\`ts
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withPreviousValueOnError,
} from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => \`/api/todos\`),
  withPreviousValueOnError()
);

// If the request fails, \`value()\` returns whatever was successfully loaded
// before, rather than throwing an error.
\`\`\`


`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],a={name:e,canonicalReference:n,kind:r,fileUrlPath:t,isDeprecated:!1,members:s};export{n as canonicalReference,a as default,t as fileUrlPath,o as isDeprecated,r as kind,s as members,e as name};
