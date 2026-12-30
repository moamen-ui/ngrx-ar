# الخصائص المخصصة للـ Store {#custom-store-properties}

يمكن استخدام الـ feature المسمّى `withProps` لإضافة خصائص ثابتة (static properties) أو observables أو dependencies أو أي خصائص مخصصة أخرى إلى الـ SignalStore.
وهو يقبل دالة (function) factory تُرجع كائنًا (object) يحتوي على خصائص إضافية للـ store.
وتستقبل دالة الـ factory كائنًا وسيطًا (argument) يحتوي على state signals والخصائص المعرّفة سابقًا والدوال.

## إتاحة الـ observables {#exposing-observables}

يفيد `withProps` في إتاحة observables من الـ SignalStore، ويمكن أن تكون نقاط تكامل مع الـ APIs المبنية على RxJS:

<ngrx-code-example header="books-store.ts">

```ts
import { toObservable } from '@angular/core/rxjs-interop';
import { signalStore, withProps, withState } from '@ngrx/signals';
import { Book } from './book';

type BooksState = {
  books: Book[];
  isLoading: boolean;
};

export const BooksStore = signalStore(
  withState<BooksState>({ books: [], isLoading: false }),
  withProps(({ isLoading }) => ({
    isLoading$: toObservable(isLoading),
  }))
);
```

</ngrx-code-example>

## تجميع الـ dependencies {#grouping-dependencies}

يمكن تجميع الـ dependencies المطلوبة في عدة features للـ store باستخدام `withProps`:

<ngrx-code-example header="books-store.ts">

```ts
import { inject } from '@angular/core';
import { signalStore, withProps, withState } from '@ngrx/signals';
import { Logger } from './logger';
import { BooksService } from './books-service';
import { Book } from './book';

type BooksState = {
  books: Book[];
  isLoading: boolean;
};

export const BooksStore = signalStore(
  withState<BooksState>({ books: [], isLoading: false }),
  withProps(() => ({
    booksService: inject(BooksService),
    logger: inject(Logger),
  })),
  withMethods(({ booksService, logger, ...store }) => ({
    async loadBooks(): Promise<void> {
      logger.debug('Loading books...');
      patchState(store, { isLoading: true });

      const books = await booksService.getAll();
      logger.debug('Books loaded successfully', books);

      patchState(store, { books, isLoading: false });
    },
  })),
  withHooks({
    onInit({ logger }) {
      logger.debug('BooksStore initialized');
    },
  })
);
```

</ngrx-code-example>
