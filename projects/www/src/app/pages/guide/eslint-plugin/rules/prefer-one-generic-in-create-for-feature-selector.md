# prefer-one-generic-in-create-for-feature-selector {#prefer-one-generic-in-create-for-feature-selector}

يُفضَّل استخدام generic واحد لتعريف الـ feature state.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يُستخدم `createFeatureSelector` عادةً مع `forFeature`، الذي لا ينبغي أن يعرف شكل الـ store العام (Global Store). وفي معظم الأحيان تُحمَّل الـ feature states بطريقة lazy، ولذلك تحتاج فقط إلى معرفة شكلها هي والاهتمام به.

ولا يؤثر هذا في [قابلية تركيب هذه الـ selectors](https://timdeschryver.dev/blog/sharing-data-between-modules-is-peanuts) عبر الـ features.
ولا يزال بإمكانك استخدام عدة selectors من feature states مختلفة معًا.

> نصيحة: إذا كنت تصل إلى feature محمّل بطريقة lazy ولم يُحمَّل بعد، فإن الحالة (state) التي يُرجعها `createFeatureSelector` تكون `undefined`.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const customersFeatureState = createFeatureSelector<
  GlobalStore,
  CustomersFeatureState
>('customers');
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const customersFeatureState =
  createFeatureSelector<CustomersFeatureState>('customers');
```

</ngrx-code-example>
