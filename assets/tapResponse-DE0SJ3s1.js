const e="tapResponse",n="@ngrx/operators!tapResponse:function",t="Function",s="../../dist/modules/operators/types/ngrx-operators.d.ts",a=!1,r=[{kind:"Function",canonicalReference:"@ngrx/operators!tapResponse:function(1)",docComment:`/**
 * Handles the response in ComponentStore effects in a safe way, without additional boilerplate. It enforces that the error case is handled and that the effect would still be running should an error occur.
 *
 * Takes optional callbacks for \`complete\` and \`finalize\`.
 *
 * @usageNotes
 * \`\`\`ts
 * readonly loadUsers = rxMethod<void>(
 *   pipe(
 *     tap(() => this.isLoading.set(true)),
 *     exhaustMap(() =>
 *       this.usersService.getAll().pipe(
 *         tapResponse({
 *           next: (users) => this.users.set(users),
 *           error: (error: HttpErrorResponse) => this.logError(error.message),
 *           finalize: () => this.isLoading.set(false),
 *         })
 *       )
 *     )
 *   )
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function tapResponse<T, E = "},{kind:"Content",text:"unknown"},{kind:"Content",text:">(observer: "},{kind:"Reference",text:"TapResponseObserver",canonicalReference:"@ngrx/operators!~TapResponseObserver:type"},{kind:"Content",text:"<T, E>"},{kind:"Content",text:"): "},{kind:"Content",text:"(source$: "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<T>) => "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<T>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/operators/types/ngrx-operators.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:11},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"observer",parameterTypeTokenRange:{startIndex:3,endIndex:5},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"E",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:1,endIndex:2}}],name:"tapResponse",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Handles the response in ComponentStore effects in a safe way, without additional boilerplate. It enforces that the error case is handled and that the effect would still be running should an error occur.\n\nTakes optional callbacks for `complete` and `finalize`.\n\n",usageNotes:`
\`\`\`ts
readonly loadUsers = rxMethod<void>(
  pipe(
    tap(() => this.isLoading.set(true)),
    exhaustMap(() =>
      this.usersService.getAll().pipe(
        tapResponse({
          next: (users) => this.users.set(users),
          error: (error: HttpErrorResponse) => this.logError(error.message),
          finalize: () => this.isLoading.set(false),
        })
      )
    )
  )
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:r};export{n as canonicalReference,o as default,s as fileUrlPath,a as isDeprecated,t as kind,r as members,e as name};
