# prefer-concat-latest-from {#prefer-concat-latest-from}

استخدم `concatLatestFrom` بدلًا من `withLatestFrom` لمنع تنفيذ الـ selector حتى عمل dispatch للـ `Action` الصحيح.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: نعم

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يضمن استخدام `concatLatestFrom` (نسخة lazy من `withLatestFrom`) أن يُستدعى الـ selector فقط عندما يستقبل الـ effect الـ action.
وذلك بخلاف `withLatestFrom` الذي يعمل subscribe فورًا، سواء جرى عمل dispatch للـ action بعد أم لا. وإذا لم تكن الحالة (state) التي يستخدمها الـ selector قد هُيّئت بعد، فقد تحصل على خطأ غير متوقع.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  detail$ = createEffect(() => {
    return this.actions.pipe(
      ofType(ProductDetailPage.loaded),
      // ⚠
      withLatestFrom(this.store.select(selectProducts)),
      mergeMap(([action, products]) => {
        ...
      })
    )
  })
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  detail$ = createEffect(() => {
    return this.actions.pipe(
      ofType(ProductDetailPage.loaded),
      concatLatestFrom(() => this.store.select(selectProducts)),
      mergeMap(([action, products]) => {
        ...
      })
    )
  })
}
```

</ngrx-code-example>

## إعداد القاعدة {#rule-config}

لضبط هذه القاعدة يمكنك استخدام الخيار `strict`.
والقيمة الافتراضية هي `false`.

للإبلاغ دائمًا عن استخدامات `withLatestFrom` استخدم:

```json
"rules": {
  "@ngrx/prefer-concat-latest-from": ["warn", { "strict": true }]
}
```

وللإبلاغ فقط عن استخدامات `withLatestFrom` الضرورية استخدم:

```json
"rules": {
  "@ngrx/prefer-concat-latest-from": ["warn", { "strict": false }]
}
```

## للاستزادة {#further-reading}

- [`concatLatestFrom` API](api/operators/concatLatestFrom)
- [الاستعانة بالحالة](guide/effects#incorporating-state)
