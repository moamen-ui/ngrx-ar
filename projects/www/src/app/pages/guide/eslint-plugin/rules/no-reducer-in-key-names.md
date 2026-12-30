# no-reducer-in-key-names {#no-reducer-in-key-names}

تجنّب كلمة "reducer" في أسماء المفاتيح.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
StoreModule.forRoot({
  customersReducer: customersReducer,
});

StoreModule.forFeature({
  customersReducer,
});

export const reducers: ActionReducerMap<AppState> = {
  customersReducer: fromCustomers.reducer,
};
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
StoreModule.forRoot({
  customers: customersReducer,
});

StoreModule.forFeature({
  customers: customersReducer,
});

export const reducers: ActionReducerMap<AppState> = {
  customers: fromCustomers.reducer,
};
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [دليل أسلوب Redux: سمِّ الـ state slices بحسب البيانات المخزَّنة](https://redux.js.org/style-guide/style-guide#name-state-slices-based-on-the-stored-data)
