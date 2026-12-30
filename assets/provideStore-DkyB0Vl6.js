const e="provideStore",n="@ngrx/store!provideStore:function",t="Function",r="../../dist/modules/store/types/ngrx-store.d.ts",a=!1,o=[{kind:"Function",canonicalReference:"@ngrx/store!provideStore:function(1)",docComment:`/**
 * Provides the global Store providers and initializes the Store. These providers cannot be used at the component level.
 *
 * @usageNotes
 *
 * ### Providing the Global Store
 * \`\`\`ts
 * bootstrapApplication(AppComponent, {
 *   providers: [provideStore()],
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideStore<T, V extends "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:" = "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:">(reducers?: "},{kind:"Reference",text:"ActionReducerMap",canonicalReference:"@ngrx/store!ActionReducerMap:type"},{kind:"Content",text:"<T, V> | "},{kind:"Reference",text:"InjectionToken",canonicalReference:"@angular/core!InjectionToken:class"},{kind:"Content",text:"<"},{kind:"Reference",text:"ActionReducerMap",canonicalReference:"@ngrx/store!ActionReducerMap:type"},{kind:"Content",text:"<T, V>>"},{kind:"Content",text:", config?: "},{kind:"Reference",text:"RootStoreConfig",canonicalReference:"@ngrx/store!RootStoreConfig:interface"},{kind:"Content",text:"<T, V>"},{kind:"Content",text:"): "},{kind:"Reference",text:"EnvironmentProviders",canonicalReference:"@angular/core!EnvironmentProviders:type"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:15,endIndex:16},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"reducers",parameterTypeTokenRange:{startIndex:5,endIndex:11},isOptional:!0},{parameterName:"config",parameterTypeTokenRange:{startIndex:12,endIndex:14},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"V",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:3,endIndex:4}}],name:"provideStore",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Provides the global Store providers and initializes the Store. These providers cannot be used at the component level.

`,usageNotes:`

### Providing the Global Store
\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [provideStore()],
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:t,fileUrlPath:r,isDeprecated:!1,members:o};export{n as canonicalReference,i as default,r as fileUrlPath,a as isDeprecated,t as kind,o as members,e as name};
