const e="OnInitEffects",t="@ngrx/effects!OnInitEffects:interface",n="Interface",s="../../dist/modules/effects/types/ngrx-effects.d.ts",a=!1,i=[{kind:"Interface",canonicalReference:"@ngrx/effects!OnInitEffects:interface",docComment:`/**
 * @description Interface to dispatch an action after effect registration.
 *
 * Implement this interface to dispatch a custom action after the effect has been added. You can listen to this action in the rest of the application to execute something after the effect is registered.
 *
 * @usageNotes
 *
 * ### Set an identifier for an Effects class
 * \`\`\`ts
 * class EffectWithInitAction implements OnInitEffects {
 *  ngrxOnInitEffects() {
 *    return { type: '[EffectWithInitAction] Init' };
 *  }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare interface OnInitEffects "}],fileUrlPath:"../../dist/modules/effects/types/ngrx-effects.d.ts",releaseTag:"Public",name:"OnInitEffects",preserveMemberOrder:!1,members:[{kind:"MethodSignature",canonicalReference:"@ngrx/effects!OnInitEffects#ngrxOnInitEffects:member(1)",docComment:`/**
 * @description Action to be dispatched after the effect is registered.
 */
`,excerptTokens:[{kind:"Content",text:"ngrxOnInitEffects(): "},{kind:"Reference",text:"Action",canonicalReference:"@ngrx/store!Action:interface"},{kind:"Content",text:";"}],isOptional:!1,returnTypeTokenRange:{startIndex:1,endIndex:2},releaseTag:"Public",overloadIndex:1,parameters:[],name:"ngrxOnInitEffects",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Action to be dispatched after the effect is registered.
`,usageNotes:"",remarks:"",deprecated:"",returns:"",see:[],params:[]}}],extendsTokenRanges:[],docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:` Interface to dispatch an action after effect registration.

Implement this interface to dispatch a custom action after the effect has been added. You can listen to this action in the rest of the application to execute something after the effect is registered.

`,usageNotes:`

### Set an identifier for an Effects class
\`\`\`ts
class EffectWithInitAction implements OnInitEffects {
 ngrxOnInitEffects() {
   return { type: '[EffectWithInitAction] Init' };
 }
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],f={name:e,canonicalReference:t,kind:n,fileUrlPath:s,isDeprecated:!1,members:i};export{t as canonicalReference,f as default,s as fileUrlPath,a as isDeprecated,n as kind,i as members,e as name};
