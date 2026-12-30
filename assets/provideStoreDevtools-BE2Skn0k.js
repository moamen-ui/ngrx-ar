const e="provideStoreDevtools",o="@ngrx/store-devtools!provideStoreDevtools:function",n="Function",t="../../dist/modules/store-devtools/types/ngrx-store-devtools.d.ts",s=!1,r=[{kind:"Function",canonicalReference:"@ngrx/store-devtools!provideStoreDevtools:function(1)",docComment:`/**
 * Provides developer tools and instrumentation for \`Store\`.
 *
 * @usageNotes
 * \`\`\`ts
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideStoreDevtools({
 *       maxAge: 25,
 *       logOnly: !isDevMode(),
 *     }),
 *   ],
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideStoreDevtools(options?: "},{kind:"Reference",text:"StoreDevtoolsOptions",canonicalReference:"@ngrx/store-devtools!StoreDevtoolsOptions:type"},{kind:"Content",text:"): "},{kind:"Reference",text:"EnvironmentProviders",canonicalReference:"@angular/core!EnvironmentProviders:type"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store-devtools/types/ngrx-store-devtools.d.ts",returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"options",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!0}],name:"provideStoreDevtools",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Provides developer tools and instrumentation for `Store`.\n\n",usageNotes:`
\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
    }),
  ],
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:o,kind:n,fileUrlPath:t,isDeprecated:!1,members:r};export{o as canonicalReference,i as default,t as fileUrlPath,s as isDeprecated,n as kind,r as members,e as name};
