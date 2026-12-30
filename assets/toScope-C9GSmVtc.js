const e="toScope",n="@ngrx/signals/events!toScope:function",s="Function",t="../../dist/modules/signals/types/ngrx-signals-events.d.ts",r=!1,o=[{kind:"Function",canonicalReference:"@ngrx/signals/events!toScope:function(1)",docComment:`/**
 * @description
 *
 * Marks a single event to be dispatched in the specified scope. Used in a tuple alongside an event to indicate its dispatch scope.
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
 *             error: (error: { message: string }) => [
 *               loadedFailure(error.message),
 *               toScope('global'),
 *             ],
 *           }),
 *         ),
 *       ),
 *     ),
 *   })),
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function toScope(scope: "},{kind:"Reference",text:"EventScope",canonicalReference:"@ngrx/signals/events!EventScope:type"},{kind:"Content",text:"): "},{kind:"Reference",text:"EventScopeConfig",canonicalReference:"@ngrx/signals/events!EventScopeConfig:type"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:3,endIndex:4},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"scope",parameterTypeTokenRange:{startIndex:1,endIndex:2},isOptional:!1}],name:"toScope",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Marks a single event to be dispatched in the specified scope. Used in a tuple alongside an event to indicate its dispatch scope.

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
            error: (error: { message: string }) => [
              loadedFailure(error.message),
              toScope('global'),
            ],
          }),
        ),
      ),
    ),
  })),
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],a={name:e,canonicalReference:n,kind:s,fileUrlPath:t,isDeprecated:!1,members:o};export{n as canonicalReference,a as default,t as fileUrlPath,r as isDeprecated,s as kind,o as members,e as name};
