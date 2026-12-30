# no-dispatch-in-effects {#no-dispatch-in-effects}

يجب ألا يستدعي الـ `Effect` الدالة `store.dispatch`.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يجب أن يعالج الـ effect الـ actions ويحوّلها إلى action واحد.
ويجب أن يكون كل effect واضحًا وموجزًا، وأن يكون مفهومًا ما الذي يؤثر فيه.
أما عمل dispatch لـ action من داخل الـ effect بدلًا من تحويله إلى action (أو إلى جانب ذلك) فقد يؤدي إلى أخطاء يصعب العثور عليها للغاية، ويُعدّ عمومًا ممارسة سيئة.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Effects {
  loadData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadData),
      exhaustMap(() =>
        this.dataService.getData().pipe(
          tap((response) => {
            // ⚠ dispatching another action from an effect
            if (response.condition) {
              this.store.dispatch(anotherAction());
            }
          }),
          map((response) => loadDataSuccess(response)),
          catchError((error) => of(loadDataError(error)))
        )
      )
    )
  );

  constructor(
    private readonly actions$: Actions,
    private readonly store: Store
  ) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Effects {
  loadData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadData),
      exhaustMap(() =>
        this.dataService.getData().pipe(
          map((response) => loadDataSuccess(response)),
          catchError((error) => of(loadDataError(error)))
        )
      )
    )
  );

  handleCondition$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadDataSuccess),
      filter((response) => response.condition),
      exhaustMap(() =>
        this.dataService.getOtherData().pipe(
          map((data) => anotherAction(data)),
          catchError((error) => of(handleConditionError(error)))
        )
      )
    )
  );

  constructor(private readonly actions$: Actions) {}
}
```

</ngrx-code-example>
