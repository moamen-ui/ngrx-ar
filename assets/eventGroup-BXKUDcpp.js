const e="eventGroup",n="@ngrx/signals/events!eventGroup:function",t="Function",r="../../dist/modules/signals/types/ngrx-signals-events.d.ts",o=!1,s=[{kind:"Function",canonicalReference:"@ngrx/signals/events!eventGroup:function(1)",docComment:`/**
 * @description
 *
 * Creates a group of event creators.
 *
 * @usageNotes
 * \`\`\`ts
 * import { type } from '@ngrx/signals';
 * import { eventGroup } from '@ngrx/signals/events';
 *
 * const counterPageEvents = eventGroup({
 *   source: 'Counter Page',
 *   events: {
 *     increment: type<void>(),
 *     decrement: type<void>(),
 *     set: type<number>(),
 *   },
 * });
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function eventGroup<Source extends "},{kind:"Content",text:"string"},{kind:"Content",text:", Events extends "},{kind:"Reference",text:"Record",canonicalReference:"!Record:type"},{kind:"Content",text:"<string, unknown>"},{kind:"Content",text:">(config: "},{kind:"Content",text:`{
    source: Source;
    events: Events;
}`},{kind:"Content",text:"): "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"EventCreatorGroup",canonicalReference:"@ngrx/signals/events!~EventCreatorGroup:type"},{kind:"Content",text:"<Source, Events>>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals-events.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:12},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"config",parameterTypeTokenRange:{startIndex:6,endIndex:7},isOptional:!1}],typeParameters:[{typeParameterName:"Source",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Events",constraintTokenRange:{startIndex:3,endIndex:5},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"eventGroup",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Creates a group of event creators.

`,usageNotes:`
\`\`\`ts
import { type } from '@ngrx/signals';
import { eventGroup } from '@ngrx/signals/events';

const counterPageEvents = eventGroup({
  source: 'Counter Page',
  events: {
    increment: type<void>(),
    decrement: type<void>(),
    set: type<number>(),
  },
});
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],a={name:e,canonicalReference:n,kind:t,fileUrlPath:r,isDeprecated:!1,members:s};export{n as canonicalReference,a as default,r as fileUrlPath,o as isDeprecated,t as kind,s as members,e as name};
