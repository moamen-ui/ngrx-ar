const e="createEntityAdapter",t="@ngrx/entity!createEntityAdapter:function",n="Function",a="../../dist/modules/entity/types/ngrx-entity.d.ts",i=!1,r=[{kind:"Function",canonicalReference:"@ngrx/entity!createEntityAdapter:function(1)",docComment:`/**
 * Creates an entity adapter with methods for managing collections of entities in state.
 *
 * @description The entity adapter provides a set of predefined reducers and selectors for managing normalized entity collections. It includes methods for adding, updating, removing, and selecting entities from state.
 *
 * @template T - The entity type to be managed by the adapter
 *
 * @param options - Configuration options for the adapter
 *
 * @param  - options.selectId - A function that selects the unique identifier from an entity. Defaults to \`(entity) => entity.id\` if not provided.
 *
 * @param  - options.sortComparer - A comparer function for sorting entities in state. Set to \`false\` (default) to maintain insertion order, or provide a comparer function to keep entities sorted.
 *
 * @returns An entity adapter containing methods for managing and selecting entity collections in state.
 *
 * @example
 * \`\`\`typescript
 * // Entity with default 'id' property
 * interface User {
 *   id: number;
 *   name: string;
 * }
 * const userAdapter = createEntityAdapter<User>();
 *
 * // Entity with custom id field
 * interface Book {
 *   isbn: string;
 *   title: string;
 * }
 * const bookAdapter = createEntityAdapter<Book>({
 *   selectId: (book) => book.isbn,
 * });
 *
 * // Entity with sorting
 * const sortedBookAdapter = createEntityAdapter<Book>({
 *   sortComparer: (a, b) => a.title.localeCompare(b.title),
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function createEntityAdapter<T extends "},{kind:"Content",text:`{
    id: string | number;
}`},{kind:"Content",text:">(options?: "},{kind:"Content",text:`{
    sortComparer?: false | `},{kind:"Reference",text:"Comparer",canonicalReference:"@ngrx/entity!Comparer:type"},{kind:"Content",text:`<T>;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAdapter",canonicalReference:"@ngrx/entity!EntityAdapter:interface"},{kind:"Content",text:`<T, T extends {
    id: infer U;
} ? U : never>`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/entity/types/ngrx-entity.d.ts",returnTypeTokenRange:{startIndex:7,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"options",parameterTypeTokenRange:{startIndex:3,endIndex:6},isOptional:!0}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createEntityAdapter",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Creates an entity adapter with methods for managing collections of entities in state.

 The entity adapter provides a set of predefined reducers and selectors for managing normalized entity collections. It includes methods for adding, updating, removing, and selecting entities from state.

@template T - The entity type to be managed by the adapter

`,usageNotes:"",remarks:"",deprecated:"",returns:` An entity adapter containing methods for managing and selecting entity collections in state.

`,see:[],params:[{name:"options",description:`Configuration options for the adapter

`},{name:"",description:"  - options.selectId - A function that selects the unique identifier from an entity. Defaults to `(entity) => entity.id` if not provided.\n\n"},{name:"",description:"  - options.sortComparer - A comparer function for sorting entities in state. Set to `false` (default) to maintain insertion order, or provide a comparer function to keep entities sorted.\n\n"}]}},{kind:"Function",canonicalReference:"@ngrx/entity!createEntityAdapter:function(2)",docComment:"",excerptTokens:[{kind:"Content",text:"declare function createEntityAdapter<T>(options: "},{kind:"Content",text:`{
    selectId: `},{kind:"Reference",text:"IdSelectorStr",canonicalReference:"@ngrx/entity!~IdSelectorStr:type"},{kind:"Content",text:`<T>;
    sortComparer?: false | `},{kind:"Reference",text:"Comparer",canonicalReference:"@ngrx/entity!Comparer:type"},{kind:"Content",text:`<T>;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAdapter",canonicalReference:"@ngrx/entity!EntityAdapter:interface"},{kind:"Content",text:"<T, string>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/entity/types/ngrx-entity.d.ts",returnTypeTokenRange:{startIndex:7,endIndex:9},releaseTag:"Public",overloadIndex:2,parameters:[{parameterName:"options",parameterTypeTokenRange:{startIndex:1,endIndex:6},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createEntityAdapter",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Function",canonicalReference:"@ngrx/entity!createEntityAdapter:function(3)",docComment:"",excerptTokens:[{kind:"Content",text:"declare function createEntityAdapter<T>(options: "},{kind:"Content",text:`{
    selectId: `},{kind:"Reference",text:"IdSelectorNum",canonicalReference:"@ngrx/entity!~IdSelectorNum:type"},{kind:"Content",text:`<T>;
    sortComparer?: false | `},{kind:"Reference",text:"Comparer",canonicalReference:"@ngrx/entity!Comparer:type"},{kind:"Content",text:`<T>;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAdapter",canonicalReference:"@ngrx/entity!EntityAdapter:interface"},{kind:"Content",text:"<T, number>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/entity/types/ngrx-entity.d.ts",returnTypeTokenRange:{startIndex:7,endIndex:9},releaseTag:"Public",overloadIndex:3,parameters:[{parameterName:"options",parameterTypeTokenRange:{startIndex:1,endIndex:6},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createEntityAdapter",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Function",canonicalReference:"@ngrx/entity!createEntityAdapter:function(4)",docComment:"",excerptTokens:[{kind:"Content",text:"declare function createEntityAdapter<T>(options: "},{kind:"Content",text:`{
    selectId: `},{kind:"Reference",text:"IdSelector",canonicalReference:"@ngrx/entity!IdSelector:type"},{kind:"Content",text:`<T>;
    sortComparer?: false | `},{kind:"Reference",text:"Comparer",canonicalReference:"@ngrx/entity!Comparer:type"},{kind:"Content",text:`<T>;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"EntityAdapter",canonicalReference:"@ngrx/entity!EntityAdapter:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/entity/types/ngrx-entity.d.ts",returnTypeTokenRange:{startIndex:7,endIndex:9},releaseTag:"Public",overloadIndex:4,parameters:[{parameterName:"options",parameterTypeTokenRange:{startIndex:1,endIndex:6},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createEntityAdapter",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Function",canonicalReference:"@ngrx/entity!createEntityAdapter:function(5)",docComment:"",excerptTokens:[{kind:"Content",text:"declare function createEntityAdapter<T>(): "},{kind:"Reference",text:"EntityAdapter",canonicalReference:"@ngrx/entity!EntityAdapter:interface"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/entity/types/ngrx-entity.d.ts",returnTypeTokenRange:{startIndex:1,endIndex:3},releaseTag:"Public",overloadIndex:5,parameters:[],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createEntityAdapter",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:r};export{t as canonicalReference,o as default,a as fileUrlPath,i as isDeprecated,n as kind,r as members,e as name};
