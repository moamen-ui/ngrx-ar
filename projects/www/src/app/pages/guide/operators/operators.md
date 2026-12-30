# الـ Operators {#operators}

توفّر مكتبة operators عددًا من الـ operators المفيدة التي تُستخدم كثيرًا
عند إدارة الحالة (state) والـ side effects.

## `concatLatestFrom` {#concatlatestfrom}

يعمل الـ operator `concatLatestFrom` بطريقة مشابهة لـ `withLatestFrom` مع فرق مهم واحد: فهو يقيّم الـ observable factory المُمرَّر إليه تقييمًا lazy.

وهذا يتيح لك استخدام قيمة المصدر عند اختيار مصادر إضافية لضمّها.

وبما أن الـ factory لا يُنفَّذ إلا عند الحاجة إليه، فإنه يخفف أيضًا من أثر إنشاء بعض أنواع الـ observables على الأداء.

فمثلًا، عند اختيار بيانات من الـ store بـ `store.select`، يمنع `concatLatestFrom`
تقييم الـ selector إلى أن يُصدر المصدر قيمة.

يأخذ الـ operator `concatLatestFrom` دالة (function) هي observable factory تُرجع مصفوفة (array) من الـ observables أو observable واحدًا.

<ngrx-docs-alert type="help">

نُقل الـ operator `concatLatestFrom` من `@ngrx/effects` إلى `@ngrx/operators`. وإذا كنت تبحث عن التوثيق الأقدم (قبل v18)، فانظر [توثيق v17](https://v17.ngrx.io/guide/effects/operators#concatlatestfrom).

</ngrx-docs-alert>

<ngrx-code-example header="router-effects.ts">

```ts
import { Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';

import { map, tap } from 'rxjs';

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { routerNavigatedAction } from '@ngrx/router-store';
import { concatLatestFrom } from '@ngrx/operators';

import { selectRouteData } from './router-selectors';

@Injectable()
export class RouterEffects {
  readonly #actions$ = inject(Actions);
  readonly #store = inject(Store);
  readonly #titleService = inject(Title);

  updateTitle$ = createEffect(
    () =>
      this.#actions$.pipe(
        ofType(routerNavigatedAction),
        concatLatestFrom(() => this.#store.select(selectRouteData)),
        map(([, data]) => `Book Collection - ${data['title']}`),
        tap((title) => this.#titleService.setTitle(title))
      ),
    { dispatch: false }
  );
}
```

</ngrx-code-example>

## tapResponse {#tapresponse}

من الطرق السهلة لمعالجة الاستجابة (response) من observable بأمان ودون boilerplate إضافي هي استخدام الـ operator `tapResponse`. فهو يفرض معالجة حالة الخطأ، ويضمن أن يظل الـ effect يعمل إذا حدث خطأ. وهو في جوهره غلاف بسيط حول اثنين من الـ operators:

- `tap` الذي يعالج حالتي النجاح والخطأ.
- `catchError(() => EMPTY)` الذي يضمن استمرار عمل الـ effect بعد الخطأ.

<ngrx-docs-alert type="help">

نُقل الـ operator `tapResponse` من `@ngrx/component-store` إلى `@ngrx/operators`. وإذا كنت تبحث عن التوثيق الأقدم (قبل v18)، فانظر [توثيق v17](https://v17.ngrx.io/guide/component-store/effect#tapresponse).

</ngrx-docs-alert>

<ngrx-code-example header="movies-store.ts">

```ts
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
// ... other imports

@Injectable()
export class MoviesStore {
  // ... other store members

  readonly loadMovie = rxMethod<string>(
    pipe(
      // 👇 Handle race condition with the proper choice of the flattening operator.
      switchMap(() =>
        this.moviesService.getMovie(id).pipe(
          //👇 Act on the result within inner pipe.
          tapResponse({
            next: (movie) => this.addMovie(movie),
            error: (error: HttpErrorResponse) => this.logError(error),
          })
        )
      )
    )
  );
}
```

</ngrx-code-example>

إضافةً إلى الـ callbacks الخاصة بـ `next` و`error`، يتيح `tapResponse` تمرير callbacks لـ `complete` أو `finalize` أو لكليهما:

<ngrx-code-example header="movies-store.ts">

```ts
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
// ... other imports

@Injectable()
export class MoviesStore {
  // ... other store members

  readonly loadMoviesByQuery = rxMethod<string>(
    pipe(
      tap(() => this.isLoading.set(true),
      switchMap((query) =>
        this.moviesService.getMoviesByQuery(query).pipe(
          tapResponse({
            next: (movies) => this.movies.set(movies),
            error: (error: HttpErrorResponse) => this.logError(error),
            finalize: () => this.isLoading.set(false),
          })
        )
      )
    )
  );
}
```

</ngrx-code-example>

## mapResponse {#mapresponse}

يفيد الـ operator `mapResponse` خاصةً عندما تحتاج إلى تحويل البيانات ومعالجة الأخطاء المحتملة بأقل قدر من الـ boilerplate.

في المثال التالي نستخدم `mapResponse` داخل effect في NgRx لمعالجة تحميل الأفلام من API. ويوضح المثال كيف تُحوَّل استجابات (responses) الـ API الناجحة إلى action يدل على النجاح، وكيف تُعالَج الأخطاء بعمل dispatch لـ action الخطأ.

<ngrx-code-example header="movies-effects.ts">

```ts
import { createEffect } from '@ngrx/effects';
import { mapResponse } from '@ngrx/operators';
// ...other imports

export const loadMovies = createEffect(
  (
    actions$ = inject(Actions),
    moviesService = inject(MoviesService)
  ) => {
    return actions$.pipe(
      ofType(MoviesPageActions.opened),
      exhaustMap(() =>
        moviesService.getAll().pipe(
          mapResponse({
            next: (movies) =>
              MoviesApiActions.moviesLoadedSuccess({ movies }),
            error: (error: { message: string }) =>
              MoviesApiActions.moviesLoadedFailure({
                errorMsg: error.message,
              }),
          })
        )
      )
    );
  },
  { functional: true }
);
```

</ngrx-code-example>
