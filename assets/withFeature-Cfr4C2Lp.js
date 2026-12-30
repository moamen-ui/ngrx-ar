const e="withFeature",t="@ngrx/signals!withFeature:function",n="Function",a="../../dist/modules/signals/types/ngrx-signals.d.ts",s=!1,r=[{kind:"Function",canonicalReference:"@ngrx/signals!withFeature:function(1)",docComment:`/**
 * @description
 *
 * Allows passing state signals, properties, and methods from a SignalStore instance to a custom feature.
 *
 * @usageNotes
 * \`\`\`ts
 * import { signalStore, withFeature, withMethods } from '@ngrx/signals';
 *
 * export const UserStore = signalStore(
 *   withMethods((store) => ({
 *     loadById(id: number): Promise<User> {
 *       return Promise.resolve({ id, name: 'John' });
 *     },
 *   })),
 *   withFeature(
 *     // 👇 Has full access to store members.
 *     (store) => withEntityLoader((id) => store.loadById(id))
 *   )
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function withFeature<Input extends "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:", Output extends "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:">(featureFactory: "},{kind:"Content",text:"(store: "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"StateSignals",canonicalReference:"@ngrx/signals!StateSignals:type"},{kind:"Content",text:"<Input['state']> & Input['props'] & Input['methods'] & "},{kind:"Reference",text:"WritableStateSource",canonicalReference:"@ngrx/signals!WritableStateSource:type"},{kind:"Content",text:"<Input['state']>>) => "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:"<Input, Output>"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:"<Input, Output>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:15,endIndex:17},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"featureFactory",parameterTypeTokenRange:{startIndex:5,endIndex:14},isOptional:!1}],typeParameters:[{typeParameterName:"Input",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Output",constraintTokenRange:{startIndex:3,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withFeature",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Allows passing state signals, properties, and methods from a SignalStore instance to a custom feature.

`,usageNotes:`
\`\`\`ts
import { signalStore, withFeature, withMethods } from '@ngrx/signals';

export const UserStore = signalStore(
  withMethods((store) => ({
    loadById(id: number): Promise<User> {
      return Promise.resolve({ id, name: 'John' });
    },
  })),
  withFeature(
    // 👇 Has full access to store members.
    (store) => withEntityLoader((id) => store.loadById(id))
  )
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],i={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:r};export{t as canonicalReference,i as default,a as fileUrlPath,s as isDeprecated,n as kind,r as members,e as name};
