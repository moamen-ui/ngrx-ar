# signal-state-no-arrays-at-root-level {#signal-state-no-arrays-at-root-level}

يجب أن تقبل الدالة signalState سجلًا (record) أو قاموسًا (dictionary) كوسيط (argument) إدخال.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: نعم
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تضمن هذه القاعدة ألا يقبل SignalState نوع مصفوفة (array) في المستوى الأعلى (root).

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const store = withState({ foo: 'bar' });

const store = withState({ arrayAsProperty: ['foo', 'bar'] });

const initialState = {};
const store = signalStore(withState(initialState));
```

</ngrx-code-example>

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const store = withState([1, 2, 3]);

const store = withState([{ foo: 'bar' }]);

const store = withState<string[]>([]);

const initialState = [];
const store = withState(initialState);
```

</ngrx-code-example>
