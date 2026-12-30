const e="provideComponentStore",n="@ngrx/component-store!provideComponentStore:function",t="Function",o="../../dist/modules/component-store/types/ngrx-component-store.d.ts",s=!1,r=[{kind:"Function",canonicalReference:"@ngrx/component-store!provideComponentStore:function(1)",docComment:`/**
 * @description
 *
 * Function that returns the ComponentStore class registered as a provider, and uses a factory provider to instantiate the ComponentStore and run the lifecycle hooks defined on the ComponentStore.
 *
 * @param componentStoreClass - The ComponentStore with lifecycle hooks
 *
 * @returns Provider[]
 *
 * @usageNotes
 * \`\`\`ts
 * @Injectable()
 * export class MyStore
 *    extends ComponentStore<{ init: boolean }>
 *    implements OnStoreInit, OnStateInit
 *   {
 *
 *   constructor() {
 *     super({ init: true });
 *   }
 *
 *   ngrxOnStoreInit() {
 *     // runs once after store has been instantiated
 *   }
 *
 *   ngrxOnStateInit() {
 *     // runs once after store state has been initialized
 *   }
 * }
 *
 * @Component({
 *   providers: [
 *     provideComponentStore(MyStore)
 *   ]
 * })
 * export class MyComponent {
 *   constructor(private myStore: MyStore) {}
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideComponentStore<T extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(componentStoreClass: "},{kind:"Reference",text:"Type",canonicalReference:"@angular/core!Type:interface"},{kind:"Content",text:"<"},{kind:"Reference",text:"ComponentStore",canonicalReference:"@ngrx/component-store!ComponentStore:class"},{kind:"Content",text:"<T>>"},{kind:"Content",text:"): "},{kind:"Reference",text:"Provider",canonicalReference:"@angular/core!Provider:type"},{kind:"Content",text:"[]"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/component-store/types/ngrx-component-store.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:10},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"componentStoreClass",parameterTypeTokenRange:{startIndex:3,endIndex:7},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"provideComponentStore",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Function that returns the ComponentStore class registered as a provider, and uses a factory provider to instantiate the ComponentStore and run the lifecycle hooks defined on the ComponentStore.

`,usageNotes:`
\`\`\`ts
@Injectable()
export class MyStore
   extends ComponentStore<{ init: boolean }>
   implements OnStoreInit, OnStateInit
  {

  constructor() {
    super({ init: true });
  }

  ngrxOnStoreInit() {
    // runs once after store has been instantiated
  }

  ngrxOnStateInit() {
    // runs once after store state has been initialized
  }
}

@Component({
  providers: [
    provideComponentStore(MyStore)
  ]
})
export class MyComponent {
  constructor(private myStore: MyStore) {}
}
\`\`\`

`,remarks:"",deprecated:"",returns:` Provider[]

`,see:[],params:[{name:"componentStoreClass",description:`The ComponentStore with lifecycle hooks

`}]}}],a={name:e,canonicalReference:n,kind:t,fileUrlPath:o,isDeprecated:!1,members:r};export{n as canonicalReference,a as default,o as fileUrlPath,s as isDeprecated,t as kind,r as members,e as name};
