const e="Events",n="@ngrx/signals/events!Events:class",s="Class",t="../../dist/modules/signals/types/ngrx-signals-events.d.ts",r=!1,a=[{kind:"Class",canonicalReference:"@ngrx/signals/events!Events:class",docComment:`/**
 * @description
 *
 * Globally provided service for listening to dispatched events.
 *
 * @usageNotes
 * \`\`\`ts
 * import { event, Events } from '@ngrx/signals/events';
 *
 * const increment = event('[Counter Page] Increment');
 *
 * \\@Component(...)
 * class Counter {
 *   readonly #events = inject(Events);
 *
 *   constructor() {
 *     this.#events
 *       .on(increment)
 *       .pipe(takeUntilDestroyed())
 *       .subscribe(() => /* handle increment event *\\/);
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare class Events extends "},{kind:"Reference",text:"BaseEvents",canonicalReference:"@ngrx/signals/events!~BaseEvents:class"},{kind:"Content",text:" "}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",releaseTag:"Public",isAbstract:!1,name:"Events",preserveMemberOrder:!1,members:[{kind:"Constructor",canonicalReference:"@ngrx/signals/events!Events:constructor(1)",docComment:`/**
 * Constructs a new instance of the \`Events\` class
 */
`,excerptTokens:[{kind:"Content",text:"constructor();"}],releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"Constructs a new instance of the `Events` class\n",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRange:{startIndex:1,endIndex:2},implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Globally provided service for listening to dispatched events.

`,usageNotes:`
\`\`\`ts
import { event, Events } from '@ngrx/signals/events';

const increment = event('[Counter Page] Increment');

\\@Component(...)
class Counter {
  readonly #events = inject(Events);

  constructor() {
    this.#events
      .on(increment)
      .pipe(takeUntilDestroyed())
      .subscribe(() => /* handle increment event *\\/);
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:s,fileUrlPath:t,isDeprecated:!1,members:a};export{n as canonicalReference,i as default,t as fileUrlPath,r as isDeprecated,s as kind,a as members,e as name};
