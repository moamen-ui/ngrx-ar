# دورة الحياة {#lifecycle}

### ROOT_EFFECTS_INIT {#root_effects_init}

بعد إضافة كل الـ root effects، يعمل الـ root effect dispatch لـ action اسمه `ROOT_EFFECTS_INIT`.
يمكنك اعتبار هذا الـ action بمثابة lifecycle hook، تستخدمه لتنفيذ شيفرة بعد إضافة كل الـ root effects.

<ngrx-code-example header="init.effects.ts">

```ts
init$ = createEffect(() => {
  return this.actions$.pipe(
    ofType(ROOT_EFFECTS_INIT),
    map(action => ...)
  );
});
```

</ngrx-code-example>

## الـ metadata الخاص بالـ effect {#effect-metadata}

### الـ effects التي لا تعمل dispatch {#non-dispatching-effects}

أحيانًا لا تريد أن يعمل الـ effect dispatch لـ action، كأن تريد فقط تسجيل معلومة أو الانتقال إلى صفحة بناءً على action وارد. لكن إذا لم يعمل الـ effect dispatch لـ action آخر، فسيتعطل المتصفح، لأن الـ effect يعمل subscribe إلى الـ action نفسه ويعمل له dispatch في الوقت نفسه، فتنشأ حلقة لا نهائية. ولمنع ذلك، أضف `{ dispatch: false }` وسيطًا (argument) ثانيًا للدالة `createEffect`.

الاستخدام:

<ngrx-code-example header="log.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect } from '@ngrx/effects';
import { tap } from 'rxjs/operators';

@Injectable()
export class LogEffects {
  private actions$ = inject(Actions);

  logActions$ = createEffect(
    () => {
      return this.actions$.pipe(tap((action) => console.log(action)));
    },
    { dispatch: false }
  );
}
```

</ngrx-code-example>

### إعادة الـ subscribe عند الخطأ {#resubscribe-on-error}

بدءًا من الإصدار 8، عندما يحدث خطأ في الـ stream الرئيسي للـ effect،
يُبلَّغ عنه عبر `ErrorHandler` الخاص بـ Angular، ويعمل الـ effect المصدر
**تلقائيًا** subscribe من جديد (بدل أن يكتمل)، فيستمر في
الاستماع إلى كل الـ actions التي يُعمل لها dispatch. وافتراضيًا يُعاد عمل الـ subscribe للـ effects حتى
10 أخطاء.

الأصل أن يعالج المستخدمون الأخطاء بأنفسهم. لكن في الحالات التي فاتتهم فيها بعض الأخطاء،
يوفّر هذا السلوك الجديد شبكة أمان إضافية.

وفي بعض الحالات التي تُستخدم فيها operators معينة من RxJS، قد يعطي السلوك الجديد
نتائج غير متوقعة. فمثلًا، إذا كان الـ operator `startWith` داخل
الـ pipe الخاص بالـ effect، فسيُنفَّذ مرة أخرى.

لتعطيل إعادة الـ subscribe، أضف `{useEffectsErrorHandler: false}` إلى
الـ metadata الخاص بـ `createEffect`، أي الوسيط (argument) الثاني.

<ngrx-code-example header="disable-resubscribe.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Actions, ofType, createEffect } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { LoginPageActions, AuthApiActions } from '../actions';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);

  logins$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(LoginPageActions.login),
        exhaustMap((action) =>
          this.authService.login(action.credentials).pipe(
            map((user) => AuthApiActions.loginSuccess({ user })),
            catchError((error) =>
              of(AuthApiActions.loginFailure({ error }))
            )
          )
        )
        // Errors are handled and it is safe to disable resubscription
      );
    },
    { useEffectsErrorHandler: false }
  );
}
```

</ngrx-code-example>

### تخصيص معالج أخطاء الـ effects {#customizing-the-effects-error-handler}

يمكن تخصيص سلوك المعالج الافتراضي لإعادة الـ subscribe
بتوفير معالج مخصص عبر الـ injection token `EFFECTS_ERROR_HANDLER`.

يتيح لك هذا تحديد سلوك مخصص، مثل إعادة المحاولة عند أخطاء معينة
"قابلة لإعادة المحاولة" فقط، أو تغيير الحد الأقصى لعدد المحاولات (وهو
10 افتراضيًا).

<ngrx-code-example header="customise-error-handler.effects.ts">

```ts
import { ErrorHandler, NgModule } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { retryWhen, mergeMap } from 'rxjs/operators';
import { Action } from '@ngrx/store';
import { EffectsModule, EFFECTS_ERROR_HANDLER } from '@ngrx/effects';
import { MoviesEffects } from './effects/movies.effects';
import {
  CustomErrorHandler,
  isRetryable,
} from '../custom-error-handler';

export function effectResubscriptionHandler<T extends Action>(
  observable$: Observable<T>,
  errorHandler?: CustomErrorHandler
): Observable<T> {
  return observable$.pipe(
    retryWhen((errors) =>
      errors.pipe(
        mergeMap((e) => {
          if (isRetryable(e)) {
            return errorHandler.handleRetryableError(e);
          }

          errorHandler.handleError(e);
          return throwError(() => e);
        })
      )
    )
  );
}

bootstrapApplication(AppComponent, {
  providers: [
    {
      provide: EFFECTS_ERROR_HANDLER,
      useValue: effectResubscriptionHandler,
    },
    {
      provide: ErrorHandler,
      useClass: CustomErrorHandler,
    },
  ],
});
```

</ngrx-code-example>

## التحكم في الـ effects {#controlling-effects}

### OnInitEffects {#oniniteffects}

نفّذ هذه الواجهة (interface) ليعمل الـ effect dispatch لـ action مخصص بعد إضافته.
ويمكنك الاستماع إلى هذا الـ action في بقية التطبيق لتنفيذ شيء ما بعد تسجيل الـ effect.

الاستخدام:

<ngrx-code-example header="user.effects.ts">

```ts
class UserEffects implements OnInitEffects {
  ngrxOnInitEffects(): Action {
    return { type: '[UserEffects]: Init' };
  }
}
```

</ngrx-code-example>

### OnRunEffects {#onruneffects}

افتراضيًا تُدمج الـ effects ويُعمل لها subscribe في الـ store. نفّذ الواجهة `OnRunEffects` للتحكم في دورة حياة (lifecycle) الـ effects بعد تحديدها.

الاستخدام:

<ngrx-code-example header="user.effects.ts">

```ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { exhaustMap, takeUntil, tap } from 'rxjs/operators';
import {
  Actions,
  OnRunEffects,
  EffectNotification,
  ofType,
  createEffect,
} from '@ngrx/effects';

@Injectable()
export class UserEffects implements OnRunEffects {
  private actions$ = inject(Actions);

  updateUser$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType('UPDATE_USER'),
        tap((action) => {
          console.log(action);
        })
      );
    },
    { dispatch: false }
  );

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

### تعريف الـ effects بمعرّف فريد {#identify-effects-uniquely}

افتراضيًا يُسجَّل كل صنف (class) من الـ effects مرة واحدة مهما تكرر تحميله.
وبتنفيذ هذه الواجهة (interface) تحدد معرّفًا فريدًا يتيح تسجيل نسخة من صنف الـ effects أكثر من مرة.

الاستخدام:

<ngrx-code-example header="user.effects.ts">

```ts
class EffectWithIdentifier implements OnIdentifyEffects {
  constructor(private effectIdentifier: string) {}

  ngrxOnIdentifyEffects() {
    return this.effectIdentifier;
  }
}
```

</ngrx-code-example>
