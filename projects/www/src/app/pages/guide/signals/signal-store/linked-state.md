# الحالة المرتبطة {#linked-state}

يتيح الـ feature المسمّى `withLinkedState` إنشاء state slices تعتمد على signals أخرى.
يقبل هذا الـ feature دالة (function) factory وسيطًا (argument)، وتُنفَّذ داخل الـ injection context.
ينبغي أن تُرجع الـ factory كائنًا (object) يحتوي على الـ state slices المرتبطة، وتُعرَّف كل منها إما دالة حساب (computation) وإما نسخة `WritableSignal`.
تصبح هذه الـ state slices المرتبطة جزءًا أصيلًا من حالة (state) SignalStore، وتُعامل كالـ state slices العادية: يُنشأ `DeepSignal` لكل منها، ويمكن تحديثها بالدالة `patchState`.

## الربط الضمني {#implicit-linking}

عند تمرير دالة (function) حساب، يغلّفها SignalStore في `linkedSignal()`.
ونتيجة لذلك، تُحدَّث الـ state slice المرتبطة تلقائيًا كلما تغيّرت أي signal تعتمد عليها.

<ngrx-code-tabs>

<ngrx-code-example header="options-store.ts">

```ts
import {
  patchState,
  signalStore,
  withLinkedState,
  withMethods,
  withState,
} from '@ngrx/signals';

export const OptionsStore = signalStore(
  withState({ options: [1, 2, 3] }),
  withLinkedState(({ options }) => ({
    // 👇 Defining a linked state slice.
    selectedOption: () => options()[0] ?? undefined,
  })),
  withMethods((store) => ({
    setOptions(options: number[]): void {
      patchState(store, { options });
    },
    setSelectedOption(selectedOption: number): void {
      // 👇 Updating a linked state slice.
      patchState(store, { selectedOption });
    },
  }))
);
```

</ngrx-code-example>

<ngrx-code-example header="option-list.ts">

```ts
@Component({
  // ... other metadata
  providers: [OptionsStore],
})
export class OptionList {
  readonly store = inject(OptionsStore);

  constructor() {
    console.log(this.store.selectedOption()); // logs: 1

    this.store.setSelectedOption(2);
    console.log(this.store.selectedOption()); // logs: 2

    this.store.setOptions([4, 5, 6]);
    console.log(this.store.selectedOption()); // logs: 4
  }
}
```

</ngrx-code-example>

</ngrx-code-tabs>

## الربط الصريح {#explicit-linking}

يدعم الـ feature المسمّى `withLinkedState` أيضًا تمرير نسخ `WritableSignal` على أنها state slices مرتبطة.
ويشمل ذلك الـ signals المنشأة بالدالة `linkedSignal()` مع الخيارين `source` و`computation`، وأي نسخة `WritableSignal` أخرى.
وفي الحالتين يبقى SignalStore والـ signal الأصلي متزامنين تمامًا: فأي تحديث لأحدهما ينعكس فورًا على الآخر.

<ngrx-code-example header="options-store.ts">

```ts
import { linkedSignal } from '@angular/core';
import {
  signalStore,
  withLinkedState,
  withState,
} from '@ngrx/signals';

export const OptionsStore = signalStore(
  withState({ options: [] as Option[] }),
  withLinkedState(({ options }) => ({
    selectedOption: linkedSignal<Option[], Option>({
      source: options,
      computation: (newOptions, previous) => {
        const option = newOptions.find(
          (o) => o.id === previous?.value.id
        );
        return option ?? newOptions[0];
      },
    }),
  }))
);
```

</ngrx-code-example>
