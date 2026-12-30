<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة (state) المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# تحديث الحالة {#updating-state}

يمكن تحديث ComponentStore بثلاث طرق:

- باستدعاء `setState`.
- باستدعاء `patchState`.
- بإنشاء `updater` وتمرير المدخلات عبره.

## الدالة `updater` {#updater-method}

تصف الدالة `updater` كيف تتغير الحالة (state). وهي تأخذ دالة نقية (pure function) تستقبل الحالة الحالية والقيمة كوسيطين (arguments)،
ويجب أن تُرجع الحالة الجديدة محدّثة بطريقة immutable.

قد يوجد عدة updaters داخل ComponentStore واحد. وهي تشبه عبارات "CASE" أو الدوال `on()` في الـ reducer الخاص بـ `@ngrx/store`.

<ngrx-docs-alert type="help">

يتيح استخدام الدالة `updater` للمطوّرين نقل منطق الأعمال من الـ components إلى الـ services،
مما يجعل الـ components أسهل في القراءة والاختبار.

</ngrx-docs-alert>

<ngrx-code-example header="movies.store.ts">

```ts
@Injectable()
export class MoviesStore extends ComponentStore<MoviesState> {
  constructor() {
    super({ movies: [] });
  }

  readonly addMovie = this.updater((state, movie: Movie) => ({
    movies: [...state.movies, movie],
  }));
}
```

</ngrx-code-example>

يمكن بعد ذلك استدعاء الـ updater بالقيم بأسلوب أمري (imperative)، أو تمرير Observable إليه.

<ngrx-code-example header="movies-page.component.ts">

```ts
@Component({
  template: `
    <button (click)="add('New Movie')">Add a Movie</button>
  `,
  providers: [MoviesStore],
})
export class MoviesPageComponent {
  constructor(private readonly moviesStore: MoviesStore) {}

  add(movie: string) {
    this.moviesStore.addMovie({ name: movie, id: generateId() });
  }
}
```

</ngrx-code-example>

## الدالة `setState` {#setstate-method}

يمكن استدعاء الدالة `setState` بتمرير كائن (object) من نوع الحالة (state)، أو بتمرير callback.

عند تمرير الكائن، تُضبط الحالة كلها من جديد على القيمة الممرَّرة. وبهذه الطريقة أيضًا تتم التهيئة الكسولة (lazy initialization).

أما أسلوب الـ callback فيتيح للمطوّرين تغيير جزء من الحالة.

<ngrx-code-example header="movies-page.component.ts">

```ts
@Component({
  template: `...`,
  providers: [ComponentStore],
})
export class MoviesPageComponent implements OnInit {
  constructor(
    private readonly componentStore: ComponentStore<MoviesState>
  ) {}

  ngOnInit() {
    this.componentStore.setState({ movies: [] });
  }

  resetMovies() {
    //    resets the State to empty array 👇
    this.componentStore.setState({ movies: [] });
  }

  addMovie(movie: Movie) {
    this.componentStore.setState((state) => {
      return {
        ...state,
        movies: [...state.movies, movie],
      };
    });
  }
}
```

</ngrx-code-example>

## الدالة `patchState` {#patchstate-method}

يمكن استدعاء الدالة `patchState` بتمرير حالة (state) جزئية على هيئة Observable<object>، أو كائن، أو callback يحدّث جزءًا من الحالة.

عند تمرير الحالة الجزئية، تُدمَج القيمة الممرَّرة في الحالة.

وعند تمرير callback التحديث الجزئي، تُدمَج القيمة التي يُرجعها في الحالة.

<ngrx-docs-alert type="inform">

**ملاحظة:** يجب تهيئة الحالة قبل أي استدعاء لـ `patchState`، وإلا سيُرمى الخطأ "not initialized".

</ngrx-docs-alert>

<ngrx-code-example header="movies-page.component.ts">

```ts
interface MoviesState {
  movies: Movie[];
  selectedMovieId: string | null;
}

@Component({
  template: `...`,
  providers: [ComponentStore],
})
export class MoviesPageComponent implements OnInit {
  constructor(
    private readonly componentStore: ComponentStore<MoviesState>
  ) {}

  ngOnInit() {
    this.componentStore.setState({
      movies: [],
      selectedMovieId: null,
    });
  }

  updateSelectedMovie(selectedMovieId: string) {
    this.componentStore.patchState({ selectedMovieId });
  }

  addMovie(movie: Movie) {
    this.componentStore.patchState((state) => ({
      movies: [...state.movies, movie],
    }));
  }
}
```

</ngrx-code-example>
