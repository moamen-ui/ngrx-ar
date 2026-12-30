const e="createFeature",t="@ngrx/store!createFeature:function",a="Function",n="../../dist/modules/store/types/ngrx-store.d.ts",o=!1,r=[{kind:"Function",canonicalReference:"@ngrx/store!createFeature:function(1)",docComment:`/**
 * Creates a feature object with extra selectors.
 *
 * @param featureConfig - An object that contains a feature name, a feature reducer, and extra selectors factory.
 *
 * @returns An object that contains a feature name, a feature reducer, a feature selector, a selector for each feature state property, and extra selectors.
 */
`,excerptTokens:[{kind:"Content",text:"declare function createFeature<FeatureName extends "},{kind:"Content",text:"string"},{kind:"Content",text:", FeatureState, ExtraSelectors extends "},{kind:"Reference",text:"SelectorsDictionary",canonicalReference:"@ngrx/store!~SelectorsDictionary:type"},{kind:"Content",text:">(featureConfig: "},{kind:"Reference",text:"FeatureConfig",canonicalReference:"@ngrx/store!FeatureConfig:interface"},{kind:"Content",text:`<FeatureName, FeatureState> & {
    extraSelectors: `},{kind:"Reference",text:"ExtraSelectorsFactory",canonicalReference:"@ngrx/store!~ExtraSelectorsFactory:type"},{kind:"Content",text:`<FeatureName, FeatureState, ExtraSelectors>;
} & `},{kind:"Reference",text:"NotAllowedFeatureStateCheck",canonicalReference:"@ngrx/store!~NotAllowedFeatureStateCheck:type"},{kind:"Content",text:"<FeatureState>"},{kind:"Content",text:"): "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/store!~Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"FeatureWithExtraSelectors",canonicalReference:"@ngrx/store!~FeatureWithExtraSelectors:type"},{kind:"Content",text:"<FeatureName, FeatureState, ExtraSelectors>>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:12,endIndex:16},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"featureConfig",parameterTypeTokenRange:{startIndex:5,endIndex:11},isOptional:!1}],typeParameters:[{typeParameterName:"FeatureName",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"FeatureState",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"ExtraSelectors",constraintTokenRange:{startIndex:3,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createFeature",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Creates a feature object with extra selectors.

`,usageNotes:"",remarks:"",deprecated:"",returns:` An object that contains a feature name, a feature reducer, a feature selector, a selector for each feature state property, and extra selectors.
`,see:[],params:[{name:"featureConfig",description:`An object that contains a feature name, a feature reducer, and extra selectors factory.

`}]}},{kind:"Function",canonicalReference:"@ngrx/store!createFeature:function(2)",docComment:`/**
 * Creates a feature object.
 *
 * @param featureConfig - An object that contains a feature name and a feature reducer.
 *
 * @returns An object that contains a feature name, a feature reducer, a feature selector, and a selector for each feature state property.
 */
`,excerptTokens:[{kind:"Content",text:"declare function createFeature<FeatureName extends "},{kind:"Content",text:"string"},{kind:"Content",text:", FeatureState>(featureConfig: "},{kind:"Reference",text:"FeatureConfig",canonicalReference:"@ngrx/store!FeatureConfig:interface"},{kind:"Content",text:"<FeatureName, FeatureState> & "},{kind:"Reference",text:"NotAllowedFeatureStateCheck",canonicalReference:"@ngrx/store!~NotAllowedFeatureStateCheck:type"},{kind:"Content",text:"<FeatureState>"},{kind:"Content",text:"): "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/store!~Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"Feature",canonicalReference:"@ngrx/store!~Feature:type"},{kind:"Content",text:"<FeatureName, FeatureState>>"},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/store/types/ngrx-store.d.ts",returnTypeTokenRange:{startIndex:8,endIndex:12},releaseTag:"Public",overloadIndex:2,parameters:[{parameterName:"featureConfig",parameterTypeTokenRange:{startIndex:3,endIndex:7},isOptional:!1}],typeParameters:[{typeParameterName:"FeatureName",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"FeatureState",constraintTokenRange:{startIndex:0,endIndex:0},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"createFeature",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`Creates a feature object.

`,usageNotes:"",remarks:"",deprecated:"",returns:` An object that contains a feature name, a feature reducer, a feature selector, and a selector for each feature state property.
`,see:[],params:[{name:"featureConfig",description:`An object that contains a feature name and a feature reducer.

`}]}}],s={name:e,canonicalReference:t,kind:a,fileUrlPath:n,isDeprecated:!1,members:r};export{t as canonicalReference,s as default,n as fileUrlPath,o as isDeprecated,a as kind,r as members,e as name};
