# avoid-mapping-selectors {#avoid-mapping-selectors}

تجنّب وضع منطق التحويل (mapping) خارج مستوى الـ selector.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

الـ selector دالة نقية (pure function) تُستخدم لاشتقاق الحالة (state).
ولأن الـ selector دالة نقية ومتزامنة (synchronous)، فاختباره أسهل.

ولهذا يُنصح بوضع منطق التحويل (mapping) داخل الـ selector، بدلًا من وضعه في الـ component باستخدام الـ operator `map` من RxJS.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  name$ = this.store
    .select(selectLoggedInUser)
    .pipe(map((user) => ({ name: user.name })));
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
// in selectors.ts:
export selectLoggedInUserName = createSelector(
  selectLoggedInUser,
  (user) => user.name
)

// in component:
export class Component {
  name$ = this.store.select(selectLoggedInUserName)
}
```

</ngrx-code-example>
