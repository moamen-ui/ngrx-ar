<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة المحلية في Angular.
ومع أن الـ ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# التهيئة {#initialization}

يمكن تهيئة الـ ComponentStore بطريقتين:

- عبر الـ constructor: فتكون له الحالة الابتدائية (initial state).
- باستدعاء `setState` وتمرير كائن (object) يطابق واجهة (interface) الحالة.

## التهيئة عبر الـ constructor {#initialization-through-the-constructor}

تجعل التهيئة عبر الـ constructor الحالة (state) متاحة فورًا لمن يستخدمون الـ ComponentStore.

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
}
```

</ngrx-code-example>

## التهيئة الكسولة {#lazy-initialization}

في بعض الحالات لا يريد المطورون أن تُرجع الـ selectors أي حالة (state) حتى تتوفر بيانات ذات معنى في الـ ComponentStore. والحل أن تُهيَّأ الحالة بشكل كسول (lazy) باستدعاء [`setState`](guide/component-store/write#setstate-method) وتمرير الحالة الكاملة إليه. ويمكن اتباع الطريقة نفسها لإعادة ضبط الحالة.

<ngrx-docs-alert type="inform">

**ملاحظة:** يجب أن تتم التهيئة قبل تحديث الحالة، وإلا فسيُرمى خطأ.

</ngrx-docs-alert>

<ngrx-code-example header="movies-page.component.ts">

```ts
@Component({
  template: `
    <li *ngFor="let movie of movies$ | async">
      {{ movie.name }}
    </li>
  `,
  providers: [ComponentStore],
})
export class MoviesPageComponent {
  readonly movies$ = this.componentStore.select(
    (state) => state.movies
  );

  constructor(
    private readonly componentStore: ComponentStore<{
      movies: Movie[];
    }>
  ) {}

  ngOnInit() {
    this.componentStore.setState({ movies: [] });
  }
}
```

</ngrx-code-example>
