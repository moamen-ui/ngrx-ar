# enforce-type-call {#enforce-type-call}

يجب استدعاء الدالة `type`.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تضمن هذه القاعدة استدعاء الدالة `type` من `@ngrx/signals` بصورة صحيحة عند استخدامها لتعريف الأنواع (types). ويجب استدعاؤها بالقوسين `()` بعد معامل (parameter) النوع الـ generic.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
import { type } from '@ngrx/signals';
const stateType = type<{ count: number }>;
```

</ngrx-code-example>

```ts
import { type as typeFn } from '@ngrx/signals';
const stateType = typeFn<{ count: number }>;
```

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

```ts
import { type } from '@ngrx/signals';
const stateType = type<{ count: number }>();
```

<ngrx-code-example>

```ts
import { type as typeFn } from '@ngrx/signals';
const stateType = typeFn<{ count: number; name: string }>();
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [توثيق SignalStore](guide/signals/signal-store)
