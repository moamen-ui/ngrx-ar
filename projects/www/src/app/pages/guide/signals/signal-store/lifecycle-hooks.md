# الـ lifecycle hooks {#lifecycle-hooks}

توفّر الـ package `@ngrx/signals` الميزة `withHooks` لإضافة الـ lifecycle hooks إلى SignalStore.
وتتيح هذه الميزة تنفيذ منطق إضافي عند تهيئة الـ store أو إتلافه.

للميزة `withHooks` صيغتان.
تتوقع الصيغة الأولى كائنًا (object) فيه الدالتان `onInit` و/أو `onDestroy`.
وتستقبل كلتا الدالتين نسخة الـ store وسيطًا (argument).

<ngrx-code-example header="counter-store.ts">

```ts
import { computed } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import {
  patchState,
  signalStore,
  withState,
  withHooks,
  withMethods,
} from '@ngrx/signals';

export const CounterStore = signalStore(
  withState({ count: 0 }),
  withMethods((store) => ({
    increment(): void {
      patchState(store, (state) => ({ count: state.count + 1 }));
    },
  })),
  withHooks({
    onInit(store) {
      // 👇 Increment the `count` every 2 seconds.
      interval(2_000)
        // 👇 Automatically unsubscribe when the store is destroyed.
        .pipe(takeUntilDestroyed())
        .subscribe(() => store.increment());
    },
    onDestroy(store) {
      console.log('count on destroy', store.count());
    },
  })
);
```

</ngrx-code-example>

يُنفَّذ الـ hook المسمى `onInit` داخل الـ injection context، ما يتيح حقن الـ dependencies أو استخدام الدوال (functions) التي يجب استدعاؤها داخل الـ injection context، مثل `takeUntilDestroyed`.

إذا احتجت إلى مشاركة الشيفرة بين الـ lifecycle hooks، أو إلى استخدام الـ dependencies المحقونة داخل الـ hook المسمى `onDestroy`، فاستخدم الصيغة الثانية.
وكما في الميزتين `withMethods` و`withComputed`، تتوقع الصيغة الثانية من `withHooks` دالة factory.
تستقبل هذه الدالة نسخة الـ store وسيطًا، وتُرجع كائنًا فيه الدالتان `onInit` و/أو `onDestroy`، وتُنفَّذ داخل الـ injection context.

<ngrx-code-example header="counter-store.ts">

```ts
export const CounterStore = signalStore(
  /* ... */
  withHooks((store) => {
    const logger = inject(Logger);
    let interval = 0;

    return {
      onInit() {
        interval = setInterval(() => store.increment(), 2_000);
      },
      onDestroy() {
        logger.info('count on destroy', store.count());
        clearInterval(interval);
      },
    };
  })
);
```

</ngrx-code-example>
