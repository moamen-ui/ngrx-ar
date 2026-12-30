# تتبّع الحالة {#state-tracking}

يتيح تتبّع الحالة (state) تنفيذ features مخصصة لـ SignalStore، مثل تسجيل التغييرات (logging)، والتراجع عن تغييرات الحالة وإعادتها (undo/redo)، ومزامنة التخزين.

## استخدام `getState` و`effect` {#using-getstate-and-effect}

تُستخدم الدالة `getState` للحصول على القيمة الحالية لحالة (state) SignalStore.
وعند استخدامها داخل سياق تفاعلي (reactive context) تُتتبَّع تغييرات الحالة تلقائيًا.

<ngrx-code-example header="counter-store.ts">

```ts
import { effect } from '@angular/core';
import {
  getState,
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment(): void {
      patchState(store, { count: store.count() + 1 });
    },
  })),
  withHooks({
    onInit(store) {
      effect(() => {
        // 👇 The effect is re-executed on state change.
        const state = getState(store);
        console.log('counter state', state);
      });

      setInterval(() => store.increment(), 1_000);
    },
  })
);
```

</ngrx-code-example>

بسبب سلوك `effect` الخالي من الـ glitches، إذا تغيّرت الحالة عدة مرات في الـ tick نفسه، فستُنفَّذ دالة (function) الـ effect مرة واحدة فقط بالقيمة النهائية للحالة.
ومع أن التنفيذ غير المتزامن (asynchronous) للـ effect مفيد للأداء، فإن وظائف مثل التراجع عن تغييرات الحالة وإعادتها تتطلب تتبّع جميع تغييرات حالة SignalStore دون دمج التحديثات الواقعة في الـ tick نفسه.

## استخدام `watchState` {#using-watchstate}

تتيح الدالة `watchState` تتبّع تغييرات حالة (state) SignalStore بصورة متزامنة (synchronous).
وهي تقبل نسخة SignalStore وسيطًا (argument) أول، ودالة مراقبة (watcher) وسيطًا ثانيًا.

افتراضيًا، يجب تنفيذ الدالة `watchState` داخل injection context.
وهي مرتبطة بدورة حياته (lifecycle)، وتُنظَّف تلقائيًا عند إتلاف الـ injector.

<ngrx-code-example header="counter-store.ts">

```ts
import { effect } from '@angular/core';
import {
  getState,
  patchState,
  signalStore,
  watchState,
  withHooks,
  withState,
} from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment(): void {
      patchState(store, { count: store.count() + 1 });
    },
  })),
  withHooks({
    onInit(store) {
      watchState(store, (state) => {
        console.log('[watchState] counter state', state);
      }); // logs: { count: 0 }, { count: 1 }, { count: 2 }

      effect(() => {
        console.log('[effect] counter state', getState(store));
      }); // logs: { count: 2 }

      store.increment();
      store.increment();
    },
  })
);
```

</ngrx-code-example>

في المثال أعلاه، ستنفّذ الدالة `watchState` دالة المراقبة المُمرَّرة 3 مرات: مرة بالقيمة الابتدائية لحالة العداد، ومرتين بعد كل زيادة.
في المقابل، ستُنفَّذ الدالة `effect` مرة واحدة فقط بالقيمة النهائية لحالة العداد.

### التنظيف اليدوي {#manual-cleanup}

إذا احتجت إلى تنظيف الـ watcher قبل إتلاف الـ injector، فيمكنك تنفيذ التنظيف يدويًا باستدعاء `destroy`.

<ngrx-code-example header="counter-store.ts">

```ts
import {
  patchState,
  signalStore,
  watchState,
  withHooks,
  witMethods,
  withState,
} from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment(): void {
      patchState(store, { count: store.count() + 1 });
    },
  })),
  withHooks({
    onInit(store) {
      const { destroy } = watchState(store, console.log);

      setInterval(() => store.increment(), 1_000);

      // 👇 Stop watching after 5 seconds.
      setTimeout(() => destroy(), 5_000);
    },
  })
);
```

</ngrx-code-example>

### الاستخدام خارج الـ injection context {#usage-outside-of-injection-context}

يمكن استخدام الدالة `watchState` خارج الـ injection context بتمرير injector وسيطًا (argument) ثانيًا.

<ngrx-code-example header="counter.ts">

```ts
import { Component, inject, Injector, OnInit } from '@angular/core';
import { watchState } from '@ngrx/signals';
import { CounterStore } from './counter-store';

@Component({
  /* ... */
  providers: [CounterStore],
})
export class Counter implements OnInit {
  readonly #injector = inject(Injector);
  readonly store = inject(CounterStore);

  ngOnInit(): void {
    watchState(this.store, console.log, {
      injector: this.#injector,
    });

    setInterval(() => this.store.increment(), 2_000);
  }
}
```

</ngrx-code-example>
