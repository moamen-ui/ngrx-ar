<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة المحلية في Angular.
ومع أن الـ ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# دورة الحياة {#lifecycle}

يأتي NgRx ComponentStore مع lifecycle hooks وobservables لتنفيذ مهام بعد إنشاء الـ ComponentStore لأول مرة، وبعد ضبط الحالة الابتدائية (initial state) لأول مرة، وعند تدمير الـ ComponentStore. يمكنك استخدام هذه الـ hooks لإعداد effects طويلة التشغيل، وربط منطق إضافي، وتنفيذ مهام أخرى خارج الـ constructor الخاص بالـ ComponentStore.

## الإعداد {#setup}

يُفعَّل كلا الـ hooks بتوفير الـ ComponentStore عبر الدالة (function) `provideComponentStore()`. تسجّل هذه الدالة الـ ComponentStore كـ provider، وتُعدّ factory provider لإنشاء نسخة من الـ ComponentStore، ثم تستدعي الـ hooks التي نُفّذت.

يوفّر Angular حاليًا tokens للتهيئة في عدة مواضع: `APP_INITIALIZER` و`BOOTSTRAP_INITIALIZER` لمنطق التهيئة على مستوى التطبيق/الـ bootstrap، و`ENVIRONMENT_INITIALIZER` لمنطق التهيئة على مستوى الـ environment injector. وتحاكي `provideComponentStore()` هذا السلوك لتشغيل الـ lifecycle hooks. والدالة مطلوبة لأنه لا توجد tokens مُوفَّرة على مستوى الـ injector الخاص بالـ component تتيح تنفيذ مهام التهيئة.

<ngrx-docs-alert type="inform">

**ملاحظة:** إذا نفّذت الـ lifecycle hooks في الـ ComponentStore وسجّلته في `providers` دون استخدام `provideComponentStore()`، فسيُسجَّل تحذير في الـ console الخاص بالمتصفح في بيئة التطوير.

</ngrx-docs-alert>

## OnStoreInit {#onstoreinit}

تُستخدم الواجهة (interface) `OnStoreInit` لتنفيذ `ngrxOnStoreInit` في صنف (class) الـ ComponentStore. ويُستدعى `ngrxOnStoreInit` مباشرةً بعد إنشاء نسخة من هذا الصنف.

<ngrx-code-example header="books.store.ts">

```ts
export interface BooksState {
  collection: Book[];
}

export const initialState: BooksState = {
  collection: [],
};

@Injectable()
export class BooksStore
  extends ComponentStore<BooksState>
  implements OnStoreInit
{
  constructor() {
    super(initialState);
  }

  ngrxOnStoreInit() {
    // called after store has been instantiated
  }
}
```

</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

```ts
@Component({
  // ... other metadata
  providers: [provideComponentStore(BooksStore)],
})
export class BooksPageComponent {
  constructor(private booksStore: BooksStore) {}
}
```

</ngrx-code-example>

## OnStateInit {#onstateinit}

تُستخدم الواجهة (interface) `OnStateInit` لتنفيذ `ngrxOnStateInit` في صنف (class) الـ ComponentStore. ويُستدعى `ngrxOnStateInit` **مرة واحدة فقط** بعد ضبط الحالة (state) في الـ ComponentStore لأول مرة. يدعم الـ ComponentStore تهيئة الحالة بشكل eager وبشكل lazy، ويُستدعى الـ hook بالطريقة المناسبة في الحالتين.

### التهيئة eager للحالة {#eager-state-init}

<ngrx-code-example header="books.store.ts">

```ts
export interface BooksState {
  collection: Book[];
}

export const initialState: BooksState = {
  collection: [],
};

@Injectable()
export class BooksStore
  extends ComponentStore<BooksState>
  implements OnStateInit
{
  constructor() {
    // eager state initialization
    super(initialState);
  }

  ngrxOnStateInit() {
    // called once after state has been first initialized
  }
}
```

</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

```ts
@Component({
  // ... other metadata
  providers: [provideComponentStore(BooksStore)],
})
export class BooksPageComponent {
  constructor(private booksStore: BooksStore) {}
}
```

</ngrx-code-example>

### التهيئة lazy للحالة {#lazy-state-init}

<ngrx-code-example header="books.store.ts">

```ts
export interface BooksState {
  collection: Book[];
}

@Injectable()
export class BooksStore
  extends ComponentStore<BooksState>
  implements OnStateInit
{
  constructor() {
    super();
  }

  ngrxOnStateInit() {
    // called once after state has been first initialized
  }
}

export const initialState: BooksState = {
  collection: [],
};
```

</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

```ts
@Component({
  // ... other metadata
  providers: [provideComponentStore(BooksStore)],
})
export class BooksPageComponent implements OnInit {
  constructor(private booksStore: BooksStore) {}

  ngOnInit() {
    // lazy state initialization
    this.booksStore.setState(initialState);
  }
}
```

</ngrx-code-example>

## OnDestroy {#ondestroy}

ينفّذ الـ ComponentStore أيضًا الواجهة `OnDestroy` من `@angular/core` لإكمال أي observables أنشأها داخليًا.

كما يوفّر الخاصية (property) `destroy$` في صنف (class) الـ ComponentStore، ويمكن استخدامها بدلًا من إنشاء `Subject` يدويًا لإلغاء الـ subscription في أي observables أُنشئت في الـ component.

<ngrx-docs-alert type="inform">

**ملاحظة:** إذا أعدت تعريف `ngOnDestroy` في الـ component store لديك، فعليك استدعاء `super.ngOnDestroy()`، وإلا فقد يحدث تسرّب في الذاكرة.

</ngrx-docs-alert>

<ngrx-code-example header="movies.store.ts">

```ts
@Injectable()
export class MoviesStore
  extends ComponentStore<MoviesState>
  implements OnDestroy
{
  constructor() {
    super({ movies: [] });
  }

  override ngOnDestroy(): void {
    // 👇 add this line
    super.ngOnDestroy();
  }
}
```

</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

```ts
@Component({
  // ... other metadata
  providers: [ComponentStore],
})
export class BooksPageComponent implements OnInit {
  constructor(private cs: ComponentStore) {}

  ngOnInit() {
    const timer = interval(1000)
      .pipe(takeUntil(this.cs.destroy$))
      .subscribe(() => {
        // listen until ComponentStore is destroyed
      });
  }
}
```

</ngrx-code-example>

لا تُشترط الدالة `provideComponentStore()` للاستماع إلى الخاصية `destroy$` في الـ ComponentStore.
