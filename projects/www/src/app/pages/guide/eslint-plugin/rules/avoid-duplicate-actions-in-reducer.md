# avoid-duplicate-actions-in-reducer {#avoid-duplicate-actions-in-reducer}

يجب أن يعالج الـ `Reducer` الـ `Action` مرة واحدة.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

رغم أن معالجة الـ action أكثر من مرة في الـ reducer مسموحة تقنيًا، فإن ذلك يعني غالبًا وجود خطأ ما، وربما يكون مجرد خطأ مطبعي أو نسخ ولصق غير مقصود. وإن لم يكن الأمر كذلك، فمن المستحسن إعادة التفكير في الـ reducer وإعادة هيكلته.

ومن الأسباب المشروعة لمعالجة الـ action أكثر من مرة داخل reducer واحد أن يُستهلك هذا الـ reducer من قِبل [higher-order reducer](https://github.com/ngrx/platform/issues/1956#issuecomment-526720340). وفي هذه الحالة لا تُفعَّل هذه القاعدة.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const reducer = createReducer(
  initialState,
  on(customerLoaded, (state) => ({ ...state, status: 'loaded' })),
  on(customerLoaded, (state) => ({ ...state, status: 'loaded' }))
);
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const reducer = createReducer(
  initialState,
  on(customerLoaded, (state) => ({ ...state, status: 'loaded' }))
);
```

</ngrx-code-example>
