const e="OnIdentifyEffects",n="@ngrx/effects!OnIdentifyEffects:interface",t="Interface",s="../../dist/modules/effects/types/ngrx-effects.d.ts",i=!1,f=[{kind:"Interface",canonicalReference:"@ngrx/effects!OnIdentifyEffects:interface",docComment:`/**
 * @description Interface to set an identifier for effect instances.
 *
 * By default, each Effects class is registered once regardless of how many times the Effect class is loaded. By implementing this interface, you define a unique identifier to register an Effects class instance multiple times.
 *
 * @usageNotes
 *
 * ### Set an identifier for an Effects class
 * \`\`\`ts
 * class EffectWithIdentifier implements OnIdentifyEffects {
 *  constructor(private effectIdentifier: string) {}
 *
 *  ngrxOnIdentifyEffects() {
 *    return this.effectIdentifier;
 *  }
 *
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare interface OnIdentifyEffects "}],fileUrlPath:"../../dist/modules/effects/types/ngrx-effects.d.ts",releaseTag:"Public",name:"OnIdentifyEffects",preserveMemberOrder:!1,members:[{kind:"MethodSignature",canonicalReference:"@ngrx/effects!OnIdentifyEffects#ngrxOnIdentifyEffects:member(1)",docComment:`/**
 * @description String identifier to differentiate effect instances.
 */
`,excerptTokens:[{kind:"Content",text:"ngrxOnIdentifyEffects(): "},{kind:"Content",text:"string"},{kind:"Content",text:";"}],isOptional:!1,returnTypeTokenRange:{startIndex:1,endIndex:2},releaseTag:"Public",overloadIndex:1,parameters:[],name:"ngrxOnIdentifyEffects",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` String identifier to differentiate effect instances.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Interface to set an identifier for effect instances.

By default, each Effects class is registered once regardless of how many times the Effect class is loaded. By implementing this interface, you define a unique identifier to register an Effects class instance multiple times.

`,usageNotes:`

### Set an identifier for an Effects class
\`\`\`ts
class EffectWithIdentifier implements OnIdentifyEffects {
 constructor(private effectIdentifier: string) {}

 ngrxOnIdentifyEffects() {
   return this.effectIdentifier;
 }

\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],r={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:f};export{n as canonicalReference,r as default,s as fileUrlPath,i as isDeprecated,t as kind,f as members,e as name};
