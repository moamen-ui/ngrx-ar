# avoid-combining-component-store-selectors {#avoid-combining-component-store-selectors}

يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

### إثراء الحالة بحالة أخرى في الـ component {#enrich-state-with-other-state-in-component}

<ngrx-code-example>

```ts
export class Component extends ComponentStore<MoviesState> {
  all$ = combineLatest(
    this.select((state) => state.movies),
    this.select((state) => state.books)
  );

  constructor() {
    super({ movies: [], books: [] });
  }
}
```

</ngrx-code-example>

### تصفية الحالة في الـ component {#filter-state-in-component}

```ts
export class Component extends ComponentStore<MoviesState> {
  movie$ = combineLatest(
    this.select((state) => state.movies),
    this.select((state) => state.selectedId)
  ).pipe(map(([movies, selectedId]) => movies[selectedId]));

  constructor() {
    super({ movies: [] });
  }
}
```

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

### إثراء الحالة بحالة أخرى في الـ selector {#enrich-state-with-other-state-in-selector}

```ts
export class Component extends ComponentStore<StoreState> {
  movies$ = this.select((state) => state.movies);
  books$ = this.select((state) => state.books);
  all$ = this.select(this.movies$, this.books$, ([movies, books]) => {
    return {
      movies,
      books,
    };
  });

  constructor() {
    super({ movies: [], books: [] });
  }
}
```

### تصفية الحالة في الـ selector {#filter-state-in-selector}

<ngrx-code-example>

```ts
export class Component extends ComponentStore<MoviesState> {
  movies$ = this.select((state) => state.movies);
  selectedId$ = this.select((state) => state.selectedId);
  movie$ = this.select(
    this.movies$,
    this.selectedId$,
    ([movies, selectedId]) => movies[selectedId]
  );

  constructor() {
    super({ movies: [] });
  }
}
```

</ngrx-code-example>
