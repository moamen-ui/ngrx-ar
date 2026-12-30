<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة المحلية في Angular.
ومع أن الـ ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# قراءة الحالة {#reading-state}

## الدالة `select` {#select-method}

تُقرأ الحالة (state) بالدالة `select`، وهي تستقبل projector يصف كيف تُسترجع الحالة و/أو تُحوَّل.
تُصدر الـ selectors قيمًا جديدة عندما "تتغير" تلك القيم، أي حين تختلف القيمة الجديدة عن السابقة عند المقارنة.

ومن فوائد الـ selectors في الأداء أيضًا أنها "مشتركة" (shared): فهي تبثّ القيمة نفسها إلى كل من يعمل لها subscribe.

<ngrx-code-example header="movies.store.ts">

```ts
export interface MoviesState {
  movies: Movie[];
}

@Injectable()
export class MoviesStore extends ComponentStore<MoviesState> {
  constructor() {
    super({ movies: [] });
  }

  readonly movies$: Observable<Movie[]> = this.select(
    (state) => state.movies
  );
}
```

</ngrx-code-example>

<ngrx-code-example header="movies-page.component.ts">

```ts
@Component({
  template: `
    <li *ngFor="let movie of movies$ | async">
      {{ movie.name }}
    </li>
  `,
  providers: [MoviesStore],
})
export class MoviesPageComponent {
  movies$ = this.moviesStore.movies$;

  constructor(private readonly moviesStore: MoviesStore) {}
}
```

</ngrx-code-example>

## دمج الـ selectors {#combining-selectors}

يمكن استخدام الـ selectors لدمج selectors أخرى أو observables.

<ngrx-code-example header="movies.store.ts">

```ts
export interface MoviesState {
  movies: Movie[];
  userPreferredMoviesIds: string[];
}

@Injectable()
export class MoviesStore extends ComponentStore<MoviesState> {
  constructor() {
    super({ movies: [], userPreferredMoviesIds: [] });
  }

  readonly movies$ = this.select((state) => state.movies);
  readonly userPreferredMovieIds$ = this.select(
    (state) => state.userPreferredMoviesIds
  );

  readonly userPreferredMovies$ = this.select(
    this.movies$,
    this.userPreferredMovieIds$,
    (movies, ids) => movies.filter((movie) => ids.includes(movie.id))
  );
}
```

</ngrx-code-example>

## إنشاء view model {#creating-a-view-model}

يُوصى بإنشاء الـ view models لتجميع عدة streams في API نظيف تقدّمه إلى الـ template الخاص بالـ component.
تقبل الدالة `select` كائنًا (object) من الـ observables مُدخلًا، وتُرجع observable لكائن القيم مُخرجًا. ويمكن كتابة الـ view models بالطريقة التالية:

<ngrx-code-example header="movies.store.ts">

```ts
private readonly vm$ = this.select({
    movies: this.movies$,
    userPreferredMovieIds: this.userPreferredMovieIds$,
    userPreferredMovies: this.userPreferredMovies$
  });
```

</ngrx-code-example>

## عمل debounce للـ selectors {#debounce-selectors}

الـ selectors متزامنة (synchronous) افتراضيًا، أي أنها تُصدر القيمة فور عمل subscribe لها، ومع كل تغيّر في الحالة (state).
وأحيانًا يكون السلوك المفضّل هو الانتظار (أو عمل debounce) حتى "تستقر" الحالة، أي حتى تقع كل التغييرات داخل الـ microtask الحالي،
ثم تُصدر القيمة النهائية فقط.
وفي حالات كثيرة يكون هذا أفضل أسلوب من حيث الأداء لقراءة البيانات من الـ ComponentStore، لكن سلوكه قد يكون مفاجئًا أحيانًا لأنه لا يُصدر القيمة إلا لاحقًا.
وهذا يجعل اختبار هذه الـ selectors أصعب.

يُضاف الـ debounce إلى الـ selector بتمرير `{debounce: true}` وسيطًا (argument) أخيرًا.

<ngrx-code-example header="movies.store.ts">

```ts
@Injectable()
export class MoviesStore extends ComponentStore<MoviesState> {
  constructor(private movieService: MovieService) {
    super({ movies: [], moviesPerPage: 10, currentPageIndex: 0 });

    // 👇 effect is triggered whenever debounced data is changed
    this.fetchMovies(this.fetchMoviesData$);
  }

  // Updates how many movies per page should be displayed
  readonly updateMoviesPerPage = this.updater(
    (state, moviesPerPage: number) => ({
      ...state,
      moviesPerPage, // updates with new value
    })
  );

  // Updates which page of movies that the user is currently on
  readonly updateCurrentPageIndex = this.updater(
    (state, currentPageIndex: number) => ({
      ...state,
      currentPageIndex, // updates with new page index
    })
  );

  readonly moviesPerPage$ = this.select(
    (state) => state.moviesPerPage
  );

  readonly currentPageIndex$ = this.select(
    (state) => state.currentPageIndex
  );

  private readonly fetchMoviesData$ = this.select(
    {
      moviesPerPage: this.moviesPerPage$,
      currentPageIndex: this.currentPageIndex$,
    },
    { debounce: true } // 👈 setting this selector to debounce
  );

  private readonly fetchMovies = this.effect(
    (
      moviePageData$: Observable<{
        moviesPerPage: number;
        currentPageIndex: number;
      }>
    ) => {
      return moviePageData$.pipe(
        concatMap(({ moviesPerPage, currentPageIndex }) => {
          return this.movieService
            .loadMovies(moviesPerPage, currentPageIndex)
            .pipe(tap((results) => this.updateMovieResults(results)));
        })
      );
    }
  );
}
```

</ngrx-code-example>

## استخدام دالة مقارنة مخصصة {#using-a-custom-equality-function}

يقارن الـ observable الذي تنشئه الدالة `select` القيمة المُصدَرة حديثًا بالقيمة السابقة باستخدام فحص المساواة الافتراضي (`===`)، ولا يُصدر إلا إذا تغيّرت القيمة. ويمكن مع ذلك تغيير هذا السلوك الافتراضي بتمرير دالة (function) مقارنة مخصصة في إعدادات الدالة `select`.

<ngrx-code-example header="movies.store.ts">

```ts
export interface MoviesState {
  movies: Movie[];
}

@Injectable()
export class MoviesStore extends ComponentStore<MoviesState> {
  constructor() {
    super({ movies: [] });
  }

  readonly movies$: Observable<Movie[]> = this.select(
    (state) => state.movies,
    { equal: (prev, curr) => prev.length === curr.length } // 👈 custom equality function
  );
}
```

</ngrx-code-example>

## الاختيار من `@ngrx/store` العام {#selecting-from-global-ngrx-store}

الـ ComponentStore مكتبة مستقلة، لكنها تستطيع بسهولة استهلاك البيانات من `@ngrx/store` أو من أي مكتبة أخرى لإدارة الحالة (state) العامة.

<ngrx-code-example header="movies.store.ts">

```ts
private readonly fetchMoviesData$ = this.select(
  this.store.select(getUserId), // 👈 store.select returns an Observable, which is easily mixed within selector
  moviesPerPage$,
  currentPageIndex$,
  (userId, moviesPerPage, currentPageIndex) => ({userId, moviesPerPage, currentPageIndex}),
);
```

</ngrx-code-example>

## الدالة `selectSignal` {#selectsignal-method}

يوفّر الـ ComponentStore أيضًا الدالة `selectSignal`، ولها صيغتان (signatures).
تنشئ الصيغة الأولى signal من دالة (function) projector للحالة (state) التي تُمرَّر إليها.
وتنشئ الصيغة الثانية signal بدمج الـ signals المُمرَّرة، وهذا يشبه الدالة `select` التي تدمج الـ observables المُمرَّرة.

<ngrx-code-example header="users.store.ts">

```ts
import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';

import { User } from './user.model';

type UsersState = { users: User[]; query: string };

@Injectable()
export class UsersStore extends ComponentStore<UsersState> {
  // type: Signal<User[]>
  readonly users = this.selectSignal((s) => s.users);
  // type: Signal<string>
  readonly query = this.selectSignal((s) => s.query);
  // type: Signal<User[]>
  readonly filteredUsers = this.selectSignal(
    this.users,
    this.query,
    (users, query) => users.filter(({ name }) => name.includes(query))
  );
}
```

</ngrx-code-example>

تقبل الدالة `selectSignal` أيضًا دالة مقارنة لإيقاف إعادة حساب سلسلة الـ dependencies الأعمق إذا تبيّن أن قيمتين متساويتان.

## الـ signal المسمّى `state` {#state-signal}

يُرجع الـ signal المسمّى `state` الحالة (state) الكاملة للـ ComponentStore.

استخدم الـ signal المسمّى `state` لإنشاء computed signals تشتق قيمتها من الحالة.

<ngrx-code-example header="users.store.ts">

```ts
import { computed, Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';

import { User } from './user.model';

type UsersState = { users: User[]; query: string };

@Injectable()
export class UsersStore extends ComponentStore<UsersState> {
  readonly users = computed(() => this.state().users);
  readonly query = computed(() => this.state().query);

  readonly filteredUsers = computed(() =>
    this.users().filter(({ name }) => name.includes(this.query()))
  );
}
```

</ngrx-code-example>

## الدالة `get` {#get-method}

يوفّر الـ selector طريقة تفاعلية (reactive) لقراءة الحالة (state) من الـ ComponentStore عبر observable، لكن الحاجة تدعو أحيانًا إلى قراءة أمرية (imperative).
ومن ذلك الوصول إلى الحالة داخل `effect`، وهنا يمكن استخدام الدالة `get`.

<ngrx-docs-alert type="error">

الدالة `get` خاصة (private) بالـ ComponentStore، أي أنها متاحة داخله فقط. وقد صُمّمت هكذا لتثبيط القراءات الأمرية المتكررة من الحالة، لأن فريق NgRx متفق على أن هذه القراءات تشجّع على قرارات معمارية أخرى قد تكون ضارة.

</ngrx-docs-alert>
