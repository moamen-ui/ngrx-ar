# no-multiple-actions-in-effects {#no-multiple-actions-in-effects}

يجب ألا يُرجع الـ `Effect` عدة actions.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: نعم
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يجب أن يحوّل الـ effect حدثًا (event) واحدًا (action) إلى action آخر واحد.
وقد يؤدي الـ action إلى تشغيل عدة effects أخرى، أو إلى تغييرات متعددة في الـ reducer، وفي هذه الحالة قد يميل المطوّر إلى تحويل الـ effect إلى عدة actions. والأسلوب الأوضح هو عمل dispatch لـ action واحد «جامع» يصف ما حدث (حدثًا فريدًا) بدلًا من عدة actions.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Effects {
  loadEmployeeList$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(componentLoaded),
      exhaustMap(() =>
        this.dataService.loadEmployeeList().pipe(
          switchMap((response) => [
            loadEmployeeListSuccess(response),
            loadCompanyList(),
            cleanData(),
          ]),
          catchError((error) => loadEmployeeListError(error))
        )
      )
    );
  });

  loadCompanyList$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(loadCompanyList)
      // handle loadCompanyList
    );
  });

  cleanData$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(cleanData)
      // handle cleanData
    );
  });

  constructor(private readonly actions$: Actions) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
// in effect:
export class Effects {
  loadEmployeeList$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(componentLoaded),
      exhaustMap(() =>
        this.dataService.loadEmployeeList().pipe(
          map((response) => loadEmployeeListSuccess(response)),
          catchError((error) => loadEmployeeListError(error))
        )
      )
    );
  });

  // use the one dispatched action

  loadCompanyList$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(loadEmployeeListSuccess)
      // handle loadCompanyList
    );
  });

  //use the one dispatched action

  cleanData$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(loadEmployeeListSuccess)
      // handle cleanData
    );
  });

  constructor(private readonly actions$: Actions) {}
}
```

</ngrx-code-example>
