const e="withPreviousValueOnLoading",n="@ngrx/signals/resource!withPreviousValueOnLoading:function",t="Function",s="../../dist/modules/signals/types/ngrx-signals-resource.d.ts",o=!1,a=[{kind:"Function",canonicalReference:"@ngrx/signals/resource!withPreviousValueOnLoading:function(1)",docComment:`/**
 * @description
 *
 * Creates a resource extension that keeps the last resolved value while the resource is reloading, instead of resetting \`value()\` to \`undefined\`.
 *
 * @usageNotes
 * \`\`\`ts
 * import { httpResource } from '@angular/common/http';
 * import {
 *   extendResource,
 *   withPreviousValueOnLoading,
 * } from '@ngrx/signals/resource';
 *
 * const todosResource = extendResource(
 *   httpResource<Todo[]>(() => \`/api/todos?page=\${this.page()}\`),
 *   withPreviousValueOnLoading()
 * );
 *
 * // \`value()\` returns the previous page's data while the next page is loading,
 * // rather than \`undefined\`.
 * \`\`\`
 *
 * @experimental
 */
`,excerptTokens:[{kind:"Content",text:"declare function withPreviousValueOnLoading<R extends "},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<unknown>"},{kind:"Content",text:">(): "},{kind:"Reference",text:"ResourceExtension",canonicalReference:"@ngrx/signals/resource!ResourceExtension:type"},{kind:"Content",text:"<R>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-resource.d.ts",returnTypeTokenRange:{startIndex:4,endIndex:6},releaseTag:"Public",overloadIndex:1,parameters:[],typeParameters:[{typeParameterName:"R",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withPreviousValueOnLoading",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!0},summary:"\n\nCreates a resource extension that keeps the last resolved value while the resource is reloading, instead of resetting `value()` to `undefined`.\n\n",usageNotes:`
\`\`\`ts
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withPreviousValueOnLoading,
} from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => \`/api/todos?page=\${this.page()}\`),
  withPreviousValueOnLoading()
);

// \`value()\` returns the previous page's data while the next page is loading,
// rather than \`undefined\`.
\`\`\`


`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:a};export{n as canonicalReference,r as default,s as fileUrlPath,o as isDeprecated,t as kind,a as members,e as name};
