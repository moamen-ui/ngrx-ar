# no-typed-global-store {#no-typed-global-store}

لا ينبغي تحديد نوع الـ store العام.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تحديد نوع `Store` العام أمر زائد، لأن الـ selectors آمنة الأنواع (type-safe)، فلا حاجة إلى إضافة واجهة (interface) الحالة (state) بصيغة generic عند حقن الـ store.
كما أن تحديد نوع خاطئ قد يسبب مشكلات غير متوقعة متعلقة بالأنواع. راجع [النقاش](https://github.com/ngrx/platform/issues/2780) للمزيد من المعلومات.

ولتجنّب الاعتقاد الخاطئ بوجود عدة stores (بل وبحقن عدة stores في الـ component نفسه، انظر [`no-multiple-global-stores`](guide/eslint-plugin/rules/no-multiple-global-stores))، نريد حقن store عام واحد فقط في الـ components والـ effects والـ services.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  data$ = this.store.select(data);

  constructor(private readonly store: Store<{ data: Data }>) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  data$ = this.store.select(data);

  constructor(private readonly store: Store) {}
}
```

</ngrx-code-example>
