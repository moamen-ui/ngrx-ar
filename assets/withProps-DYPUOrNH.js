const e="withProps",n="@ngrx/signals!withProps:function",t="Function",s="../../dist/modules/signals/types/ngrx-signals.d.ts",r=!1,a=[{kind:"Function",canonicalReference:"@ngrx/signals!withProps:function(1)",docComment:`/**
 * @description
 *
 * Adds custom properties to a SignalStore.
 *
 * @usageNotes
 * \`\`\`ts
 * import { toObservable } from '@angular/core/rxjs-interop';
 * import { signalStore, withProps, withState } from '@ngrx/signals';
 *
 * export const TodosStore = signalStore(
 *   withState({ todos: [] as Todo[], isLoading: false }),
 *   withProps(({ isLoading }) => ({
 *     isLoading$: toObservable(isLoading),
 *   }))
 * );
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function withProps<Input extends "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:", Props extends "},{kind:"Content",text:"object"},{kind:"Content",text:">(propsFactory: "},{kind:"Content",text:"(store: "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"StateSignals",canonicalReference:"@ngrx/signals!StateSignals:type"},{kind:"Content",text:"<Input['state']> & Input['props'] & Input['methods'] & "},{kind:"Reference",text:"WritableStateSource",canonicalReference:"@ngrx/signals!WritableStateSource:type"},{kind:"Content",text:"<Input['state']>>) => Props"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:`<Input, {
    state: {};
    props: Props;
    methods: {};
}>`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:13,endIndex:15},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"propsFactory",parameterTypeTokenRange:{startIndex:5,endIndex:12},isOptional:!1}],typeParameters:[{typeParameterName:"Input",constraintTokenRange:{startIndex:1,endIndex:2},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Props",constraintTokenRange:{startIndex:3,endIndex:4},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withProps",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Adds custom properties to a SignalStore.

`,usageNotes:`
\`\`\`ts
import { toObservable } from '@angular/core/rxjs-interop';
import { signalStore, withProps, withState } from '@ngrx/signals';

export const TodosStore = signalStore(
  withState({ todos: [] as Todo[], isLoading: false }),
  withProps(({ isLoading }) => ({
    isLoading$: toObservable(isLoading),
  }))
);
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],o={name:e,canonicalReference:n,kind:t,fileUrlPath:s,isDeprecated:!1,members:a};export{n as canonicalReference,o as default,s as fileUrlPath,r as isDeprecated,t as kind,a as members,e as name};
