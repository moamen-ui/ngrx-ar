# prefer-protected-state {#prefer-protected-state}

يُفضَّل أن تكون حالة (state) الـ SignalStore محمية (protected)

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تضمن هذه القاعدة أن تُدار تغييرات الحالة (state) داخل الـ SignalStore وحده، لمنع التعديلات غير المقصودة وتوضيح الجهة المسؤولة عن إجراء التغييرات.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const Store = signalStore({ protectedState: false }, withState({}));
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

```ts
const Store = signalStore(withState({}));
```

<ngrx-code-example>

```ts
const Store = signalStore({ protectedState: true }, withState({}));
```

</ngrx-code-example>
