# الـ operators في Effects {#effects-operators}

توفّر NgRx ضمن مكتبة `Effects` بعض الـ operators المفيدة التي تُستخدم
كثيرًا.

## `ofType` {#oftype}

يرشّح الـ operator `ofType` الـ stream الخاص بالـ actions بحسب قيم نصية
(تمثّل `type` الخاص بالـ actions) أو بحسب الـ action creators.

يجب تحديد الـ generic الخاص بـ `Actions<TypeUnion>` حتى يعمل استنتاج الأنواع (type inference)
بصورة صحيحة مع القيم النصية. أما الـ action creators المبنية على
الدالة `createAction` فلا تخضع لهذا القيد.

يقبل الـ operator `ofType` حتى 5 وسائط (arguments) مع استنتاج صحيح للأنواع. ويمكنه
قبول أكثر من ذلك، لكن النوع سيُستنتج حينها على أنه الواجهة (interface) `Action`.

<ngrx-code-example header="auth.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Actions, ofType, createEffect } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { LoginPageActions, AuthApiActions } from '../actions';
import { Credentials } from '../models/user';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);

  login$ = createEffect(() => {
    return this.actions$.pipe(
      // Filters by Action Creator 'login'
      ofType(LoginPageActions.login),
      exhaustMap((action) =>
        this.authService.login(action.credentials).pipe(
          map((user) => AuthApiActions.loginSuccess({ user })),
          catchError((error) =>
            of(AuthApiActions.loginFailure({ error }))
          )
        )
      )
    );
  });
}
```

</ngrx-code-example>
