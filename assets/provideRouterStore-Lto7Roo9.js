const e="provideRouterStore",t="@ngrx/router-store!provideRouterStore:function",n="Function",r="../../dist/modules/router-store/types/ngrx-router-store.d.ts",a=!1,o=[{kind:"Function",canonicalReference:"@ngrx/router-store!provideRouterStore:function(1)",docComment:`/**
 * Connects the Angular Router to the Store.
 *
 * @usageNotes
 * \`\`\`ts
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideStore({ router: routerReducer }),
 *     provideRouterStore(),
 *   ],
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideRouterStore<T extends "},{kind:"Reference",text:"BaseRouterStoreState",canonicalReference:"@ngrx/router-store!BaseRouterStoreState:interface"},{kind:"Content",text:" = "},{kind:"Reference",text:"SerializedRouterStateSnapshot",canonicalReference:"@ngrx/router-store!SerializedRouterStateSnapshot:interface"},{kind:"Content",text:">(config?: "},{kind:"Reference",text:"StoreRouterConfig",canonicalReference:"@ngrx/router-store!StoreRouterConfig:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Reference",text:"EnvironmentProviders",canonicalReference:"@angular/core!EnvironmentProviders:type"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/router-store/types/ngrx-router-store.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:5,endIndex:7},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:3,endIndex:4}}],name:"provideRouterStore",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Connects the Angular Router to the Store.

`,usageNotes:`
\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [
    provideStore({ router: routerReducer }),
    provideRouterStore(),
  ],
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:r,isDeprecated:!1,members:o};export{t as canonicalReference,s as default,r as fileUrlPath,a as isDeprecated,n as kind,o as members,e as name};
