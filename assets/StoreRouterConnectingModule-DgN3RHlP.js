const e="StoreRouterConnectingModule",t="@ngrx/router-store!StoreRouterConnectingModule:class",n="Class",o="../../dist/modules/router-store/types/ngrx-router-store.d.ts",a=!1,r=[{kind:"Class",canonicalReference:"@ngrx/router-store!StoreRouterConnectingModule:class",docComment:`/**
 * Connects RouterModule with StoreModule.
 *
 * During the navigation, before any guards or resolvers run, the router will dispatch a ROUTER_NAVIGATION action, which has the following signature:
 * \`\`\`
 * export type RouterNavigationPayload = {
 *   routerState: SerializedRouterStateSnapshot,
 *   event: RoutesRecognized
 * }
 * \`\`\`
 *
 * Either a reducer or an effect can be invoked in response to this action. If the invoked reducer throws, the navigation will be canceled.
 *
 * If navigation gets canceled because of a guard, a ROUTER_CANCEL action will be dispatched. If navigation results in an error, a ROUTER_ERROR action will be dispatched.
 *
 * Both ROUTER_CANCEL and ROUTER_ERROR contain the store state before the navigation which can be used to restore the consistency of the store.
 *
 * Usage:
 * \`\`\`typescript
 * @NgModule({
 *   declarations: [AppCmp, SimpleCmp],
 *   imports: [
 *     BrowserModule,
 *     StoreModule.forRoot(mapOfReducers),
 *     RouterModule.forRoot([
 *       { path: '', component: SimpleCmp },
 *       { path: 'next', component: SimpleCmp }
 *     ]),
 *     StoreRouterConnectingModule.forRoot()
 *   ],
 *   bootstrap: [AppCmp]
 * })
 * export class AppModule {
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare class StoreRouterConnectingModule "}],fileUrlPath:"../../dist/modules/router-store/types/ngrx-router-store.d.ts",releaseTag:"Public",isAbstract:!1,name:"StoreRouterConnectingModule",preserveMemberOrder:!1,members:[{kind:"Method",canonicalReference:"@ngrx/router-store!StoreRouterConnectingModule.forRoot:member(1)",docComment:"",excerptTokens:[{kind:"Content",text:"static forRoot<T extends "},{kind:"Reference",text:"BaseRouterStoreState",canonicalReference:"@ngrx/router-store!BaseRouterStoreState:interface"},{kind:"Content",text:" = "},{kind:"Reference",text:"SerializedRouterStateSnapshot",canonicalReference:"@ngrx/router-store!SerializedRouterStateSnapshot:interface"},{kind:"Content",text:">(config?: "},{kind:"Reference",text:"StoreRouterConfig",canonicalReference:"@ngrx/router-store!StoreRouterConfig:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Reference",text:"ModuleWithProviders",canonicalReference:"@angular/core!ModuleWithProviders:interface"},{kind:"Content",text:"<"},{kind:"Reference",text:"StoreRouterConnectingModule",canonicalReference:"@ngrx/router-store!StoreRouterConnectingModule:class"},{kind:"Content",text:">"},{kind:"Content",text:";"}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:3,endIndex:4}}],isStatic:!0,returnTypeTokenRange:{startIndex:8,endIndex:12},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:5,endIndex:7},isOptional:!0}],isOptional:!1,isAbstract:!1,name:"forRoot",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Connects RouterModule with StoreModule.

During the navigation, before any guards or resolvers run, the router will dispatch a ROUTER_NAVIGATION action, which has the following signature:
\`\`\`
export type RouterNavigationPayload = {
  routerState: SerializedRouterStateSnapshot,
  event: RoutesRecognized
}
\`\`\`

Either a reducer or an effect can be invoked in response to this action. If the invoked reducer throws, the navigation will be canceled.

If navigation gets canceled because of a guard, a ROUTER_CANCEL action will be dispatched. If navigation results in an error, a ROUTER_ERROR action will be dispatched.

Both ROUTER_CANCEL and ROUTER_ERROR contain the store state before the navigation which can be used to restore the consistency of the store.

Usage:
\`\`\`typescript
@NgModule({
  declarations: [AppCmp, SimpleCmp],
  imports: [
    BrowserModule,
    StoreModule.forRoot(mapOfReducers),
    RouterModule.forRoot([
      { path: '', component: SimpleCmp },
      { path: 'next', component: SimpleCmp }
    ]),
    StoreRouterConnectingModule.forRoot()
  ],
  bootstrap: [AppCmp]
})
export class AppModule {
}
\`\`\`

`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:o,isDeprecated:!1,members:r};export{t as canonicalReference,s as default,o as fileUrlPath,a as isDeprecated,n as kind,r as members,e as name};
