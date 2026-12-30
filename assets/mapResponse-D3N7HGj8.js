const e="mapResponse",n="@ngrx/operators!mapResponse:function",s="Function",t="../../dist/modules/operators/types/ngrx-operators.d.ts",a=!1,r=[{kind:"Function",canonicalReference:"@ngrx/operators!mapResponse:function(1)",docComment:`/**
 * \`mapResponse\` is a map operator with included error handling. It is similar to \`tapResponse\`, but allows to map the response as well.
 *
 * The main use case is for NgRx Effects which requires an action to be dispatched.
 *
 * @usageNotes
 * \`\`\`ts
 * export const loadAllUsers = createEffect((
 *   actions$ = inject(Actions),
 *   usersService = inject(UsersService)
 * ) => {
 *   return actions$.pipe(
 *     ofType(UsersPageActions.opened),
 *     exhaustMap(() => {
 *       return usersService.getAll().pipe(
 *         mapResponse({
 *           next: (users) => UsersApiActions.usersLoadedSuccess({ users }),
 *           error: (error) => UsersApiActions.usersLoadedFailure({ error }),
 *         })
 *       );
 *     })
 *   );
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function mapResponse<T, E, R1, R2>(observer: "},{kind:"Reference",text:"MapResponseObserver",canonicalReference:"@ngrx/operators!~MapResponseObserver:type"},{kind:"Content",text:"<T, E, R1, R2>"},{kind:"Content",text:"): "},{kind:"Content",text:"(source$: "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<T>) => "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<R1 | R2>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/operators/types/ngrx-operators.d.ts",returnTypeTokenRange:{startIndex:4,endIndex:9},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"observer",parameterTypeTokenRange:{startIndex:1,endIndex:3},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"E",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"R1",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"R2",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"mapResponse",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"`mapResponse` is a map operator with included error handling. It is similar to `tapResponse`, but allows to map the response as well.\n\nThe main use case is for NgRx Effects which requires an action to be dispatched.\n\n",usageNotes:`
\`\`\`ts
export const loadAllUsers = createEffect((
  actions$ = inject(Actions),
  usersService = inject(UsersService)
) => {
  return actions$.pipe(
    ofType(UsersPageActions.opened),
    exhaustMap(() => {
      return usersService.getAll().pipe(
        mapResponse({
          next: (users) => UsersApiActions.usersLoadedSuccess({ users }),
          error: (error) => UsersApiActions.usersLoadedFailure({ error }),
        })
      );
    })
  );
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:n,kind:s,fileUrlPath:t,isDeprecated:!1,members:r};export{n as canonicalReference,o as default,t as fileUrlPath,a as isDeprecated,s as kind,r as members,e as name};
