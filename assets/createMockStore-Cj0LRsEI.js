const e="createMockStore",t="@ngrx/store/testing!createMockStore:function",n="Function",o="../../dist/modules/store/types/ngrx-store-testing.d.ts",r=!1,s=[{kind:"Function",canonicalReference:"@ngrx/store/testing!createMockStore:function(1)",docComment:`/**
 * @description Creates mock store with all necessary dependencies outside of the \`TestBed\`.
 *
 * @param config - \`MockStoreConfig<T>\` to provide the values for \`INITIAL_STATE\` and \`MOCK_SELECTORS\` tokens. By default, \`initialState\` and \`selectors\` are not defined.
 *
 * @returns \`MockStore<T>\`
 *
 * @usageNotes
 * \`\`\`typescript
 * describe('Books Effects', () => {
 *   let store: MockStore;
 *
 *   beforeEach(() => {
 *     store = createMockStore({
 *       initialState: { books: { entities: ['Book 1', 'Book 2', 'Book 3'] } },
 *       selectors: [
 *         { selector: selectAllBooks, value: ['Book 1', 'Book 2'] },
 *         { selector: selectVisibleBooks, value: ['Book 1'] },
 *       ],
 *     });
 *   });
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function createMockStore<T>(config?: "},{kind:"Reference",text:"MockStoreConfig",canonicalReference:"@ngrx/store/testing!MockStoreConfig:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:"): "},{kind:"Reference",text:"MockStore",canonicalReference:"@ngrx/store/testing!MockStore:class"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store-testing.d.ts",returnTypeTokenRange:{startIndex:4,endIndex:6},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:1,endIndex:3},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createMockStore",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:" Creates mock store with all necessary dependencies outside of the `TestBed`.\n\n",usageNotes:`
\`\`\`typescript
describe('Books Effects', () => {
  let store: MockStore;

  beforeEach(() => {
    store = createMockStore({
      initialState: { books: { entities: ['Book 1', 'Book 2', 'Book 3'] } },
      selectors: [
        { selector: selectAllBooks, value: ['Book 1', 'Book 2'] },
        { selector: selectVisibleBooks, value: ['Book 1'] },
      ],
    });
  });
});
\`\`\`

`,remarks:"",deprecated:"",returns:" `MockStore<T>`\n\n",see:[],params:[{name:"config",description:"`MockStoreConfig<T>` to provide the values for `INITIAL_STATE` and `MOCK_SELECTORS` tokens. By default, `initialState` and `selectors` are not defined.\n\n"}]}}],a={name:e,canonicalReference:t,kind:n,fileUrlPath:o,isDeprecated:!1,members:s};export{t as canonicalReference,a as default,o as fileUrlPath,r as isDeprecated,n as kind,s as members,e as name};
