# no-store-subscription {#no-store-subscription}

يُفضَّل استخدام الـ pipe `async` على عمل subscribe في الـ `store`.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تمنع هذه القاعدة عمل subscribe يدويًا في الـ store، وهو ما قد يؤدي إلى تسرّب الذاكرة إن لم يُلغَ الـ subscription بصورة صحيحة. ويُوصى باستخدام الـ pipe `async` لأن Angular يتولى الـ subscription وإلغاءه تلقائيًا، فتبقى شيفرة الـ component أنظف ويُمنع تسرّب الذاكرة.

### لماذا نتجنّب الـ subscriptions في الـ store؟ {#why-avoid-store-subscriptions?}

⚠️ **مشكلات الـ subscription اليدوي في الـ store:**

- ينشئ subscription يدويًا يجب إلغاؤه صراحةً (مثل استخدام `takeUntil` أو `async` أو `destroyRef`)، وإلا استمر بعد انتهاء دورة حياة (lifecycle) الـ component فيتسبب في تسرّب الذاكرة
  ولا يُشغّل الـ change detection في وضع zoneless. وعلى المستخدمين ضمان ذلك بوسيلة أخرى.

✅ **فوائد استخدام الـ pipe `async`:**

- لا حاجة إلى إدارة الـ subscription يدويًا: يتولى الـ pipe `async` في Angular عمل الـ subscribe وإلغاءه تلقائيًا
- يجعل الـ component أكثر تصريحية (declarative)

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

1. عمل subscribe في الـ store للحصول على بيانات من selector

<ngrx-code-example>

```ts
ngOnInit() {
  this.store.select(selectedProduct).subscribe(product => {
    this.product = product;
  })
}
```

</ngrx-code-example>

2. عمل subscribe في الـ store لتنفيذ side effects

<ngrx-code-example>

```ts
ngOnInit() {
  this.subscription = this.store
    .select(selectAuthenticatedUserState)
    .subscribe(state => {
      this.busy = state.busy;
      if (state.authenticated) {
        this.router.navigateByUrl('/');
      }
    });
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

1. استخدام الـ pipe `async` للحصول على بيانات من selector

<ngrx-code-example>

```ts
// in code
selectedProduct$ = this.store.select(selectedProduct);

// in the template
<product-details [product]="selectedProduct$ | async"></product-details>
```

</ngrx-code-example>

2. فكّر في استخدام effect للتعامل مع الـ side effects

<ngrx-code-example>

```ts
redirectIfAuthenticated$ = createEffect(
  () => {
    return this.store.select(selectAuthenticatedUserState).pipe(
      filter((state) => state.authenticated),
      tap(() => {
        this.router.navigateByUrl('/');
      })
    );
  },
  { dispatch: false }
);
```

</ngrx-code-example>
