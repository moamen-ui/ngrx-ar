# prefer-effect-callback-in-block-statement {#prefer-effect-callback-in-block-statement}

الـ block statement أسهل في تشخيص المشكلات.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تفضّل هذه القاعدة أن يكون الـ callback الخاص بالـ effect عبارة عن block statement.
وهذا يسهّل تشخيص أخطاء الأنواع، كما في حالة عدم استيراد RxJS operator مثلًا.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  effectNOK = createEffect(() =>
    this.actions.pipe(
      ofType(detailsLoaded),
      concatMap(() => ...),
    )
  )
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  effectOK = createEffect(() => {
    return this.actions.pipe(
      ofType(detailsLoaded),
      concatMap(() => ...),
    )
  })
}
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- نقاش GitHub: https://github.com/ngrx/platform/issues/2192
