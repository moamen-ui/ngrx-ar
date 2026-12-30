# الأسئلة الشائعة {#frequently-asked-questions}

<details>
  <summary><b>#1</b> كيف أربط الـ SignalStore (أو عدة SignalStores) مع Redux DevTools؟</summary>

لا يوجد ربط رسمي بين `@ngrx/signals` وRedux Devtools.
نتوقع أن توفّر Angular Devtools قريبًا دعمًا للـ signals، يمكن استخدامه لتتبع الحالة (state).
ومع ذلك، يمكنك إنشاء feature لهذا الغرض، أو استخدام [الـ feature المسمّى `withDevtools`](https://github.com/angular-architects/ngrx-toolkit?tab=readme-ov-file#devtools-withdevtools) من الـ package المسمّى `@angular-architects/ngrx-toolkit`.

</details>

<details>
  <summary><b>#2</b> هل يمكنني استخدام نمط Flux/Redux مع الـ SignalStore؟</summary>

نعم. بدءًا من الإصدار 19.2 من NgRx، يضيف الـ Events plugin دعمًا لإدارة الحالة بأسلوب Flux مع الـ SignalStore.
فهو يتيح تعريف الأحداث (events) وعمل dispatch لها، ومعالجتها عبر الـ reducers والـ effects، والحفاظ على تدفق بيانات أحادي الاتجاه يشبه نمط Redux التقليدي.
للمزيد، انظر توثيق الـ Events Plugin.

</details>

<details>
  <summary><b>#3</b> هل يمكنني تعريف الـ SignalStore كصنف؟</summary>

نعم، يمكن تعريف الـ SignalStore بأسلوب قائم على الأصناف (classes).
لكن فريق NgRx يوصي باستخدام الأسلوب الوظيفي (functional) لتعريف الـ SignalStores.

لتعريف SignalStore قائم على صنف، أنشئ صنفًا جديدًا ووسّعه من `signalStore`.

<ngrx-code-example>

```ts
@Injectable()
export class CounterStore extends signalStore(
  { protectedState: false },
  withState({ count: 0 })
) {
  readonly doubleCount = computed(() => this.count() * 2);

  increment(): void {
    patchState(this, { count: this.count() + 1 });
  }
}
```

</ngrx-code-example>

</details>

<details>
  <summary><b>#4</b> كيف أحصل على نوع الـ SignalStore؟</summary>

للحصول على نوع (type) الـ SignalStore، استخدم النوع المساعد `InstanceType`.

```ts
const CounterStore = signalStore(withState({ count: 0 }));

type CounterStore = InstanceType<typeof CounterStore>;

function logCount(store: CounterStore): void {
  console.log(store.count());
}
```

</details>

<details>
  <summary><b>#5</b> هل يمكنني حقن الـ SignalStore عبر الـ constructor؟</summary>

نعم. لحقن الـ SignalStore عبر الـ constructor، عرّف نوعه وصدّره بالاسم نفسه.

```ts
// counter-store.ts
export const CounterStore = signalStore(withState({ count: 0 }));

export type CounterStore = InstanceType<typeof CounterStore>;

// counter.ts
import { CounterStore } from './counter.store';

@Component({
  /* ... */
})
export class Counter {
  constructor(readonly store: CounterStore) {}
}
```

</details>

<details>
  <summary><b>#6</b> هل يمكن للـ features مثل `withComputed` أو `withMethods` أن تستخدم أعضاء أخرى داخل الـ feature نفسه؟</summary>

قد يحتاج الـ computed داخل الـ feature المسمّى `withComputed` إلى استخدام قيمة computed أخرى،
أو قد تحتاج دالة (function) داخل `withMethods` إلى استدعاء دالة أخرى. ولفعل ذلك، يمكنك فصل الجزء المشترك
في دالة مساعدة (helper) تعمل كدالة أو كـ computed بذاتها.

ورغم إمكانية وجود عدة features يستخدم بعضها بعضًا، فإننا نوصي بوضع كل شيء في استدعاء واحد.
فهذا أقرب إلى الأسلوب الوظيفي في JavaScript، ويُبقي الـ features متجاورة في مكان واحد.

<ngrx-code-example>

```ts
export const BooksStore = signalStore(
  withState(initialState),
  withComputed(({ filter }) => {
    // 👇 Define helper functions (or computed signals).
    const sortDirection = computed(() =>
      filter.order() === 'asc' ? 1 : -1
    );

    return {
      sortDirection,
      sortDirectionReversed: () => sortDirection() * -1,
    };
  })
);
```

</ngrx-code-example>

</details>
