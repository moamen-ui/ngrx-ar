const e="injectDispatch",n="@ngrx/signals/events!injectDispatch:function",t="Function",s="../../dist/modules/signals/types/ngrx-signals-events.d.ts",r=!1,i=[{kind:"Function",canonicalReference:"@ngrx/signals/events!injectDispatch:function(1)",docComment:`/**
 * @description
 *
 * Creates self-dispatching events for a given event group.
 *
 * @usageNotes
 * \`\`\`ts
 * import { type } from '@ngrx/signals';
 * import { eventGroup, injectDispatch } from '@ngrx/signals/events';
 *
 * const counterPageEvents = eventGroup({
 *   source: 'Counter Page',
 *   events: {
 *     increment: type<void>(),
 *     decrement: type<void>(),
 *   },
 * });
 *
 * \\@Component(...)
 * class Counter {
 *   readonly dispatch = injectDispatch(counterPageEvents);
 *
 *   increment(): void {
 *     this.dispatch.increment();
 *   }
 *
 *   decrement(): void {
 *     this.dispatch.decrement();
 *   }
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function injectDispatch<EventGroup extends "},{kind:"Reference",text:"Record",canonicalReference:"!Record:type"},{kind:"Content",text:"<string, "},{kind:"Reference",text:"EventCreator",canonicalReference:"@ngrx/signals/events!EventCreator:type"},{kind:"Content",text:"<string, any>>"},{kind:"Content",text:">(events: "},{kind:"Content",text:"EventGroup"},{kind:"Content",text:", config?: "},{kind:"Content",text:`{
    injector?: `},{kind:"Reference",text:"Injector",canonicalReference:"@angular/core!Injector:class"},{kind:"Content",text:`;
}`},{kind:"Content",text:"): "},{kind:"Content",text:"((config: "},{kind:"Reference",text:"EventScopeConfig",canonicalReference:"@ngrx/signals/events!EventScopeConfig:type"},{kind:"Content",text:") => "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"SelfDispatchingEvents",canonicalReference:"@ngrx/signals/events!~SelfDispatchingEvents:type"},{kind:"Content",text:"<EventGroup>>) & "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"SelfDispatchingEvents",canonicalReference:"@ngrx/signals/events!~SelfDispatchingEvents:type"},{kind:"Content",text:"<EventGroup>>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:12,endIndex:23},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"events",parameterTypeTokenRange:{startIndex:6,endIndex:7},isOptional:!1},{parameterName:"config",parameterTypeTokenRange:{startIndex:8,endIndex:11},isOptional:!0}],typeParameters:[{typeParameterName:"EventGroup",constraintTokenRange:{startIndex:1,endIndex:5},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"injectDispatch",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates self-dispatching events for a given event group.

`,usageNotes:`
\`\`\`ts
import { type } from '@ngrx/signals';
import { eventGroup, injectDispatch } from '@ngrx/signals/events';

const counterPageEvents = eventGroup({
  source: 'Counter Page',
  events: {
    increment: type<void>(),
    decrement: type<void>(),
  },
});

\\@Component(...)
class Counter {
  readonly dispatch = injectDispatch(counterPageEvents);

  increment(): void {
    this.dispatch.increment();
  }

  decrement(): void {
    this.dispatch.decrement();
  }
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],a={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:i};export{n as canonicalReference,a as default,s as fileUrlPath,r as isDeprecated,t as kind,i as members,e as name};
