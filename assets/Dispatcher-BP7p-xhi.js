const e="Dispatcher",n="@ngrx/signals/events!Dispatcher:class",s="Class",t="../../dist/modules/signals/types/ngrx-signals-events.d.ts",r=!1,a=[{kind:"Class",canonicalReference:"@ngrx/signals/events!Dispatcher:class",docComment:`/**
 * @description
 *
 * Globally provided service for dispatching events.
 *
 * @usageNotes
 * \`\`\`ts
 * import { Dispatcher, event } from '@ngrx/signals/events';
 *
 * const increment = event('[Counter Page] Increment');
 *
 * \\@Component(...)
 * class Counter {
 *   readonly #dispatcher = inject(Dispatcher);
 *
 *   increment(): void {
 *     this.#dispatcher.dispatch(increment());
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare class Dispatcher "}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",releaseTag:"Public",isAbstract:!1,name:"Dispatcher",preserveMemberOrder:!1,members:[{kind:"Method",canonicalReference:"@ngrx/signals/events!Dispatcher#dispatch:member(1)",docComment:"",excerptTokens:[{kind:"Content",text:"dispatch(event: "},{kind:"Reference",text:"EventInstance",canonicalReference:"@ngrx/signals/events!EventInstance:type"},{kind:"Content",text:"<string, unknown>"},{kind:"Content",text:", config?: "},{kind:"Reference",text:"EventScopeConfig",canonicalReference:"@ngrx/signals/events!EventScopeConfig:type"},{kind:"Content",text:"): "},{kind:"Content",text:"void"},{kind:"Content",text:";"}],isStatic:!1,returnTypeTokenRange:{startIndex:6,endIndex:7},releaseTag:"Public",isProtected:!1,overloadIndex:1,parameters:[{parameterName:"event",parameterTypeTokenRange:{startIndex:1,endIndex:3},isOptional:!1},{parameterName:"config",parameterTypeTokenRange:{startIndex:4,endIndex:5},isOptional:!0}],isOptional:!1,isAbstract:!1,name:"dispatch",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/signals/events!Dispatcher#events:member",docComment:"",excerptTokens:[{kind:"Content",text:"protected readonly events: "},{kind:"Reference",text:"Events",canonicalReference:"@ngrx/signals/events!Events:class"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"events",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/signals/events!Dispatcher#parentDispatcher:member",docComment:"",excerptTokens:[{kind:"Content",text:"protected readonly parentDispatcher: "},{kind:"Reference",text:"Dispatcher",canonicalReference:"@ngrx/signals/events!Dispatcher:class"},{kind:"Content",text:" | null"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"parentDispatcher",propertyTypeTokenRange:{startIndex:1,endIndex:3},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}},{kind:"Property",canonicalReference:"@ngrx/signals/events!Dispatcher#reducerEvents:member",docComment:"",excerptTokens:[{kind:"Content",text:"protected readonly reducerEvents: "},{kind:"Reference",text:"ReducerEvents",canonicalReference:"@ngrx/signals/events!ReducerEvents:class"},{kind:"Content",text:";"}],isReadonly:!0,isOptional:!1,releaseTag:"Public",name:"reducerEvents",propertyTypeTokenRange:{startIndex:1,endIndex:2},isStatic:!1,isProtected:!0,isAbstract:!1,docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:"",usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],implementsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Globally provided service for dispatching events.

`,usageNotes:`
\`\`\`ts
import { Dispatcher, event } from '@ngrx/signals/events';

const increment = event('[Counter Page] Increment');

\\@Component(...)
class Counter {
  readonly #dispatcher = inject(Dispatcher);

  increment(): void {
    this.#dispatcher.dispatch(increment());
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:n,kind:s,fileUrlPath:t,isDeprecated:!1,members:a};export{n as canonicalReference,i as default,t as fileUrlPath,r as isDeprecated,s as kind,a as members,e as name};
