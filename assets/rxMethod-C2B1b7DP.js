const e="rxMethod",n="@ngrx/signals/rxjs-interop!rxMethod:function",t="Function",o="../../dist/modules/signals/types/ngrx-signals-rxjs-interop.d.ts",r=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/rxjs-interop!rxMethod:function(1)",docComment:`/**
 * @description
 *
 * Creates a reactive method for managing side effects by utilizing RxJS APIs. The method accepts an observable, a signal, a computation function, or a static value.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Component, inject, signal } from '@angular/core';
 * import { switchMap } from 'rxjs';
 * import { rxMethod } from '@ngrx/signals/rxjs-interop';
 * import { tapResponse } from '@ngrx/operators';
 *
 * \\@Component(...)
 * export class TodoList {
 *   readonly #todosService = inject(TodosService);
 *   readonly userId = signal(1);
 *   readonly todos = signal<Todo[]>([]);
 *
 *   readonly loadTodos = rxMethod<number>(
 *     switchMap((id) =>
 *       this.#todosService.getByUserId(id).pipe(
 *         tapResponse({
 *           next: (todos) => this.todos.set(todos),
 *           error: console.error,
 *         })
 *       )
 *     )
 *   );
 *
 *   constructor() {
 *     // 👇 Load todos on \`userId\` changes.
 *     this.loadTodos(this.userId);
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function rxMethod<Input>(generator: "},{kind:"Content",text:"(source$: "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<Input>) => "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<unknown>"},{kind:"Content",text:", config?: "},{kind:"Content",text:`{
    injector?: `},{kind:"Reference",text:"Injector",canonicalReference:"@angular/core!Injector:class"},{kind:"Content",text:`;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"RxMethod",canonicalReference:"@ngrx/signals/rxjs-interop!RxMethod:type"},{kind:"Content",text:"<Input>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-rxjs-interop.d.ts",returnTypeTokenRange:{startIndex:11,endIndex:13},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"generator",parameterTypeTokenRange:{startIndex:1,endIndex:6},isOptional:!1},{parameterName:"config",parameterTypeTokenRange:{startIndex:7,endIndex:10},isOptional:!0}],typeParameters:[{typeParameterName:"Input",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"rxMethod",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates a reactive method for managing side effects by utilizing RxJS APIs. The method accepts an observable, a signal, a computation function, or a static value.

`,usageNotes:`
\`\`\`ts
import { Component, inject, signal } from '@angular/core';
import { switchMap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';

\\@Component(...)
export class TodoList {
  readonly #todosService = inject(TodosService);
  readonly userId = signal(1);
  readonly todos = signal<Todo[]>([]);

  readonly loadTodos = rxMethod<number>(
    switchMap((id) =>
      this.#todosService.getByUserId(id).pipe(
        tapResponse({
          next: (todos) => this.todos.set(todos),
          error: console.error,
        })
      )
    )
  );

  constructor() {
    // 👇 Load todos on \`userId\` changes.
    this.loadTodos(this.userId);
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],a={name:e,canonicalReference:n,kind:t,fileUrlPath:o,isDeprecated:!1,members:s};export{n as canonicalReference,a as default,o as fileUrlPath,r as isDeprecated,t as kind,s as members,e as name};
