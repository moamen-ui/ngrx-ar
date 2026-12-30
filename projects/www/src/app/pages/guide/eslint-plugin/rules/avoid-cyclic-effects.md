# avoid-cyclic-effects {#avoid-cyclic-effects}

تجنّب الـ effects التي تُعيد إصدار الـ actions التي رشّحتها.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: نعم
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تمنع هذه القاعدة عمل dispatch للـ action نفسه الذي جرى ترشيحه داخل الـ effect، لأن ذلك يسبب حلقة لا نهائية.
أما الـ effects المضبوطة بالخيار `dispatch: false` فتُتجاهل.

وفي الحالات النادرة التي تحتاج فيها إلى إعادة عمل dispatch للـ action نفسه، يمكنك تعطيل هذه القاعدة.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  details$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromCustomers.pageLoaded),
      map(() => fromCustomers.pageLoaded())
    )
  );

  constructor(private actions$: Actions) {}
}

class Effect {
  details$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromCustomers.pageLoaded),
      tap(() => alert('Customers loaded'))
    )
  );

  constructor(private actions$: Actions) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  details$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromCustomers.pageLoaded),
      map(() => fromCustomers.pageLoadedSuccess())
    )
  );

  constructor(private actions$: Actions) {}
}

class Effect {
  details$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(fromCustomers.pageLoaded),
        tap(() => alert('Customers loaded'))
      ),
    { dispatch: false }
  );

  constructor(private actions$: Actions) {}
}
```

</ngrx-code-example>
