const e="provideDispatcher",n="@ngrx/signals/events!provideDispatcher:function",t="Function",s="../../dist/modules/signals/types/ngrx-signals-events.d.ts",a=!1,i=[{kind:"Function",canonicalReference:"@ngrx/signals/events!provideDispatcher:function(1)",docComment:`/**
 * @description
 *
 * Provides scoped instances of Dispatcher and Events services. Enables event dispatching within a specific component or feature scope.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Dispatcher, event } from '@ngrx/signals/events';
 *
 * const increment = event('[Counter Page] Increment');
 *
 * \\@Component({
 *   // ...
 *   providers: [provideDispatcher()],
 * })
 * class Counter {
 *   readonly #dispatcher = inject(Dispatcher);
 *
 *   increment(): void {
 *     // Dispatching an event to the local Dispatcher.
 *     this.#dispatcher.dispatch(increment());
 *
 *     // Dispatching an event to the parent Dispatcher.
 *     this.#dispatcher.dispatch(increment(), { scope: 'parent' });
 *
 *     // Dispatching an event to the global Dispatcher.
 *     this.#dispatcher.dispatch(increment(), { scope: 'global' });
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function provideDispatcher(): "},{kind:"Reference",text:"Provider",canonicalReference:"@angular/core!Provider:type"},{kind:"Content",text:"[]"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:1,endIndex:3},releaseTag:"Public",overloadIndex:1,parameters:[],name:"provideDispatcher",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Provides scoped instances of Dispatcher and Events services. Enables event dispatching within a specific component or feature scope.

`,usageNotes:`
\`\`\`ts
import { Dispatcher, event } from '@ngrx/signals/events';

const increment = event('[Counter Page] Increment');

\\@Component({
  // ...
  providers: [provideDispatcher()],
})
class Counter {
  readonly #dispatcher = inject(Dispatcher);

  increment(): void {
    // Dispatching an event to the local Dispatcher.
    this.#dispatcher.dispatch(increment());

    // Dispatching an event to the parent Dispatcher.
    this.#dispatcher.dispatch(increment(), { scope: 'parent' });

    // Dispatching an event to the global Dispatcher.
    this.#dispatcher.dispatch(increment(), { scope: 'global' });
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:i};export{n as canonicalReference,r as default,s as fileUrlPath,a as isDeprecated,t as kind,i as members,e as name};
