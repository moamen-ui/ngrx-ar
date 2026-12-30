# use-effects-lifecycle-interface {#use-effects-lifecycle-interface}

تتأكد من أن الأصناف (classes) تطبّق واجهات دورة الحياة (lifecycle) المقابلة لدوال (functions) دورة الحياة المصرّح عنها.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

إذا كان الصنف (class) يستخدم lifecycle hook خاصًا بالـ effects، فيجب أن يطبّق الواجهة (interface) المقابلة له.
ويمنع ذلك الأخطاء الإملائية في التوقيع، ويجعل الشيفرة أكثر أمانًا إذا تغيّر التوقيع مستقبلًا.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
class Effect {
  ngrxOnInitEffects(): Action {
    return { type: '[Effect] Init' };
  }
}
```

</ngrx-code-example>

```ts
class Effect {
  constructor(private actions$: Actions) {}

  ngrxOnRunEffects(resolvedEffects$: Observable<EffectNotification>) {
    return this.actions$.pipe(
      ofType('LOGGED_IN'),
      exhaustMap(() =>
        resolvedEffects$.pipe(
          takeUntil(this.actions$.pipe(ofType('LOGGED_OUT')))
        )
      )
    );
  }
}
```

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

```ts
import { OnInitEffects } from '@ngrx/effects';

class Effect implements OnInitEffects {
  ngrxOnInitEffects(): Action {
    return { type: '[Effect] Init' };
  }
}
```

<ngrx-code-example>

```ts
import { OnRunEffects } from '@ngrx/effects';

class Effect implements OnRunEffects {
  constructor(private actions$: Actions) {}
  ngrxOnRunEffects(resolvedEffects$: Observable<EffectNotification>) {
    return this.actions$.pipe(
      ofType('LOGGED_IN'),
      exhaustMap(() =>
        resolvedEffects$.pipe(
          takeUntil(this.actions$.pipe(ofType('LOGGED_OUT')))
        )
      )
    );
  }
}
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [توثيق دورة حياة الـ effects](guide/effects/lifecycle#controlling-effects)
