<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة المحلية في Angular.
ومع أن الـ ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# الـ Effects {#effects}

صُممت الـ effects لإخراج أي side effects (مثل استدعاءات الشبكة) من الـ components، ولمعالجة حالات التسابق (race conditions) المحتملة.

## المفاهيم الأساسية {#key-concepts}

- تعزل الـ effects الـ side effects عن الـ components، فتصبح الـ components أنقى: تختار الحالة (state) وتُطلق التحديثات و/أو الـ effects في الـ ComponentStore (أو في عدة ComponentStores).
- الـ effects هي observables تستمع إلى المدخلات وتمرّرها عبر "الوصفة" المحددة لها.
- يمكن أن تكون هذه المدخلات قيمًا، أو observables لقيم.
- تنفّذ الـ effects مهامّ متزامنة (synchronous) أو غير متزامنة (asynchronous).

## الدالة `effect` {#effect-method}

تستقبل الدالة `effect` callback يحصل على observable للقيم، ويصف كيف تُعالَج القيم الجديدة الواردة. وكل استدعاء جديد للـ effect يدفع القيمة إلى ذلك الـ observable.

<ngrx-code-example header="movies.store.ts">

```ts
@Injectable()
export class MoviesStore extends ComponentStore<MoviesState> {
  constructor(private readonly moviesService: MoviesService) {
    super({ movies: [] });
  }

  // Each new call of getMovie(id) pushed that id into movieId$ stream.
  readonly getMovie = this.effect((movieId$: Observable<string>) => {
    return movieId$.pipe(
      // 👇 Handle race condition with the proper choice of the flattening operator.
      switchMap((id) =>
        this.moviesService.fetchMovie(id).pipe(
          //👇 Act on the result within inner pipe.
          tap({
            next: (movie) => this.addMovie(movie),
            error: (e) => this.logError(e),
          }),
          // 👇 Handle potential error within inner pipe.
          catchError(() => EMPTY)
        )
      )
    );
  });

  readonly addMovie = this.updater((state, movie: Movie) => ({
    movies: [...state.movies, movie],
  }));

  selectMovie(movieId: string) {
    return this.select((state) =>
      state.movies.find((m) => m.id === movieId)
    );
  }
}
```

</ngrx-code-example>

يمكن بعد ذلك استخدام الـ effect المسمّى `getMovie` داخل الـ component.

<ngrx-code-example header="movie.component.ts">

```ts
@Component({
  template: `...`,
  // ❗️MoviesStore is provided higher up the component tree
})
export class MovieComponent {
  movie$: Observable<Movie>;

  @Input()
  set movieId(value: string) {
    // calls effect with value. 👇 Notice it's a single string value.
    this.moviesStore.getMovie(value);
    this.movie$ = this.moviesStore.selectMovie(value);
  }

  constructor(private readonly moviesStore: MoviesStore) {}
}
```

</ngrx-code-example>

## استدعاء `effect` دون معاملات {#calling-an-effect-without-parameters}

من حالات الاستخدام الشائعة استدعاء الدالة `effect` دون أي معاملات (parameters).
ولتمكين ذلك اضبط الـ generic type للدالة `effect` على `void`.

<ngrx-code-example header="movies.store.ts">

```ts
readonly getAllMovies = this.effect<void>(
    // The name of the source stream doesn't matter: `trigger$`, `source$` or `$` are good
    // names. We encourage to choose one of these and use them consistently in your codebase.
    (trigger$) => trigger$.pipe(
      exhaustMap(() =>
        this.moviesService.fetchAllMovies().pipe(
          tapResponse({
            next: (movies) => this.addAllMovies(movies),
            error: (error: HttpErrorResponse) => this.logError(error),
          })
        )
      )
    )
  );
```

</ngrx-code-example>
