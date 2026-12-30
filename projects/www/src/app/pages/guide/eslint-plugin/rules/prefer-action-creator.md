# prefer-action-creator {#prefer-action-creator}

استخدام `action creator` أفضل من استخدام `Action class`.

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
class Test implements Action {
  type = '[Customer Page] Load Customer';
}

class Test implements ngrx.Action {
  readonly type = ActionTypes.success;

  constructor(readonly payload: Payload) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const loadUser = createAction('[User Page] Load User');

class Test {
  type = '[Customer Page] Load Customer';
}

class Test implements Action {
  member = '[Customer Page] Load Customer';
}
```

</ngrx-code-example>
