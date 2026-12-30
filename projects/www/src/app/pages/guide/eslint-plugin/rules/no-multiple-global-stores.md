# no-multiple-global-stores {#no-multiple-global-stores}

يجب حقن store عام واحد فقط.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يوجد store عام واحد فقط، ولذلك يجب أن يُحقن store عام واحد فقط في الصنف (class) سواء كان component أو service أو غير ذلك. وغالبًا ما تقترن مخالفة هذه القاعدة بمخالفة قاعدة [`no-typed-global-store`](guide/eslint-plugin/rules/no-typed-global-store).

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  constructor(
    private readonly customersStore: Store<Customers>,
    private readonly catalogStore: Store<Catalog>
  ) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  constructor(private readonly store: Store) {}
}
```

</ngrx-code-example>
