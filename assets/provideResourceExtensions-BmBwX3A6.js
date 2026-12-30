const e="provideResourceExtensions",n="@ngrx/signals/resource!provideResourceExtensions:function",r="Function",o="../../dist/modules/signals/types/ngrx-signals-resource.d.ts",s=!1,t=[{kind:"Function",canonicalReference:"@ngrx/signals/resource!provideResourceExtensions:function(1)",docComment:`/**
 * @description
 *
 * Registers resource extensions for a given injector scope (application, route, or component). Any resource wrapped with \`extendResource\` within that scope automatically has these extensions applied.
 *
 * The provider is scope-aware and composes with extensions registered by parent injectors, so defaults can be layered at the application level and refined at the route or component level without discarding the parent configuration.
 *
 * @usageNotes
 * \`\`\`ts
 * import { bootstrapApplication } from '@angular/platform-browser';
 * import {
 *   provideResourceExtensions,
 *   withValueOnError,
 * } from '@ngrx/signals/resource';
 *
 * bootstrapApplication(App, {
 *   providers: [provideResourceExtensions(withValueOnError(undefined))],
 * });
 * \`\`\`
 *
 * @experimental
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideResourceExtensions(...extensions: "},{kind:"Reference",text:"ResourceExtension",canonicalReference:"@ngrx/signals/resource!ResourceExtension:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"Resource",canonicalReference:"@angular/core!Resource:interface"},{kind:"Content",text:"<unknown>>[]"},{kind:"Content",text:"): "},{kind:"Reference",text:"Provider",canonicalReference:"@angular/core!Provider:type"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-resource.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:7},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"extensions",parameterTypeTokenRange:{startIndex:1,endIndex:5},isOptional:!1}],name:"provideResourceExtensions",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!0},summary:`

Registers resource extensions for a given injector scope (application, route, or component). Any resource wrapped with \`extendResource\` within that scope automatically has these extensions applied.

The provider is scope-aware and composes with extensions registered by parent injectors, so defaults can be layered at the application level and refined at the route or component level without discarding the parent configuration.

`,usageNotes:`
\`\`\`ts
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideResourceExtensions,
  withValueOnError,
} from '@ngrx/signals/resource';

bootstrapApplication(App, {
  providers: [provideResourceExtensions(withValueOnError(undefined))],
});
\`\`\`


`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:r,fileUrlPath:o,isDeprecated:!1,members:t};export{n as canonicalReference,i as default,o as fileUrlPath,s as isDeprecated,r as kind,t as members,e as name};
