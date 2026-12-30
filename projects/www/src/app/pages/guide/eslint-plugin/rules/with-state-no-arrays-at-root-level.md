# with-state-no-arrays-at-root-level {#with-state-no-arrays-at-root-level}

يجب أن تقبل الدالة `withState` سجلًا (record) أو قاموسًا (dictionary) كوسيط (argument) إدخال.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: نعم
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تضمن هذه القاعدة ألا تقبل الدالة `withState` نوعًا غير سجل في المستوى الأعلى (root). فالمصفوفات (arrays) والـ sets والـ maps وغيرها من الأنواع التي ليست كائنات عادية (plain objects) ممنوعة كوسيط للحالة الابتدائية (initial state). وتُقبل أيضًا دالة (function) من نوع factory، وفي هذه الحالة يُفحص نوع إرجاعها (return type) بدلًا من ذلك.

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const store = signalStore(withState({ count: 0 }));

const store = signalStore(withState({ items: [] }));

const initialState = { count: 0 };
const store = signalStore(withState(initialState));

// Factory function - return type is checked
const store = signalStore(withState(() => ({ count: 0 })));

// Factory function with dependency injection
const INITIAL_STATE = new InjectionToken('InitialState', {
  factory: () => ({ count: 0 }),
});
const store = signalStore(withState(() => inject(INITIAL_STATE)));
```

</ngrx-code-example>

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const store = signalStore(withState([1, 2, 3]));

const store = signalStore(withState(new Set()));

const store = signalStore(withState(new Map()));

const initialState: number[] = [];
const store = signalStore(withState(initialState));

// Factory function returning a forbidden type
const store = signalStore(withState(() => [1, 2, 3]));
```

</ngrx-code-example>
