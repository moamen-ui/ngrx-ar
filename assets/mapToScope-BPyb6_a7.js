const e="mapToScope",n="@ngrx/signals/events!mapToScope:function",s="Function",t="../../dist/modules/signals/types/ngrx-signals-events.d.ts",a=!1,r=[{kind:"Function",canonicalReference:"@ngrx/signals/events!mapToScope:function(1)",docComment:`/**
 * @description
 *
 * RxJS operator that maps all emitted events in the stream to be dispatched in the specified scope.
 *
 * @usageNotes
 * \`\`\`ts
 * import { signalStore, type } from '@ngrx/signals';
 * import { event, Events, withEffects } from '@ngrx/signals/events';
 * import { mapResponse } from '@ngrx/operators';
 *
 * const opened = event('[Users Page] Opened');
 * const loadedSuccess = event('[Users API] Loaded Success', type<User[]>());
 * const loadedFailure = event('[Users API] Loaded Failure', type<string>());
 *
 * const UsersStore = signalStore(
 *   withEffects((
 *     _,
 *     events = inject(Events),
 *     usersService = inject(UsersService)
 *   ) => ({
 *     loadUsers$: events.on(opened).pipe(
 *       exhaustMap(() =>
 *         usersService.getAll().pipe(
 *           mapResponse({
 *             next: (users) => loadedSuccess(users),
 *             error: (error: { message: string }) =>
 *               loadedFailure(error.message),
 *           }),
 *           mapToScope('parent'),
 *         ),
 *       ),
 *     ),
 *   })),
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function mapToScope<T extends "},{kind:"Reference",text:"EventInstance",canonicalReference:"@ngrx/signals/events!EventInstance:type"},{kind:"Content",text:"<string, unknown>"},{kind:"Content",text:">(scope: "},{kind:"Reference",text:"EventScope",canonicalReference:"@ngrx/signals/events!EventScope:type"},{kind:"Content",text:"): "},{kind:"Reference",text:"OperatorFunction",canonicalReference:"rxjs!OperatorFunction:interface"},{kind:"Content",text:"<T, [T, "},{kind:"Reference",text:"EventScopeConfig",canonicalReference:"@ngrx/signals/events!EventScopeConfig:type"},{kind:"Content",text:"]>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:6,endIndex:10},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"scope",parameterTypeTokenRange:{startIndex:4,endIndex:5},isOptional:!1}],typeParameters:[{typeParameterName:"T",constraintTokenRange:{startIndex:1,endIndex:3},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"mapToScope",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

RxJS operator that maps all emitted events in the stream to be dispatched in the specified scope.

`,usageNotes:`
\`\`\`ts
import { signalStore, type } from '@ngrx/signals';
import { event, Events, withEffects } from '@ngrx/signals/events';
import { mapResponse } from '@ngrx/operators';

const opened = event('[Users Page] Opened');
const loadedSuccess = event('[Users API] Loaded Success', type<User[]>());
const loadedFailure = event('[Users API] Loaded Failure', type<string>());

const UsersStore = signalStore(
  withEffects((
    _,
    events = inject(Events),
    usersService = inject(UsersService)
  ) => ({
    loadUsers$: events.on(opened).pipe(
      exhaustMap(() =>
        usersService.getAll().pipe(
          mapResponse({
            next: (users) => loadedSuccess(users),
            error: (error: { message: string }) =>
              loadedFailure(error.message),
          }),
          mapToScope('parent'),
        ),
      ),
    ),
  })),
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:n,kind:s,fileUrlPath:t,isDeprecated:!1,members:r};export{n as canonicalReference,o as default,t as fileUrlPath,a as isDeprecated,s as kind,r as members,e as name};
