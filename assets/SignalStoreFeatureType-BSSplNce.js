const e="SignalStoreFeatureType",t="@ngrx/signals!SignalStoreFeatureType:type",n="TypeAlias",a="../../dist/modules/signals/types/ngrx-signals.d.ts",o=!1,r=[{kind:"TypeAlias",canonicalReference:"@ngrx/signals!SignalStoreFeatureType:type",docComment:`/**
 * @description
 *
 * Extracts the state and members from a feature factory, allowing them to be reused as input in another \`signalStoreFeature\`.
 *
 * @usageNotes
 * \`\`\`ts
 * function withFeatureA() {
 *   return signalStoreFeature(withState({ foo: 'bar' }));
 * }
 *
 * type FeatureA = SignalStoreFeatureType<typeof withFeatureA>;
 *
 * function withFeatureB() {
 *   return signalStoreFeature(
 *     type<FeatureA>(),
 *     withMethods(({ foo }) => ({
 *       logFoo(): void {
 *         console.log(foo());
 *       },
 *     }))
 *   );
 * }
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"type SignalStoreFeatureType<Feature extends "},{kind:"Content",text:"(...params: never[]) => unknown"},{kind:"Content",text:"> = "},{kind:"Reference",text:"ReturnType",canonicalReference:"!ReturnType:type"},{kind:"Content",text:"<Feature> extends "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:"<infer Input, infer Output> ? "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:" extends Input ? Output : Input & Output : never"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",releaseTag:"Public",name:"SignalStoreFeatureType",typeParameters:[{typeParameterName:"Feature",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],typeTokenRange:{startIndex:3,endIndex:9},docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Extracts the state and members from a feature factory, allowing them to be reused as input in another \`signalStoreFeature\`.

`,usageNotes:`
\`\`\`ts
function withFeatureA() {
  return signalStoreFeature(withState({ foo: 'bar' }));
}

type FeatureA = SignalStoreFeatureType<typeof withFeatureA>;

function withFeatureB() {
  return signalStoreFeature(
    type<FeatureA>(),
    withMethods(({ foo }) => ({
      logFoo(): void {
        console.log(foo());
      },
    }))
  );
}
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:e,canonicalReference:t,kind:n,fileUrlPath:a,isDeprecated:!1,members:r};export{t as canonicalReference,s as default,a as fileUrlPath,o as isDeprecated,n as kind,r as members,e as name};
