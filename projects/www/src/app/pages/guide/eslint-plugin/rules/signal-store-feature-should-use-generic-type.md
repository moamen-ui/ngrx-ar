# signal-store-feature-should-use-generic-type {#signal-store-feature-should-use-generic-type}

يجب أن يعرّف الـ feature المخصص في SignalStore والذي يقبل مُدخلًا نوعًا generic.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تضمن هذه القاعدة أن يستخدم الـ feature في SignalStore نوعًا generic لتعريف الـ feature state.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
const withY = () =>
  signalStoreFeature({ state: type<{ y: number }>() }, withState({}));
```

</ngrx-code-example>

```ts
const withY = () => {
  return signalStoreFeature(
    type<{ state: { y: number } }>(),
    withState({})
  );
};
```

```ts
function withY() {
  return signalStoreFeature(
    type<{ state: { y: number } }>(),
    withState({})
  );
}
```

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

```ts
const withY = <Y>() =>
  signalStoreFeature({ state: type<{ y: Y }>() }, withState({}));
```

```ts
const withY = <_>() => {
  return signalStoreFeature(
    type<{ state: { y: number } }>(),
    withState({})
  );
};
```

<ngrx-code-example>

```ts
function withY<_>() {
  return signalStoreFeature(
    { state: type<{ y: Y }>() },
    withState({})
  );
}
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [مشكلات TypeScript المعروفة مع الـ features المخصصة في الـ store](guide/signals/signal-store/custom-store-features#known-typescript-issues)
