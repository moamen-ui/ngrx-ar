# SignalStore {#signalstore}

NgRx SignalStore حل متكامل لإدارة الحالة يوفّر طريقة قوية لإدارة حالة (state) التطبيق.
وبفضل دعمه الأصيل للـ Signals، يتيح تعريف الـ stores بطريقة واضحة وتصريحية (declarative).
وتجعل بساطة SignalStore ومرونته، مع تصميمه الموجَّه برأي واضح (opinionated) وقابليته للتوسعة، منه حلًا متعدد الاستخدامات لإدارة الحالة بفعالية في Angular.

## إنشاء الـ store {#creating-a-store}

يُنشأ SignalStore باستخدام الدالة `signalStore`، وهي تقبل سلسلة من الـ store features.
وبدمج هذه الـ store features، يكتسب SignalStore حالة (state) وخصائص (properties) ودوال، ما يتيح بناء store مرنًا وقابلًا للتوسعة.
وبحسب الـ features المستخدمة، تُرجع الدالة `signalStore` service من نوع injectable يمكن توفيره وحقنه حيثما لزم.

يُستخدم الـ feature المسمّى `withState` لإضافة الـ state slices إلى SignalStore.
يقبل هذا الـ feature الحالة الابتدائية وسيطًا (argument). وكما في `signalState`، يجب أن يكون نوع (type) الحالة سجلًّا/كائنًا حرفيًا (object literal).

<ngrx-code-example header="book-search-store.ts">

```ts
import { signalStore, withState } from '@ngrx/signals';
import { Book } from './book';

type BookSearchState = {
  books: Book[];
  isLoading: boolean;
  filter: { query: string; order: 'asc' | 'desc' };
};

const initialState: BookSearchState = {
  books: [],
  isLoading: false,
  filter: { query: '', order: 'asc' },
};

export const BookSearchStore = signalStore(withState(initialState));
```

</ngrx-code-example>

يُنشأ تلقائيًا signal مقابل لكل state slice.
وينطبق الأمر نفسه على خصائص الحالة المتداخلة (nested)، إذ تُولَّد جميع الـ signals العميقة التداخل بصورة lazy عند الطلب.

ستحتوي نسخة `BookSearchStore` على الخصائص الآتية:

- `books: Signal&lt;Book[]&gt;`
- `isLoading: Signal&lt;boolean&gt;`
- `filter: DeepSignal&lt;{ query: string; order: 'asc' | 'desc' }&gt;`
- `filter.query: Signal&lt;string&gt;`
- `filter.order: Signal&lt;'asc' | 'desc'&gt;`

<ngrx-docs-alert type="help">

عندما يكون نوع الـ state slice نوع اتحاد (union)، ينشئ `signalStore` نسخة `DeepSignal` لكل عضو من أعضائه يكون كائنًا حرفيًا. أما بقية الأعضاء (القيم الأولية، والسجلات الديناميكية، وغيرها) فتبقى `Signal` عادية.

```ts
type Book = { id: number; title: string };
type Status =
  | { type: 'success'; data: string }
  | { type: 'error'; message: string };

const BookStore = signalStore(
  withState<{ book: Book | null; status: Status }>({
    book: null,
    status: { type: 'success', data: '' },
  })
);
const store = inject(BookStore);

// 👇 object literal + null: store.book is DeepSignal<Book> | Signal<null>
if ('title' in store.book) {
  const title = store.book.title; // Signal<string>
  console.log(title());
}

// 👇 union of object literals: a DeepSignal is created for each member
// store.status: DeepSignal<{ type: 'success'; data: string }> | DeepSignal<{ type: 'error'; message: string }>
if ('message' in store.status) {
  const message = store.status.message; // Signal<string>
  console.log(message());
}
```

</ngrx-docs-alert>

<ngrx-docs-alert type="help">

للـ feature المسمّى `withState` صيغة أخرى تقبل دالة (function) factory للحالة الابتدائية وسيطًا.
تُنفَّذ الـ factory داخل الـ injection context، ما يتيح الحصول على الحالة الابتدائية من service أو من injection token.

```ts
const BOOK_SEARCH_STATE = new InjectionToken<BookSearchState>(
  'BookSearchState',
  { factory: () => initialState }
);

const BookSearchStore = signalStore(
  withState(() => inject(BOOK_SEARCH_STATE))
);
```

</ngrx-docs-alert>

## توفير الـ store وحقنه {#providing-and-injecting-the-store}

يمكن توفير SignalStore محليًا أو عامًا.
افتراضيًا، لا يكون SignalStore مسجّلًا في أي injector، ويجب تضمينه في مصفوفة (array) الـ providers على مستوى الـ component أو الـ route أو الـ root قبل حقنه.

<ngrx-code-example header="book-search.ts">

```ts
import { Component, inject } from '@angular/core';
import { BookSearchStore } from './book-search-store';

@Component({
  /* ... */
  // 👇 Providing `BookSearchStore` at the component level.
  providers: [BookSearchStore],
})
export class BookSearch {
  readonly store = inject(BookSearchStore);
}
```

</ngrx-code-example>

عند توفير الـ store على مستوى الـ component يرتبط بدورة حياة (lifecycle) الـ component، ما يجعله مفيدًا لإدارة الحالة (state) المحلية أو حالة الـ component.
وبدلًا من ذلك، يمكن تسجيل SignalStore عامًا بضبط الخاصية `providedIn` على `root` عند تعريف الـ store.

<ngrx-code-example header="book-search-store.ts">

```ts
import { signalStore, withState } from '@ngrx/signals';
import { Book } from './book';

type BookSearchState = {
  /* ... */
};

const initialState: BookSearchState = {
  /* ... */
};

export const BookSearchStore = signalStore(
  // 👇 Providing `BookSearchStore` at the root level.
  { providedIn: 'root' },
  withState(initialState)
);
```

</ngrx-code-example>

عند التوفير العام يُسجَّل الـ store في الـ root injector ويصبح متاحًا في أي مكان من التطبيق.
وهذا مفيد لإدارة الحالة العامة، إذ يضمن وجود نسخة واحدة مشتركة من الـ store في التطبيق كله.

## قراءة الحالة {#reading-state}

يمكن استخدام الـ signals المولَّدة للـ state slices للوصول إلى قيم الحالة (state)، كما يوضح المثال الآتي.

<ngrx-code-example header="book-search.ts">

```ts
import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { BookSearchStore } from './book-search-store';

@Component({
  imports: [JsonPipe],
  template: `
    <p>Books: {{ store.books() | json }}</p>
    <p>Loading: {{ store.isLoading() }}</p>

    <!-- 👇 The `DeepSignal` value can be read in the same way as `Signal`. -->
    <p>Pagination: {{ store.filter() | json }}</p>

    <!-- 👇 Nested signals are created as `DeepSignal` properties. -->
    <p>Query: {{ store.filter.query() }}</p>
    <p>Order: {{ store.filter.order() }}</p>
  `,
  providers: [BookSearchStore],
})
export class BookSearch {
  readonly store = inject(BookSearchStore);
}
```

</ngrx-code-example>

## تعريف خصائص الـ store {#defining-store-properties}

يمكن إضافة computed signals إلى الـ store باستخدام الـ feature المسمّى `withComputed`.
يقبل هذا الـ feature دالة (function) factory وسيطًا (argument)، وتُنفَّذ داخل الـ injection context.
ينبغي أن تُرجع الـ factory كائنًا (object) يحتوي على computed signals، أو على دوال تُرجع قيمًا (تُغلَّف تلقائيًا في computed signals)، مستفيدةً من الـ state signals والخصائص (properties) والدوال المعرَّفة سابقًا، وهي متاحة عبر وسيط الـ factory.

<ngrx-code-example header="book-search-store.ts">

```ts
import { computed } from '@angular/core';
import { signalStore, withComputed, withState } from '@ngrx/signals';
import { Book } from './book';

type BookSearchState = {
  /* ... */
};

const initialState: BookSearchState = {
  /* ... */
};

export const BookSearchStore = signalStore(
  withState(initialState),
  // 👇 Accessing previously defined state signals and properties.
  withComputed(({ books, filter }) => ({
    booksCount: computed(() => books().length),
    // 👇 Adds computed automatically
    sortedBooks: () => {
      const direction = filter.order() === 'asc' ? 1 : -1;

      return books().toSorted(
        (a, b) => direction * a.title.localeCompare(b.title)
      );
    },
  }))
);
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

يمكن استخدام الـ feature المسمّى `withProps` لإضافة خصائص ثابتة، وobservables، والـ dependencies، وأي خصائص مخصصة أخرى إلى SignalStore.
وللمزيد من التفاصيل، انظر دليل [الخصائص المخصصة للـ store](/guide/signals/signal-store/custom-store-properties).

</ngrx-docs-alert>

## تعريف دوال الـ store {#defining-store-methods}

يمكن إضافة دوال (functions) إلى الـ store باستخدام الـ feature المسمّى `withMethods`.
يأخذ هذا الـ feature دالة factory وسيطًا (argument) ويُرجع كائنًا (object) يحتوي على الدوال.
وكما في `withComputed`، تُنفَّذ الـ factory الخاصة بـ `withMethods` أيضًا داخل الـ injection context.
وتتاح نسخة الـ store، بما فيها الـ state signals والخصائص (properties) والدوال المعرَّفة سابقًا، عبر وسيط الـ factory.

<ngrx-code-example header="book-search-store.ts">

```ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { Book } from './book';

type BookSearchState = {
  /* ... */
};

const initialState: BookSearchState = {
  /* ... */
};

export const BookSearchStore = signalStore(
  withState(initialState),
  withComputed(/* ... */),
  // 👇 Accessing a store instance with previously defined state signals,
  // properties, and methods.
  withMethods((store) => ({
    updateQuery(query: string): void {
      // 👇 Updating state using the `patchState` function.
      patchState(store, (state) => ({
        filter: { ...state.filter, query },
      }));
    },
    updateOrder(order: 'asc' | 'desc'): void {
      patchState(store, (state) => ({
        filter: { ...state.filter, order },
      }));
    },
  }))
);
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

تُحدَّث حالة (state) SignalStore باستخدام الدالة `patchState`.
وللمزيد من التفاصيل عن الدالة `patchState`، راجع دليل [تحديث الحالة](/guide/signals/signal-state#updating-state).

</ngrx-docs-alert>

<ngrx-docs-alert type="inform">

افتراضيًا، تكون حالة SignalStore محمية من التعديلات الخارجية، ما يضمن تدفق بيانات متسقًا ويمكن التنبؤ به.
وهذا هو النهج الموصى به.
ومع ذلك، يمكن تفعيل التحديثات الخارجية للحالة بضبط الخيار `protectedState` على `false` عند إنشاء SignalStore.

```ts
export const BookSearchStore = signalStore(
  { protectedState: false }, // 👈
  withState(initialState)
);

@Component({
  /* ... */
})
export class BookSearch {
  readonly store = inject(BookSearchStore);

  addBook(book: Book): void {
    // ⚠️ The state of the `BookSearchStore` is unprotected from external modifications.
    patchState(this.store, ({ books }) => ({
      books: [...books, book],
    }));
  }
}
```

</ngrx-docs-alert>

بالإضافة إلى دوال تحديث الحالة، يمكن استخدام الـ feature المسمّى `withMethods` أيضًا لإنشاء دوال تنفّذ side effects.
ويمكن تنفيذ الـ side effects غير المتزامنة (asynchronous) باستخدام الـ APIs المبنية على Promise، كما يوضح المثال الآتي.

<ngrx-code-example header="book-search-store.ts">

```ts
import { computed, inject } from '@angular/core';
import { patchState, signalStore /* ... */ } from '@ngrx/signals';
import { BooksService } from './books-service';
import { Book } from './book';

type BookSearchState = {
  /* ... */
};

const initialState: BookSearchState = {
  /* ... */
};

export const BookSearchStore = signalStore(
  withState(initialState),
  withComputed(/* ... */),
  // 👇 `BooksService` can be injected within the `withMethods` factory.
  withMethods((store, booksService = inject(BooksService)) => ({
    /* ... */
    // 👇 Defining a method to load all books.
    async loadAll(): Promise<void> {
      patchState(store, { isLoading: true });

      const books = await booksService.getAll();
      patchState(store, { books, isLoading: false });
    },
  }))
);
```

</ngrx-code-example>

### دوال الـ store التفاعلية {#reactive-store-methods}

في السيناريوهات الأكثر تعقيدًا، يُفضَّل استخدام RxJS للتعامل مع الـ side effects غير المتزامنة (asynchronous).
ولإنشاء دالة تفاعلية (reactive method) في SignalStore تستفيد من RxJS APIs، استخدم الدالة `rxMethod` من الـ plugin المسمّى `rxjs-interop`.

<ngrx-code-example header="book-search-store.ts">

```ts
import { computed, inject } from '@angular/core';
import {
  debounceTime,
  distinctUntilChanged,
  pipe,
  switchMap,
  tap,
} from 'rxjs';
import { patchState, signalStore /* ... */ } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';
import { Book } from './book';

type BookSearchState = {
  /* ... */
};

const initialState: BookSearchState = {
  /* ... */
};

export const BookSearchStore = signalStore(
  withState(initialState),
  withComputed(/* ... */),
  withMethods((store, booksService = inject(BooksService)) => ({
    /* ... */
    // 👇 Defining a method to load books by query.
    loadByQuery: rxMethod<string>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { isLoading: true })),
        switchMap((query) => {
          return booksService.getByQuery(query).pipe(
            tapResponse({
              next: (books) =>
                patchState(store, { books, isLoading: false }),
              error: (err) => {
                patchState(store, { isLoading: false });
                console.error(err);
              },
            })
          );
        })
      )
    ),
  }))
);
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

لمعرفة المزيد عن الدالة `rxMethod`، زر صفحة [تكامل RxJS](/guide/signals/rxjs-integration).

</ngrx-docs-alert>

## جمع كل شيء معًا {#putting-it-all-together}

فيما يلي التنفيذ النهائي لـ `BookSearchStore` بالحالة (state) والـ computed signals والدوال (functions) المعروضة في هذا الدليل.

<ngrx-code-example header="book-search-store.ts">

```ts
import { computed, inject } from '@angular/core';
import {
  debounceTime,
  distinctUntilChanged,
  pipe,
  switchMap,
  tap,
} from 'rxjs';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';
import { Book } from './book';

type BookSearchState = {
  books: Book[];
  isLoading: boolean;
  filter: { query: string; order: 'asc' | 'desc' };
};

const initialState: BookSearchState = {
  books: [],
  isLoading: false,
  filter: { query: '', order: 'asc' },
};

export const BookSearchStore = signalStore(
  withState(initialState),
  withComputed(({ books, filter }) => ({
    booksCount: computed(() => books().length),
    sortedBooks: computed(() => {
      const direction = filter.order() === 'asc' ? 1 : -1;

      return books().toSorted(
        (a, b) => direction * a.title.localeCompare(b.title)
      );
    }),
  })),
  withMethods((store, booksService = inject(BooksService)) => ({
    updateQuery(query: string): void {
      patchState(store, (state) => ({
        filter: { ...state.filter, query },
      }));
    },
    updateOrder(order: 'asc' | 'desc'): void {
      patchState(store, (state) => ({
        filter: { ...state.filter, order },
      }));
    },
    loadByQuery: rxMethod<string>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { isLoading: true })),
        switchMap((query) => {
          return booksService.getByQuery(query).pipe(
            tapResponse({
              next: (books) => patchState(store, { books }),
              error: console.error,
              finalize: () => patchState(store, { isLoading: false }),
            })
          );
        })
      )
    ),
  }))
);
```

</ngrx-code-example>

ستحتوي نسخة `BookSearchStore` على الخصائص (properties) والدوال الآتية:

- الـ state signals:
  - `books: Signal&lt;Book[]&gt;`
  - `isLoading: Signal&lt;boolean&gt;`
  - `filter: DeepSignal&lt;{ query: string; order: 'asc' | 'desc' }&gt;`
  - `filter.query: Signal&lt;string&gt;`
  - `filter.order: Signal&lt;'asc' | 'desc'&gt;`
- الـ computed signals:
  - `booksCount: Signal&lt;number&gt;`
  - `sortedBooks: Signal&lt;Book[]&gt;`
- الدوال:
  - `updateQuery(query: string): void`
  - `updateOrder(order: 'asc' | 'desc'): void`
  - `loadByQuery: RxMethod&lt;string&gt;`

<ngrx-docs-alert type="help">

يمكن تحسين تنفيذ `BookSearchStore` أكثر باستخدام الـ plugin المسمّى `entities` وإنشاء features مخصصة لـ SignalStore.
وللمزيد من التفاصيل، راجع دليلي [إدارة الـ entities](guide/signals/signal-store/entity-management) و[الـ features المخصصة للـ store](guide/signals/signal-store/custom-store-features).

</ngrx-docs-alert>

يمكن للـ component المسمّى `BookSearch` استخدام `BookSearchStore` لإدارة الحالة، كما يوضح المثال الآتي.

<ngrx-code-example header="book-search.ts">

```ts
import { Component, inject } from '@angular/core';
import { BookFilter } from './book-filter';
import { BookList } from './book-list';
import { BooksStore } from './books.store';

@Component({
  imports: [BookFilter, BookList],
  template: `
    <h1>Books ({{ store.booksCount() }})</h1>

    <ngrx-book-filter
      [query]="store.filter.query()"
      [order]="store.filter.order()"
      (queryChange)="store.updateQuery($event)"
      (orderChange)="store.updateOrder($event)"
    />

    <ngrx-book-list
      [books]="store.sortedBooks()"
      [isLoading]="store.isLoading()"
    />
  `,
  providers: [BookSearchStore],
})
export class BookSearch {
  readonly store = inject(BookSearchStore);

  constructor() {
    const query = this.store.filter.query;
    // 👇 Re-fetch books whenever the value of query signal changes.
    this.store.loadByQuery(query);
  }
}
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

بالإضافة إلى الـ lifecycle hooks الخاصة بالـ component، يتيح SignalStore تعريفها على مستوى الـ store أيضًا.
تعرّف على المزيد عن الـ lifecycle hooks في SignalStore [هنا](/guide/signals/signal-store/lifecycle-hooks).

</ngrx-docs-alert>
