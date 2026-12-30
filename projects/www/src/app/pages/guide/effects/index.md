# @ngrx/effects {#ngrx-effects}

الـ Effects نموذج للـ side effects مبني على RxJS لـ [Store](guide/store). تستخدم الـ effects الـ streams لتوفير [مصادر جديدة](https://martinfowler.com/eaaDev/EventSourcing.html) للـ actions، من أجل تحديث الحالة (state) بناءً على تفاعلات خارجية مثل طلبات (requests) الشبكة ورسائل الـ web socket والأحداث (events) المرتبطة بالوقت.

## مقدمة {#introduction}

في تطبيق Angular قائم على الـ services، تتولى الـ components التفاعل مع الموارد الخارجية مباشرةً عبر الـ services. أما الـ effects فتوفّر طريقة للتفاعل مع تلك الـ services وعزلها عن الـ components. وفي الـ effects تعالج مهام مثل جلب البيانات، والمهام طويلة الأمد التي تنتج أحداثًا (events) متعددة، وغيرها من التفاعلات الخارجية التي لا تحتاج فيها الـ components إلى معرفة صريحة بها.

## المفاهيم الأساسية {#key-concepts}

- تعزل الـ effects الـ side effects عن الـ components، فتصبح الـ components _نقية_ أكثر، تكتفي باختيار الحالة (state) وعمل dispatch للـ actions.
- الـ effects هي services طويلة الأمد تستمع إلى observable يضم _كل_ action يُعمل له dispatch من [Store](guide/store).
- تصفّي الـ effects هذه الـ actions بحسب نوع الـ action الذي تهتم به، وذلك باستخدام operator.
- تنفّذ الـ effects مهامّ متزامنة (synchronous) أو غير متزامنة (asynchronous)، وتُرجع action جديدًا.

## التثبيت {#installation}

يمكنك العثور على تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/effects/install).

## المقارنة مع الـ side effects القائمة على الـ components {#comparison-with-component-based-side-effects}

في تطبيق قائم على الـ services، تتعامل الـ components مع البيانات عبر services كثيرة مختلفة تعرض البيانات من خلال خصائص (properties) ودوال. وقد تعتمد هذه الـ services على services أخرى تدير مجموعات أخرى من البيانات. وتستهلك الـ components هذه الـ services لتنفيذ المهام، فتتحمل الـ components مسؤوليات كثيرة.

تخيّل أن تطبيقك يدير أفلامًا. إليك component يجلب قائمة من الأفلام ويعرضها.

<ngrx-code-example header="movies-page.component.ts">

```ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  template: `
    <li *ngFor="let movie of movies">
      {{ movie.name }}
    </li>
  `,
  imports: [CommonModule],
})
export class MoviesPageComponent implements OnInit {
  private moviesService = inject(MoviesService);
  protected movies: Movie[] = [];

  ngOnInit() {
    this.movieService
      .getAll()
      .subscribe((movies) => (this.movies = movies));
  }
}
```

</ngrx-code-example>

ولديك أيضًا الـ service المقابل الذي يتولى جلب الأفلام.

<ngrx-code-example header="movies.service.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private http = inject(HttpClient);

  getAll(): Observable<Movie[]> {
    return this.http.get<Movie[]>('/movies');
  }
}
```

</ngrx-code-example>

للـ component مسؤوليات متعددة:

- إدارة _حالة_ (state) الأفلام.
- استخدام الـ service لتنفيذ _side effect_، أي الوصول إلى API خارجي لجلب الأفلام.
- تغيير _حالة_ الأفلام داخل الـ component.

حين تُستخدم `Effects` مع `Store`، تقل مسؤولية الـ component. ويزداد ذلك أهمية في التطبيقات الأكبر، لأن لديك عدة مصادر للبيانات، وعدة services لازمة لجلب هذه البيانات، وقد تعتمد services على services أخرى.

تعالج الـ effects البيانات والتفاعلات الخارجية، فتصبح الـ services أقل احتفاظًا بالحالة، وتقتصر على المهام المتعلقة بالتفاعلات الخارجية. لنعد الآن كتابة الـ component بحيث توضع بيانات الأفلام المشتركة في `Store`، وتتولى الـ effects جلب بيانات الأفلام.

<ngrx-code-example header="movies-page.component.ts">

```ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  template: `
    <div *ngFor="let movie of movies$ | async">
      {{ movie.name }}
    </div>
  `,
  imports: [CommonModule],
})
export class MoviesPageComponent implements OnInit {
  private store = inject(Store<{ movies: Movie[] }>);
  protected movies$ = this.store.select((state) => state.movies);

  ngOnInit() {
    this.store.dispatch({ type: '[Movies Page] Load Movies' });
  }
}
```

</ngrx-code-example>

ما زالت الأفلام تُجلب عبر `MoviesService`، لكن الـ component لم يعد معنيًا بكيفية جلب الأفلام وتحميلها. فمسؤوليته تقتصر على التصريح بـ _نيّته_ في تحميل الأفلام، واستخدام الـ selectors للوصول إلى بيانات قائمة الأفلام. أما النشاط غير المتزامن (asynchronous) لجلب الأفلام فيحدث في الـ effects. وهكذا يصبح الـ component أسهل في الاختبار وأقل مسؤولية عن البيانات التي يحتاج إليها.

## كتابة الـ effects {#writing-effects}

لعزل الـ side effects عن الـ component، يمكنك إنشاء NgRx effects تستمع إلى الأحداث (events) وتنفّذ المهام.

الـ effects أصناف (classes) من نوع service قابلة للحقن (injectable)، وتتكون من أجزاء مميزة:

- service قابل للحقن اسمه `Actions` يوفّر observable stream لـ _كل_ action يُعمل له dispatch _بعد_ أن تُحدَّث الحالة (state) بواسطة الـ reducers.
- تُرفق الـ metadata بالـ observable streams باستخدام الدالة `createEffect`. وتُستخدم الـ metadata لتسجيل الـ streams التي يُعمل لها subscribe في الـ store. ثم يُعمل dispatch في `Store` لأي action يُرجعه الـ effect stream.
- تُرشَّح الـ actions باستخدام [الـ operator `ofType`](guide/effects/operators#oftype) المخصص للاستخدام داخل الـ pipe. ويأخذ `ofType` نوعًا واحدًا أو أكثر من أنواع الـ actions وسائطَ (arguments) لتحديد الـ actions التي سيتصرف بناءً عليها.
- يُعمل subscribe للـ effects في الـ observable الخاص بـ `Store`.
- تُحقن الـ services في الـ effects للتفاعل مع الـ APIs الخارجية والتعامل مع الـ streams.

<ngrx-docs-alert type="help">

**ملاحظة:** منذ NgRx v15.2 لم تعد الأصناف لازمة لإنشاء الـ effects. اطّلع على المزيد عن الـ functional effects [هنا](#functional-effects).

</ngrx-docs-alert>

لنرَ `MoviesEffects` لنوضح كيف تعالج تحميل الأفلام في المثال أعلاه.

<ngrx-code-example header="movies.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY } from 'rxjs';
import { map, exhaustMap, catchError } from 'rxjs/operators';
import { MoviesService } from './movies.service';

@Injectable()
export class MoviesEffects {
  private actions$ = inject(Actions);
  private moviesService = inject(MoviesService);

  loadMovies$ = createEffect(() => {
    return this.actions$.pipe(
      ofType('[Movies Page] Load Movies'),
      exhaustMap(() =>
        this.moviesService.getAll().pipe(
          map((movies) => ({
            type: '[Movies API] Movies Loaded Success',
            payload: movies,
          })),
          catchError(() => EMPTY)
        )
      )
    );
  });
}
```

</ngrx-code-example>

يستمع الـ effect المسمّى `loadMovies$` إلى كل الـ actions التي يُعمل لها dispatch عبر الـ stream المسمّى `Actions`، لكنه لا يهتم إلا بالحدث `[Movies Page] Load Movies` باستخدام الـ operator `ofType`. ثم يُسطَّح الـ stream الخاص بالـ actions ويُحوَّل إلى observable جديد باستخدام الـ operator `exhaustMap`. وتُرجع `MoviesService#getAll()` observable يحوّل الأفلام إلى action جديد عند النجاح، ويُرجع حاليًا observable فارغًا عند حدوث خطأ. ثم يُعمل dispatch للـ action في `Store`، حيث يمكن للـ reducers معالجته عند الحاجة إلى تغيير الحالة. ومن المهم أيضًا [معالجة الأخطاء](#handling-errors) عند التعامل مع الـ observable streams حتى تواصل الـ effects عملها.

<ngrx-docs-alert type="inform">

**ملاحظة:** لا تقتصر الـ event streams على الـ actions التي يُعمل لها dispatch، بل يمكن أن تكون _أي_ observable ينتج actions جديدة، مثل الـ observables القادمة من Angular Router، والـ observables المنشأة من أحداث المتصفح، وغيرها من الـ observable streams.

</ngrx-docs-alert>

## معالجة الأخطاء {#handling-errors}

الـ effects مبنية على observable streams توفّرها RxJS. وهي مستمعات (listeners) إلى observable streams تستمر إلى أن يحدث خطأ أو اكتمال. ولكي تواصل الـ effects عملها عند حدوث خطأ في الـ observable أو اكتمال الـ observable stream، يجب أن تكون متداخلة (nested) داخل operator من نوع "التسطيح" (flattening)، مثل `mergeMap` و`concatMap` و`exhaustMap` و`switchMap`. يوضح المثال التالي كيف يعالج الـ effect المسمّى `loadMovies$` الأخطاء عند جلب الأفلام.

<ngrx-code-example header="movies.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError } from 'rxjs/operators';
import { MoviesService } from './movies.service';

@Injectable()
export class MoviesEffects {
  private actions$ = inject(Actions);
  private moviesService = inject(MoviesService);

  loadMovies$ = createEffect(() => {
    return this.actions$.pipe(
      ofType('[Movies Page] Load Movies'),
      exhaustMap(() =>
        this.moviesService.getAll().pipe(
          map((movies) => ({
            type: '[Movies API] Movies Loaded Success',
            payload: movies,
          })),
          catchError(() =>
            of({ type: '[Movies API] Movies Loaded Error' })
          )
        )
      )
    );
  });
}
```

</ngrx-code-example>

يُرجع الـ effect المسمّى `loadMovies$` observable جديدًا في حال حدوث خطأ أثناء جلب الأفلام. ويعالج الـ observable الداخلي أي أخطاء أو اكتمال، ويُرجع observable جديدًا حتى لا يموت الـ stream الخارجي. وما زلت تستخدم الـ operator `catchError` لمعالجة أحداث (events) الخطأ، لكنك تُرجع observable لـ action جديد يُعمل له dispatch إلى `Store`.

## الـ functional effects {#functional-effects}

تُنشأ الـ functional effects أيضًا باستخدام الدالة `createEffect`. وهي تتيح إنشاء effects خارج أصناف (classes) الـ effects.

لإنشاء functional effect، أضف الخيار `functional: true` إلى إعدادات الـ effect. ثم استخدم [الدالة `inject`](https://angular.dev/api/core/inject) لحقن الـ services في الـ effect.

<ngrx-code-example header="actors.effects.ts">

```ts
import { inject } from '@angular/core';
import { catchError, exhaustMap, map, of, tap } from 'rxjs';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { ActorsService } from './actors.service';
import { ActorsPageActions } from './actors-page.actions';
import { ActorsApiActions } from './actors-api.actions';

export const loadActors = createEffect(
  (
    actions$ = inject(Actions),
    actorsService = inject(ActorsService)
  ) => {
    return actions$.pipe(
      ofType(ActorsPageActions.opened),
      exhaustMap(() =>
        actorsService.getAll().pipe(
          map((actors) =>
            ActorsApiActions.actorsLoadedSuccess({ actors })
          ),
          catchError((error: { message: string }) =>
            of(
              ActorsApiActions.actorsLoadedFailure({
                errorMsg: error.message,
              })
            )
          )
        )
      )
    );
  },
  { functional: true }
);

export const displayErrorAlert = createEffect(
  () => {
    return inject(Actions).pipe(
      ofType(ActorsApiActions.actorsLoadedFailure),
      tap(({ errorMsg }) => alert(errorMsg))
    );
  },
  { functional: true, dispatch: false }
);
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

يُنصح بحقن كل الـ dependencies وسائطَ (arguments) لدالة (function) الـ effect لتسهيل الاختبار. لكن يمكن أيضًا حقن الـ dependencies داخل جسم دالة الـ effect. وفي هذه الحالة يجب استدعاء [الدالة `inject`](https://angular.dev/api/core/inject) داخل سياق متزامن (synchronous).

</ngrx-docs-alert>

## تسجيل الـ effects {#registering-effects}

تُسجَّل أصناف (classes) الـ effects والـ functional effects باستخدام الدالة `provideEffects`.

على مستوى الـ root، تُسجَّل الـ effects في المصفوفة (array) `providers` الخاصة بإعدادات التطبيق.

<ngrx-docs-alert type="inform">

تبدأ الـ effects عملها **فور** إنشاء نسختها، لتضمن أنها تستمع إلى كل الـ actions ذات الصلة في أبكر وقت ممكن.
ويُنصح **بعدم** استخدام الـ services المستخدمة في الـ effects على مستوى الـ root مع الـ services المستخدمة مع الـ token المسمّى `APP_INITIALIZER`.

</ngrx-docs-alert>

<ngrx-code-example header="main.ts">

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { AppComponent } from './app.component';
import { MoviesEffects } from './effects/movies.effects';
import * as actorsEffects from './effects/actors.effects';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(),
    provideEffects(MoviesEffects, actorsEffects),
  ],
});
```

</ngrx-code-example>

تُسجَّل الـ effects على مستوى الـ feature في المصفوفة `providers` الخاصة بإعدادات الـ route.
وتُستخدم الدالة `provideEffects()` نفسها لتسجيل الـ effects الخاصة بـ feature.

<ngrx-docs-alert type="inform">

لا يؤدي تسجيل صنف effects أكثر من مرة (مثلًا في features مختلفة محمّلة بطريقة lazy) إلى تشغيل الـ effects أكثر من مرة.

</ngrx-docs-alert>

<ngrx-code-example header="movie-routes.ts">

```ts
import { Route } from '@angular/router';
import { provideEffects } from '@ngrx/effects';

import { MoviesEffects } from './effects/movies.effects';
import * as actorsEffects from './effects/actors.effects';

export const routes: Route[] = [
  {
    path: 'movies',
    providers: [provideEffects(MoviesEffects, actorsEffects)],
  },
];
```

</ngrx-code-example>

### طريقة بديلة لتسجيل الـ effects {#alternative-way-of-registering-effects}

يمكنك توفير الـ effects على مستوى الـ root أو الـ feature باستخدام الـ provider المسمّى `USER_PROVIDED_EFFECTS`.

<ngrx-code-example>

```ts
providers: [
  MoviesEffects,
  {
    provide: USER_PROVIDED_EFFECTS,
    multi: true,
    useValue: [MoviesEffects],
  },
];
```

</ngrx-code-example>

## الاستعانة بالحالة {#incorporating-state}

إذا احتاج تنفيذ الـ effect إلى metadata إضافية غير `type` الخاص بالـ action الذي بدأه، فعلينا الاعتماد على الـ metadata الممرَّرة من الدالة `props` الخاصة بالـ action creator.

لنرَ مثالًا على action يبدأ طلب (request) تسجيل الدخول عبر effect مع metadata إضافية ممرَّرة:

<ngrx-code-example header="login-page.actions.ts">

```ts
import { createAction, props } from '@ngrx/store';
import { Credentials } from '../models/user';

export const login = createAction(
  '[Login Page] Login',
  props<{ credentials: Credentials }>()
);
```

</ngrx-code-example>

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

للـ action المسمّى `login` metadata إضافية هي `credentials`، تُمرَّر إلى service لتسجيل دخول المستخدم المعني إلى التطبيق.

لكن قد توجد حالات لا تتوفر فيها الـ metadata المطلوبة إلا من الحالة (state). وعند الحاجة إليها من الحالة، يمكن استخدام الـ operator المسمّى `withLatestFrom` من RxJS أو `concatLatestFrom` من @ngrx/operators لتوفيرها.

يوضح المثال التالي الـ effect المسمّى `addBookToCollectionSuccess$` وهو يعرض تنبيهًا مختلفًا بحسب عدد الكتب في حالة المجموعة (collection).

<ngrx-code-example header="collection.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Actions, ofType, createEffect } from '@ngrx/effects';
import { concatLatestFrom } from '@ngrx/operators';
import { tap } from 'rxjs/operators';
import { CollectionApiActions } from '../actions';
import * as fromBooks from '../reducers';

@Injectable()
export class CollectionEffects {
  private actions$ = inject(Actions);
  private store = inject(Store<fromBooks.State>);

  addBookToCollectionSuccess$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(CollectionApiActions.addBookSuccess),
        concatLatestFrom((_action) =>
          this.store.select(fromBooks.getCollectionBookIds)
        ),
        tap(([_action, bookCollection]) => {
          if (bookCollection.length === 1) {
            window.alert('Congrats on adding your first book!');
          } else {
            window.alert(
              'You have added book number ' + bookCollection.length
            );
          }
        })
      );
    },
    { dispatch: false }
  );
}
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

لأسباب تتعلق بالأداء، استخدم operator من نوع التسطيح مثل `concatLatestFrom` لمنع تشغيل الـ selector إلى أن يُعمل dispatch للـ action الصحيح.

</ngrx-docs-alert>

لمعرفة كيفية اختبار الـ effects التي تستعين بالحالة، انظر قسم [الـ effect الذي يستخدم الحالة](guide/effects/testing#effect-that-uses-state) في دليل الاختبار.

## استخدام مصادر observable أخرى للـ effects {#using-other-observable-sources-for-effects}

بما أن الـ effects مجرد مستهلكة لـ observables، فيمكن استخدامها دون actions ودون الـ operator `ofType`. ويفيد هذا في الـ effects التي لا تحتاج إلى الاستماع إلى actions محددة، بل إلى مصدر observable آخر.

فمثلًا، لنفترض أننا نريد تتبع أحداث (events) النقر وإرسال هذه البيانات إلى خادم (server) المراقبة لدينا. يمكن ذلك بإنشاء effect يستمع إلى الحدث `click` على `document` ويرسل بيانات الحدث إلى الخادم.

<ngrx-code-example header="user-activity.effects.ts">

```ts
import { Injectable, inject } from '@angular/core';
import { Observable, fromEvent } from 'rxjs';
import { concatMap } from 'rxjs/operators';
import { createEffect } from '@ngrx/effects';

import { UserActivityService } from '../services/user-activity.service';

@Injectable()
export class UserActivityEffects {
  private userActivityService = inject(UserActivityService);

  trackUserActivity$ = createEffect(
    () => {
      return fromEvent(document, 'click').pipe(
        concatMap((event) =>
          this.userActivityService.trackUserActivity(event)
        )
      );
    },
    { dispatch: false }
  );
}
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

يتوفر مثال على `@ngrx/effects` في التطبيقات المبنية على الـ modules عبر [الرابط التالي](https://v17.ngrx.io/guide/effects).

</ngrx-docs-alert>
