const e="OnRunEffects",n="@ngrx/effects!OnRunEffects:interface",t="Interface",s="../../dist/modules/effects/types/ngrx-effects.d.ts",c=!1,f=[{kind:"Interface",canonicalReference:"@ngrx/effects!OnRunEffects:interface",docComment:`/**
 * @description Interface to control the lifecycle of effects.
 *
 * By default, effects are merged and subscribed to the store. Implement the OnRunEffects interface to control the lifecycle of the resolved effects.
 *
 * @usageNotes
 *
 * ### Implement the OnRunEffects interface on an Effects class
 * \`\`\`ts
 * export class UserEffects implements OnRunEffects {
 *   constructor(private actions$: Actions) {}
 *
 *   ngrxOnRunEffects(resolvedEffects$: Observable<EffectNotification>) {
 *     return this.actions$.pipe(
 *       ofType('LOGGED_IN'),
 *       exhaustMap(() =>
 *         resolvedEffects$.pipe(
 *           takeUntil(this.actions$.pipe(ofType('LOGGED_OUT')))
 *         )
 *       )
 *     );
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare interface OnRunEffects "}],fileUrlPath:"../../dist/modules/effects/types/ngrx-effects.d.ts",releaseTag:"Public",name:"OnRunEffects",preserveMemberOrder:!1,members:[{kind:"MethodSignature",canonicalReference:"@ngrx/effects!OnRunEffects#ngrxOnRunEffects:member(1)",docComment:`/**
 * @description Method to control the lifecycle of effects.
 */
`,excerptTokens:[{kind:"Content",text:"ngrxOnRunEffects(resolvedEffects$: "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<"},{kind:"Reference",text:"EffectNotification",canonicalReference:"@ngrx/effects!EffectNotification:interface"},{kind:"Content",text:">"},{kind:"Content",text:"): "},{kind:"Reference",text:"Observable",canonicalReference:"rxjs!Observable:class"},{kind:"Content",text:"<"},{kind:"Reference",text:"EffectNotification",canonicalReference:"@ngrx/effects!EffectNotification:interface"},{kind:"Content",text:">"},{kind:"Content",text:";"}],isOptional:!1,returnTypeTokenRange:{startIndex:6,endIndex:10},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"resolvedEffects$",parameterTypeTokenRange:{startIndex:1,endIndex:5},isOptional:!1}],name:"ngrxOnRunEffects",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Method to control the lifecycle of effects.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Interface to control the lifecycle of effects.

By default, effects are merged and subscribed to the store. Implement the OnRunEffects interface to control the lifecycle of the resolved effects.

`,usageNotes:`

### Implement the OnRunEffects interface on an Effects class
\`\`\`ts
export class UserEffects implements OnRunEffects {
  constructor(private actions$: Actions) {}

  ngrxOnRunEffects(resolvedEffects$: Observable<EffectNotification>) {
    return this.actions$.pipe(
      ofType('LOGGED_IN'),
      exhaustMap(() =>
        resolvedEffects$.pipe(
          takeUntil(this.actions$.pipe(ofType('LOGGED_OUT')))
        )
      )
    );
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:f};export{n as canonicalReference,r as default,s as fileUrlPath,c as isDeprecated,t as kind,f as members,e as name};
