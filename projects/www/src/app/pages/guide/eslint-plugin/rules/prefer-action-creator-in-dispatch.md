# prefer-action-creator-in-dispatch {#prefer-action-creator-in-dispatch}

استخدام `action creator` داخل `dispatch` أفضل من استخدام `object` أو `Action` القديم.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
store$.dispatch(new CustomAction());

this.store$.dispatch(new AuthActions.Login({ type }));

this.store$.dispatch({ type: 'custom' });
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
store$.dispatch(action);

this.store$.dispatch(BookActions.load());

this.store$.dispatch(AuthActions.Login({ payload }));
```

</ngrx-code-example>
