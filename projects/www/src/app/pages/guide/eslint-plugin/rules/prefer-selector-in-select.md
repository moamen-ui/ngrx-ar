# prefer-selector-in-select {#prefer-selector-in-select}

استخدام selector داخل `select` أفضل من استخدام سلسلة نصية (string) أو `props drilling`.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يُنصح باستخدام الـ selectors للحصول على البيانات من شجرة الحالة (state tree).
والـ selector يكون memoized، وبالتالي فهو أسرع لأن النتيجة تُحفظ في الـ cache ولا يُعاد حسابها إلا عند الحاجة.

ولأن الـ selector مجرد دالة نقية (pure function)، فاختباره أسهل.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
// ⚠ Usage of strings to select state slices
this.store.select('customers');
this.store.pipe(select('customers'));

// ⚠ Usage of props drilling to select state slices
this.store.select((state) => state.customers);
this.store.pipe(select((state) => state.customers));
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
import * as fromCustomers from '@customers/selectors';

this.store.select(fromCustomers.selectAllCustomers);
this.store.pipe(select(fromCustomers.selectAllCustomers));
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [توثيق الـ selectors](guide/store/selectors)
- [توثيق اختبار الـ selectors](guide/store/testing#testing-selectors)
