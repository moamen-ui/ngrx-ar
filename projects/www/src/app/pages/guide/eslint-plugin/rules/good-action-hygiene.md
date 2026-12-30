# good-action-hygiene {#good-action-hygiene}

تضمن اتباع ممارسات جيدة لنظافة الـ actions (action hygiene).

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يجب أن يكون الـ action حدثًا (event) فريدًا في التطبيق.
ويجب على الـ action:

- أن يوضح المكان الذي جرى منه عمل dispatch
- أن يوضح الحدث الذي وقع

الصيغة التي نستخدمها لـ type الخاص بالـ action هي `[Source] Event`.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const customersRefresh = createAction('Refresh Customers');
export const customersLoadedSuccess = createAction(
  'Customers Loaded Success'
);
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const customersRefresh = createAction(
  '[Customers Page] Refresh clicked'
);
export const customersLoadedSuccess = createAction(
  '[Customers API] Customers Loaded Success'
);
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [نظافة الـ actions الجيدة مع NgRx - Mike Ryan](https://www.youtube.com/watch?v=JmnsEvoy-gY)
