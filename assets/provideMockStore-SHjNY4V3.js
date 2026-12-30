const e="provideMockStore",n="@ngrx/store/testing!provideMockStore:function",t="Function",o="../../dist/modules/store/types/ngrx-store-testing.d.ts",i=!1,r=[{kind:"Function",canonicalReference:"@ngrx/store/testing!provideMockStore:function(1)",docComment:`/**
 * @description Creates mock store providers.
 *
 * @param config - \`MockStoreConfig<T>\` to provide the values for \`INITIAL_STATE\` and \`MOCK_SELECTORS\` tokens. By default, \`initialState\` and \`selectors\` are not defined.
 *
 * @returns Mock store providers that can be used with both \`TestBed.configureTestingModule\` and \`Injector.create\`.
 *
 * @usageNotes
 *
 * **With \`TestBed.configureTestingModule\`**
 * \`\`\`typescript
 * describe('Books Component', () => {
 *   let store: MockStore;
 *
 *   beforeEach(() => {
 *     TestBed.configureTestingModule({
 *       providers: [
 *         provideMockStore({
 *           initialState: { books: { entities: [] } },
 *           selectors: [
 *             { selector: selectAllBooks, value: ['Book 1', 'Book 2'] },
 *             { selector: selectVisibleBooks, value: ['Book 1'] },
 *           ],
 *         }),
 *       ],
 *     });
 *
 *     store = TestBed.inject(MockStore);
 *   });
 * });
 * \`\`\`
 *
 * **With \`Injector.create\`**
 * \`\`\`typescript
 * describe('Counter Component', () => {
 *   let injector: Injector;
 *   let store: MockStore;
 *
 *   beforeEach(() => {
 *     injector = Injector.create({
 *       providers: [
 *         provideMockStore({ initialState: { counter: 0 } }),
 *       ],
 *     });
 *     store = injector.get(MockStore);
 *   });
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideMockStore<T = "},{kind:"Content",text:"any"},{kind:"Content",text:">(config?: "},{kind:"Reference",text:"MockStoreConfig",canonicalReference:"@ngrx/store/testing!MockStoreConfig:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Content",text:"("},{kind:"Reference",text:"ValueProvider",canonicalReference:"@angular/core!ValueProvider:interface"},{kind:"Content",text:" | "},{kind:"Reference",text:"ExistingProvider",canonicalReference:"@angular/core!ExistingProvider:interface"},{kind:"Content",text:" | "},{kind:"Reference",text:"FactoryProvider",canonicalReference:"@angular/core!FactoryProvider:interface"},{kind:"Content",text:")[]"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store-testing.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:13},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],name:"provideMockStore",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Creates mock store providers.

`,usageNotes:`

**With \`TestBed.configureTestingModule\`**
\`\`\`typescript
describe('Books Component', () => {
  let store: MockStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          initialState: { books: { entities: [] } },
          selectors: [
            { selector: selectAllBooks, value: ['Book 1', 'Book 2'] },
            { selector: selectVisibleBooks, value: ['Book 1'] },
          ],
        }),
      ],
    });

    store = TestBed.inject(MockStore);
  });
});
\`\`\`

**With \`Injector.create\`**
\`\`\`typescript
describe('Counter Component', () => {
  let injector: Injector;
  let store: MockStore;

  beforeEach(() => {
    injector = Injector.create({
      providers: [
        provideMockStore({ initialState: { counter: 0 } }),
      ],
    });
    store = injector.get(MockStore);
  });
});
\`\`\`

`,remarks:"",deprecated:"",returns:" Mock store providers that can be used with both `TestBed.configureTestingModule` and `Injector.create`.\n\n",see:[],params:[{name:"config",description:"`MockStoreConfig<T>` to provide the values for `INITIAL_STATE` and `MOCK_SELECTORS` tokens. By default, `initialState` and `selectors` are not defined.\n\n"}]}}],s={name:e,canonicalReference:n,kind:t,fileUrlPath:o,isDeprecated:!1,members:r};export{n as canonicalReference,s as default,o as fileUrlPath,i as isDeprecated,t as kind,r as members,e as name};
