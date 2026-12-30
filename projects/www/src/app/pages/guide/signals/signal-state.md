# SignalState {#signalstate}

يُعد SignalState أداة خفيفة لإدارة الحالة (state) المبنية على الـ signals بطريقة موجزة وبسيطة.
وهي مناسبة لإدارة حالات متوسطة الحجم، ويمكن استخدامها مباشرة في الـ components أو الـ services أو الدوال (functions) المستقلة.

## إنشاء SignalState {#creating-a-signalstate}

يُنشأ SignalState بالدالة `signalState`، التي تقبل حالة ابتدائية (initial state) وسيطًا (argument).

<ngrx-code-example>

```ts
import { signalState } from '@ngrx/signals';
import { User } from './user';

type UserState = { user: User; isAdmin: boolean };

const userState = signalState<UserState>({
  user: { firstName: 'Eric', lastName: 'Clapton' },
  isAdmin: false,
});
```

</ngrx-code-example>

يجب أن يكون نوع (type) الحالة سجلًا أو كائنًا حرفيًا (object literal). أضف المصفوفات (arrays) أو القيم الأولية إلى الخصائص (properties).

تُرجع `signalState` نسخة موسّعة من الـ signal، تملك جميع إمكانات الـ signal المخصص للقراءة فقط.

```ts
import { computed, effect } from '@angular/core';

// 👇 Creating computed signals.
const userStateStr = computed(() => JSON.stringify(userState()));

// 👇 Performing side effects.
effect(() => console.log('userState', userState()));
```

وإضافة إلى ذلك، تُنشئ الدالة `signalState` signals لكل خاصية من خصائص الحالة.

```ts
const user = userState.user; // type: DeepSignal<User>
const isAdmin = userState.isAdmin; // type: Signal<boolean>

console.log(user()); // logs: { firstName: 'Eric', lastName: 'Clapton' }
console.log(isAdmin()); // logs: false
```

وعندما تحمل خاصية في الحالة كائنًا (object) قيمةً لها، تُنشئ الدالة `signalState` الكائن `DeepSignal`.
ويمكن استخدامه كـ signal عادي للقراءة فقط، لكنه يحتوي أيضًا على signals لكل خاصية من خصائص الكائن الذي يشير إليه.

```ts
const firstName = user.firstName; // type: Signal<string>
const lastName = user.lastName; // type: Signal<string>

console.log(firstName()); // logs: 'Eric'
console.log(lastName()); // logs: 'Clapton'
```

<ngrx-docs-alert type="help">

لتحسين الأداء، تُنشأ الـ signals المتداخلة بعمق بطريقة lazy، ولا تُهيَّأ إلا عند أول وصول إليها.

</ngrx-docs-alert>

<ngrx-docs-alert type="help">

عندما يكون نوع خاصية union، تنشئ `signalState` الكائن `DeepSignal` لكل عضو من نوع كائن حرفي. أما بقية الأعضاء (القيم الأولية، والسجلات الديناميكية، وغيرها) فتبقى `Signal` عاديًا.

```ts
type User = { id: number; firstName: string };
type Status =
  | { type: 'success'; data: string }
  | { type: 'error'; message: string };

const state = signalState<{ user: User | null; status: Status }>({
  user: null,
  status: { type: 'success', data: '' },
});

// 👇 object literal + null: state.user is DeepSignal<User> | Signal<null>
if ('firstName' in state.user) {
  const firstName = state.user.firstName; // Signal<string>
  console.log(firstName());
}

// 👇 union of object literals: a DeepSignal is created for each member
// state.status: DeepSignal<{ type: 'success'; data: string }> | DeepSignal<{ type: 'error'; message: string }>
if ('message' in state.status) {
  const message = state.status.message; // Signal<string>
  console.log(message());
}
```

</ngrx-docs-alert>

## تحديث الحالة {#updating-state}

توفّر الدالة (function) `patchState` طريقة آمنة الأنواع (type-safe) لتحديث أجزاء من الحالة (state).
وهي تأخذ نسخة من SignalState أو SignalStore وسيطًا (argument) أول، تليه سلسلة من الحالات الجزئية أو من الـ updaters الجزئية للحالة وسائط إضافية.

```ts
import { patchState } from '@ngrx/signals';

// 👇 Providing a partial state object.
patchState(userState, { isAdmin: true });

// 👇 Providing a partial state updater.
patchState(userState, (state) => ({
  user: { ...state.user, firstName: 'Jimi' },
}));

// 👇 Providing a sequence of partial state objects and/or updaters.
patchState(userState, { isAdmin: false }, (state) => ({
  user: { ...state.user, lastName: 'Hendrix' },
}));
```

<ngrx-docs-alert type="error">

يجب أن تُجري الـ updaters المُمرَّرة إلى الدالة `patchState` تحديثات الحالة بطريقة immutable.

</ngrx-docs-alert>

### الـ updaters المخصصة للحالة {#custom-state-updaters}

بدلًا من تمرير حالات (states) جزئية أو updaters مباشرة إلى الدالة `patchState`، يمكن إنشاء updaters مخصصة للحالة.

```ts
import { PartialStateUpdater } from '@ngrx/signals';

function setFirstName(
  firstName: string
): PartialStateUpdater<{ user: User }> {
  return (state) => ({ user: { ...state.user, firstName } });
}

const setAdmin = () => ({ isAdmin: true });
```

من السهل اختبار الـ updaters المخصصة، ويمكن إعادة استخدامها في أجزاء مختلفة من التطبيق.

```ts
// Before:
patchState(userState, (state) => ({
  user: { ...state.user, firstName: 'Stevie' },
  isAdmin: true,
}));

// After:
patchState(userState, setFirstName('Stevie'), setAdmin());
```

## الاستخدام {#usage}

### المثال 1: SignalState في component {#example-1-signalstate-in-a-component}

<ngrx-code-example header="counter.ts">

```ts
import { Component } from '@angular/core';
import { signalState, patchState } from '@ngrx/signals';

@Component({
  selector: 'ngrx-counter',
  template: `
    <p>Count: {{ state.count() }}</p>

    <button (click)="increment()">Increment</button>
    <button (click)="decrement()">Decrement</button>
    <button (click)="reset()">Reset</button>
  `,
})
export class Counter {
  readonly state = signalState({ count: 0 });

  increment(): void {
    patchState(this.state, (state) => ({ count: state.count + 1 }));
  }

  decrement(): void {
    patchState(this.state, (state) => ({ count: state.count - 1 }));
  }

  reset(): void {
    patchState(this.state, { count: 0 });
  }
}
```

</ngrx-code-example>

### المثال 2: SignalState في service {#example-2-signalstate-in-a-service}

<ngrx-code-tabs>
<ngrx-code-example header="book-list-store.ts">

```ts
import { inject, Injectable } from '@angular/core';
import { exhaustMap, pipe, tap } from 'rxjs';
import { signalState, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';
import { Book } from './book';

type BookListState = { books: Book[]; isLoading: boolean };

const initialState: BookListState = {
  books: [],
  isLoading: false,
};

@Injectable()
export class BookListStore {
  readonly #booksService = inject(BooksService);
  readonly #state = signalState(initialState);

  readonly books = this.#state.books;
  readonly isLoading = this.#state.isLoading;

  readonly loadBooks = rxMethod<void>(
    pipe(
      tap(() => patchState(this.#state, { isLoading: true })),
      exhaustMap(() => {
        return this.#booksService.getAll().pipe(
          tapResponse({
            next: (books) => patchState(this.#state, { books }),
            error: console.error,
            finalize: () =>
              patchState(this.#state, { isLoading: false }),
          })
        );
      })
    )
  );
}
```

</ngrx-code-example>

<ngrx-code-example header="book-list.ts">

```ts
import { Component, inject } from '@angular/core';
import { BookListStore } from './book-list-store';

@Component({
  selector: 'ngrx-book-list',
  template: `
    <h1>Books</h1>

    @if (store.isLoading()) {
      <p>Loading...</p>
    } @else {
      <ul>
        @for (book of store.books(); track book.id) {
          <li>{{ book.title }}</li>
        }
      </ul>
    }
  `,
  providers: [BookListStore],
})
export class BookList {
  readonly store = inject(BookListStore);

  constructor() {
    this.store.loadBooks();
  }
}
```

</ngrx-code-example>
</ngrx-code-tabs>
