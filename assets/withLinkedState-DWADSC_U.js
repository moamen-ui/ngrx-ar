const n="withLinkedState",e="@ngrx/signals!withLinkedState:function",t="Function",i="../../dist/modules/signals/types/ngrx-signals.d.ts",o=!1,a=[{kind:"Function",canonicalReference:"@ngrx/signals!withLinkedState:function(1)",docComment:`/**
 * @description
 *
 * Adds linked state slices to a SignalStore. Accepts a factory function that returns a dictionary of linked signals or computation functions.
 *
 * @usageNotes
 *
 * ### Using a computation function
 * \`\`\`ts
 * import { signalStore, withLinkedState, withState } from '@ngrx/signals';
 *
 * export const OptionsStore = signalStore(
 *   withState({ options: [1, 2, 3] }),
 *   withLinkedState(({ options }) => ({
 *     selectedOption: () => options()[0],
 *   }))
 * );
 * \`\`\`
 *
 * ### Using linkedSignal for advanced use cases
 * \`\`\`ts
 * import { linkedSignal } from '@angular/core';
 * import { signalStore, withLinkedState, withState } from '@ngrx/signals';
 *
 * type Option = { id: number; label: string };
 *
 * export const OptionsStore = signalStore(
 *   withState({ options: [] as Option[] }),
 *   withLinkedState(({ options }) => ({
 *     selectedOption: linkedSignal<Option[], Option>({
 *       source: options,
 *       computation: (newOptions, previous) => {
 *         const option = newOptions.find((o) => o.id === previous?.value.id);
 *         return option ?? newOptions[0];
 *       },
 *     }),
 *   }))
 * )
 * \`\`\`
 *
 */
`,excerptTokens:[{kind:"Content",text:"declare function withLinkedState<State extends "},{kind:"Reference",text:"Record",canonicalReference:"!Record:type"},{kind:"Content",text:"<string | symbol, "},{kind:"Reference",text:"WritableSignal",canonicalReference:"@angular/core!WritableSignal:interface"},{kind:"Content",text:"<unknown> | (() => unknown)>"},{kind:"Content",text:", Input extends "},{kind:"Reference",text:"SignalStoreFeatureResult",canonicalReference:"@ngrx/signals!SignalStoreFeatureResult:type"},{kind:"Content",text:">(linkedStateFactory: "},{kind:"Content",text:"(store: "},{kind:"Reference",text:"Prettify",canonicalReference:"@ngrx/signals!Prettify:type"},{kind:"Content",text:"<"},{kind:"Reference",text:"StateSignals",canonicalReference:"@ngrx/signals!StateSignals:type"},{kind:"Content",text:"<Input['state']> & Input['props']>) => State"},{kind:"Content",text:"): "},{kind:"Reference",text:"SignalStoreFeature",canonicalReference:"@ngrx/signals!SignalStoreFeature:type"},{kind:"Content",text:`<Input, {
    state: `},{kind:"Reference",text:"LinkedStateResult",canonicalReference:"@ngrx/signals!~LinkedStateResult:type"},{kind:"Content",text:`<State>;
    props: {};
    methods: {};
}>`},{kind:"Content",text:";"}],fileUrlPath:"../../dist/modules/signals/types/ngrx-signals.d.ts",returnTypeTokenRange:{startIndex:14,endIndex:18},releaseTag:"Public",overloadIndex:1,parameters:[{parameterName:"linkedStateFactory",parameterTypeTokenRange:{startIndex:8,endIndex:13},isOptional:!1}],typeParameters:[{typeParameterName:"State",constraintTokenRange:{startIndex:1,endIndex:5},defaultTypeTokenRange:{startIndex:0,endIndex:0}},{typeParameterName:"Input",constraintTokenRange:{startIndex:6,endIndex:7},defaultTypeTokenRange:{startIndex:0,endIndex:0}}],name:"withLinkedState",docs:{modifiers:{isInternal:!1,isPublic:!1,isAlpha:!1,isBeta:!1,isOverride:!1,isExperimental:!1},summary:`

Adds linked state slices to a SignalStore. Accepts a factory function that returns a dictionary of linked signals or computation functions.

`,usageNotes:`

### Using a computation function
\`\`\`ts
import { signalStore, withLinkedState, withState } from '@ngrx/signals';

export const OptionsStore = signalStore(
  withState({ options: [1, 2, 3] }),
  withLinkedState(({ options }) => ({
    selectedOption: () => options()[0],
  }))
);
\`\`\`

### Using linkedSignal for advanced use cases
\`\`\`ts
import { linkedSignal } from '@angular/core';
import { signalStore, withLinkedState, withState } from '@ngrx/signals';

type Option = { id: number; label: string };

export const OptionsStore = signalStore(
  withState({ options: [] as Option[] }),
  withLinkedState(({ options }) => ({
    selectedOption: linkedSignal<Option[], Option>({
      source: options,
      computation: (newOptions, previous) => {
        const option = newOptions.find((o) => o.id === previous?.value.id);
        return option ?? newOptions[0];
      },
    }),
  }))
)
\`\`\`

`,remarks:"",deprecated:"",returns:"",see:[],params:[]}}],s={name:n,canonicalReference:e,kind:t,fileUrlPath:i,isDeprecated:!1,members:a};export{e as canonicalReference,s as default,i as fileUrlPath,o as isDeprecated,t as kind,a as members,n as name};
