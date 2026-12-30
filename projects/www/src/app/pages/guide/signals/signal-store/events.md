# الأحداث {#events}

يضيف الـ plugin المسمّى Events إلى SignalStore طبقة لإدارة الحالة (state) قائمة على الأحداث (events).
وهو مستوحى من بنية Flux الأصلية، ويجمع أفضل الممارسات والأنماط من NgRx Store وNgRx Effects وRxJS.

<figure>
  <img src="images/guide/signals/app-architecture-with-events-plugin.png" alt="بنية التطبيق مع الـ plugin المسمّى Events" width="100%" height="100%" />
</figure>

تتكوّن بنية التطبيق مع الـ plugin المسمّى Events من اللبنات الآتية:

1. **الحدث (Event):** يصف واقعة تحدث داخل النظام. يُعمل dispatch للأحداث لإطلاق تغييرات الحالة و/أو الـ side effects.
2. **الـ Dispatcher:** event bus يمرّر الأحداث إلى معالجاتها المقابلة في الـ stores.
3. **الـ Store:** يحتوي على معالجات الأحداث التي تدير انتقالات الحالة وتتعامل مع الـ side effects، فيحافظ على تدفق نظيف يمكن التنبؤ به في التطبيق.
4. **العرض (View):** يعكس تغييرات الحالة ويعمل dispatch لأحداث جديدة، ما يتيح تفاعلًا مستمرًا بين واجهة المستخدم والنظام الكامن خلفها.

وبعمل dispatch للأحداث والتفاعل معها، ينفصل الـ _ماذا_ (الحدث الذي وقع) عن الـ _كيف_ (تغييرات الحالة أو الـ side effects الناتجة عنه)، ما يؤدي إلى تدفق بيانات يمكن التنبؤ به وشيفرة أسهل في الصيانة.

<ngrx-docs-alert type="help">

يكفي أسلوب SignalStore الافتراضي لأغلب حالات الاستخدام، لكن الـ plugin المسمّى Events يتفوق في السيناريوهات الأكثر تقدمًا، التي تتطلب تنسيقًا بين عدة stores أو تستفيد من بنية منفصلة الأجزاء (decoupled).

</ngrx-docs-alert>

## تعريف الـ event creators {#defining-event-creators}

تُعرَّف الـ event creators بالأدوات التي يوفرها الـ plugin المسمّى Events.
وتُستخدم الدالة `event` لتعريف event creator منفرد، بينما تتيح الدالة `eventGroup` تجميع عدة event creators تحت مصدر مشترك.

### استخدام الدالة `event` {#using-event-function}

أبسط طريقة لتعريف event creator هي الدالة `event`،
وهي تأخذ نوع الحدث (event type) ومخطط اختياريًا للـ payload.
وينتج عن استدعاء الـ event creator كائن (object) حدث فيه الخاصية (property) `type`، وفيه الخاصية `payload` إذا عُرِّف payload.

<ngrx-code-example header="book-search-events.ts">

```ts
import { type } from '@ngrx/signals';
import { event } from '@ngrx/signals/events';

export const opened = event('[Book Search Page] Opened');
export const queryChanged = event(
  '[Book Search Page] Query Changed',
  // 👇 The payload type is defined using the `type` function.
  type<string>()
);
```

</ngrx-code-example>

<ngrx-code-example header="books-api-events.ts">

```ts
import { type } from '@ngrx/signals';
import { event } from '@ngrx/signals/events';
import { Book } from './book';

export const loadedSuccess = event(
  '[Books API] Loaded Success',
  type<Book[]>()
);
export const loadedFailure = event(
  '[Books API] Loaded Failure',
  type<string>()
);
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

يُوصى باستخدام النمط "[Source] EventName" عند تعريف نوع الحدث.

</ngrx-docs-alert>

كل ثابت (constant) مُصدَّر من هذه الثوابت هو دالة (function) event creator.
وعند استدعائها تُرجع كائن حدث عاديًا.
فمثلًا، يُرجع استدعاء `opened()` الكائن `{ type: '[Book Search Page] Opened' }`، ويُرجع استدعاء `loadedSuccess([book1, book2])` الكائن `{ type: '[Books API] Loaded Success', payload: [book1, book2] }`.
وتُستخدم الخاصية `type` معرّفًا فريدًا للحدث، وتحمل الخاصية الاختيارية `payload` بيانات إضافية.

### استخدام الدالة `eventGroup` {#using-eventgroup-function}

قد يصبح تعريف أحداث (events) كثيرة لها المصدر نفسه عملًا متكررًا.
وتُستخدم الدالة `eventGroup` لإنشاء مجموعة من الأحداث لها مصدر مشترك.
تأخذ هذه الدالة (function) كائنًا (object) له خاصيتان (properties):

- `source`: يحدد أصل مجموعة الأحداث (مثل 'Book Search Page' و'Books API').
- `events`: قاموس (dictionary) لـ event creators مسمّاة، يحدد كل مفتاح فيه اسم الحدث وتحدد كل قيمة نوع الـ payload.

يُضاف `source` المُمرَّر بادئةً إلى نوع كل event creator في المجموعة.

<ngrx-code-example header="book-search-events.ts">

```ts
import { type } from '@ngrx/signals';
import { eventGroup } from '@ngrx/signals/events';

export const bookSearchEvents = eventGroup({
  source: 'Book Search Page',
  events: {
    // 👇 Defining an event creator without a payload.
    opened: type<void>(),
    queryChanged: type<string>(),
  },
});
```

</ngrx-code-example>

<ngrx-code-example header="books-api-events.ts">

```ts
import { type } from '@ngrx/signals';
import { eventGroup } from '@ngrx/signals/events';
import { Book } from './book';

export const booksApiEvents = eventGroup({
  source: 'Books API',
  events: {
    loadedSuccess: type<Book[]>(),
    loadedFailure: type<string>(),
  },
});
```

</ngrx-code-example>

تُنسَّق أنواع الأحداث تلقائيًا بالصيغة "[Source] EventName".
فمثلًا، يُنتج استدعاء `bookSearchEvents.opened()` الكائن `{ type: '[Book Search Page] opened' }`، ويُنتج استدعاء `booksApiEvents.loadedSuccess([book1, book2])` الكائن `{ type: '[Books API] loadedSuccess', payload: [book1, book2] }`.

## تعريف انتقالات الحالة {#defining-state-transitions}

للتعامل مع انتقالات الحالة (state) استجابةً للأحداث، يوفّر الـ plugin المسمّى Events الـ feature المسمّى `withReducer`.
تُعرَّف الـ case reducers باستخدام الدالة `on`، التي تربط حدثًا (event) أو أكثر بمعالج case reducer.
والمعالج دالة (function) تستقبل الحدث الذي عُمل له dispatch وسيطًا (argument) أول، والحالة الحالية وسيطًا ثانيًا.
وقد تكون القيمة التي يُرجعها معالج الـ case reducer كائن (object) حالة جزئيًا، أو partial state updater، أو مصفوفة (array) من كائنات الحالة الجزئية و/أو الـ updaters.

<ngrx-code-example header="book-search-store.ts">

```ts
import { signalStore, withState } from '@ngrx/signals';
import { on, withReducer } from '@ngrx/signals/events';
import { bookSearchEvents } from './book-search-events';
import { booksApiEvents } from './books-api-events';
import { Book } from './book';

type State = { query: string; books: Book[]; isLoading: boolean };

export const BookSearchStore = signalStore(
  withState<State>({ query: '', books: [], isLoading: false }),
  withReducer(
    on(bookSearchEvents.opened, () => ({ isLoading: true })),
    on(bookSearchEvents.queryChanged, ({ payload: query }) => ({
      query,
      isLoading: true,
    })),
    on(booksApiEvents.loadedSuccess, ({ payload: books }) => ({
      books,
      isLoading: false,
    })),
    on(booksApiEvents.loadedFailure, () => ({ isLoading: false }))
  )
);
```

</ngrx-code-example>

عند عمل dispatch لحدث، يُنفَّذ منطق الـ case reducer المقابل وتُحدَّث حالة SignalStore.

<ngrx-docs-alert type="help">

بالإضافة إلى كائنات الحالة الجزئية، يمكن أيضًا إرجاع partial state updater أو مصفوفة من كائنات الحالة الجزئية و/أو الـ updaters نتيجةً لمعالج الـ case reducer.

```ts
const incrementBy = event(
  '[Counter Page] Increment By',
  type<number>()
);
const increment = event('[Counter Page] Increment');
const incrementBoth = event('[Counter Page] Increment Both');

export const CounterStore = signalStore(
  withState({ count1: 0, count2: 0 }),
  withReducer(
    // 👇 Returning a partial state object.
    on(incrementBy, (event, state) => ({
      count1: state.count1 + event.payload,
    })),
    // 👇 Returning a partial state updater.
    on(increment, () => incrementFirst()),
    // 👇 Returning an array of partial state updaters.
    on(incrementBoth, () => [incrementFirst(), incrementSecond()])
  )
);

function incrementFirst(): PartialStateUpdater<{ count1: number }> {
  return (state) => ({ count1: state.count1 + 1 });
}

function incrementSecond(): PartialStateUpdater<{ count2: number }> {
  return (state) => ({ count2: state.count2 + 1 });
}
```

</ngrx-docs-alert>

## تعريف معالجات الأحداث {#defining-event-handlers}

يمكن تعريف معالجات الأحداث (event handlers)، مثل المعالجات التي تنفّذ side effects غير متزامنة (asynchronous)، باستخدام الـ feature المسمّى `withEventHandlers`.
يقبل هذا الـ feature دالة (function) تستقبل نسخة الـ store وسيطًا (argument)، وتُرجع قاموسًا (dictionary) أو مصفوفة (array) من معالجات الأحداث.
يُعرَّف كل معالج حدث على أنه observable يتفاعل مع أحداث محددة عبر الـ service المسمّى `Events`.
يوفّر هذا الـ service الدالة `on` التي تُرجع observable للأحداث التي عُمل لها dispatch، بعد تصفيتها بأنواع الأحداث المحددة.
وإذا أرجع معالج الحدث حدثًا جديدًا، فيُعمل له dispatch تلقائيًا.

<ngrx-code-example header="book-search-store.ts">

```ts
// ... other imports
import { switchMap, tap } from 'rxjs';
import { Events, withEventHandlers } from '@ngrx/signals/events';
import { mapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';

export const BookSearchStore = signalStore(
  // ... other features
  withEventHandlers(
    (
      store,
      events = inject(Events),
      booksService = inject(BooksService)
    ) => ({
      loadBooksByQuery$: events
        .on(bookSearchEvents.opened, bookSearchEvents.queryChanged)
        .pipe(
          switchMap(() =>
            booksService.getByQuery(store.query()).pipe(
              mapResponse({
                next: (books) => booksApiEvents.loadedSuccess(books),
                error: (error: { message: string }) =>
                  booksApiEvents.loadedFailure(error.message),
              })
            )
          )
        ),
      logError$: events
        .on(booksApiEvents.loadedFailure)
        .pipe(tap(({ payload }) => console.error(payload))),
    })
  )
);
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

بالإضافة إلى الـ service المسمّى `Events`، يمكن تعريف معالجات الأحداث بالاستماع إلى أي مصدر observable آخر.
ويمكن أيضًا إرجاع مصفوفة من المعالجات من الـ feature المسمّى `withEventHandlers`.

```ts
// ... other imports
import { exhaustMap, tap, timer } from 'rxjs';
import { withEventHandlers } from '@ngrx/signals/events';
import { mapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';

export const BookSearchStore = signalStore(
  // ... other features
  withEventHandlers((store, booksService = inject(BooksService)) => [
    timer(0, 30_000).pipe(
      exhaustMap(() =>
        booksService.getAll().pipe(
          mapResponse({
            next: (books) => booksApiEvents.loadedSuccess(books),
            error: (error: { message: string }) =>
              booksApiEvents.loadedFailure(error.message),
          })
        )
      )
    ),
    events
      .on(booksApiEvents.loadedFailure)
      .pipe(tap(({ payload }) => console.error(payload))),
  ])
);
```

</ngrx-docs-alert>

<ngrx-docs-alert type="inform">

يمكن أيضًا استخدام الـ feature المسمّى `withEventHandlers` لتنفيذ انتقالات حالة (state) مخصصة في الحالات التي لا يلبّي فيها `withReducer` المتطلبات بالكامل.
ولهذا الغرض يُوصى بالـ service المسمّى `ReducerEvents`، لأنه يستقبل الأحداث التي عُمل لها dispatch قبل الـ service المسمّى `Events`.
وهذا يضمن تطبيق انتقالات الحالة قبل أن تتفاعل معالجات الأحداث الأخرى.

```ts
// ... other imports
import {
  ReducerEvents,
  withEventHandlers,
} from '@ngrx/signals/events';

const counterPageEvents = eventGroup({
  source: 'Counter Page',
  events: {
    increment: type<void>(),
    set: type<number>(),
  },
});

export const CounterStore = signalStore(
  withState({ count: 0 }),
  withEventHandlers((store, events = inject(ReducerEvents)) => [
    events
      .on(counterPageEvents.increment)
      .pipe(
        tap(() => patchState(store, { count: store.count() + 1 }))
      ),
    events
      .on(counterPageEvents.set)
      .pipe(
        tap(({ payload }) => patchState(store, { count: payload }))
      ),
  ])
);
```

</ngrx-docs-alert>

## قراءة الحالة {#reading-state}

لا يغيّر الـ plugin المسمّى Events طريقة عرض الحالة (state) أو استهلاكها.
فهو يغيّر فقط طريقة تحديثها (عبر الـ reducers بدلًا من استدعاء الدوال (functions) مباشرةً).
لذلك يمكن للـ components الوصول إلى الحالة والـ computed signals عبر نسخة الـ store.

<ngrx-code-example header="book-search.ts">

```ts
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookSearchStore } from './book-search-store';

@Component({
  selector: 'ngrx-book-search',
  imports: [FormsModule],
  template: `
    <h1>Search Books</h1>

    <input type="text" [ngModel]="store.query()" />

    @if (store.isLoading()) {
      <p>Loading...</p>
    }

    <ul>
      @for (book of store.books(); track book.id) {
        <li>{{ book.title }}</li>
      }
    </ul>
  `,
  providers: [BookSearchStore],
})
export class BookSearch {
  readonly store = inject(BookSearchStore);
}
```

</ngrx-code-example>

## عمل dispatch للأحداث {#dispatching-events}

بعد تعريف الأحداث (events) ومعالجاتها المقابلة، تبقى خطوة واحدة هي عمل dispatch للأحداث استجابةً لتفاعلات المستخدم أو لمحفزات أخرى.
ويتيح عمل dispatch لحدث لأي reducers أو معالجات أحداث مطابقة أن تعالجه وفق ما يلزم.

### استخدام الـ service المسمّى `Dispatcher` {#using-dispatcher-service}

لبدء تغييرات الحالة (state) أو الـ side effects، يمكن عمل dispatch للأحداث (events) باستخدام الـ service المسمّى `Dispatcher`.
وهو يوفّر الدالة `dispatch` التي تستقبل حدثًا.

<ngrx-code-example header="book-search.ts">

```ts
// ... other imports
import { Dispatcher } from '@ngrx/signals/events';
import { bookSearchEvents } from './book-search-events';

@Component({
  // ... component config
  template: `
    <h1>Search Books</h1>

    <input
      type="text"
      [ngModel]="store.query()"
      (ngModelChange)="changeQuery($event)"
    />

    <!-- ... rest of the template -->
  `,
})
export class BookSearch {
  readonly dispatcher = inject(Dispatcher);
  readonly store = inject(BookSearchStore);

  constructor() {
    this.dispatcher.dispatch(bookSearchEvents.opened());
  }

  changeQuery(query: string): void {
    this.dispatcher.dispatch(bookSearchEvents.queryChanged(query));
  }
}
```

</ngrx-code-example>

### استخدام الدالة `injectDispatch` {#using-injectdispatch-function}

قد يؤدي حقن الـ service المسمّى `Dispatcher` يدويًا واستدعاء `dispatch` لكل حدث (event) إلى شيفرة متكررة.
ولتبسيط ذلك، يوفّر الـ plugin المسمّى Events الأداة `injectDispatch`.
وعند استدعائها بقاموس (dictionary) من الـ event creators، تُرجع هذه الدالة كائنًا (object) يعكس بنية تعريفات الأحداث.
وكل عضو في الكائن المُرجَع هو دالة تنشئ الحدث المقابل وتعمل له dispatch تلقائيًا عند استدعائها.

<ngrx-code-example header="book-search.ts">

```ts
// ... other imports
import { injectDispatch } from '@ngrx/signals/events';

@Component({
  // ... component config
  template: `
    <h1>Search Books</h1>

    <input
      type="text"
      [ngModel]="store.query()"
      (ngModelChange)="dispatch.queryChanged($event)"
    />

    <!-- ... rest of the template -->
  `,
})
export class BookSearch {
  readonly dispatch = injectDispatch(bookSearchEvents);
  readonly store = inject(BookSearchStore);

  constructor() {
    this.dispatch.opened();
  }
}
```

</ngrx-code-example>

## الأحداث ذات النطاق {#scoped-events}

افتراضيًا، تعمل الـ services المسمّاة `Dispatcher` و`Events` في نطاق عام (global scope)، تُعالَج فيه جميع الأحداث (events) التي عُمل لها dispatch على مستوى التطبيق كله.
وفي بعض الحالات ينبغي عزل معالجة الأحداث في feature معين أو في شجرة component فرعية.
ومن الأمثلة المعتادة سيناريوهات إدارة الحالة (state) المحلية التي ينبغي أن تبقى فيها الأحداث داخل feature محدد، وبنى micro-frontend التي يحتاج فيها كل module بعيد إلى نطاق أحداث معزول خاص به.
ولدعم ذلك، يوفّر الـ plugin المسمّى Events آلية مدمجة للأحداث ذات النطاق (scoped events).

### إنشاء نطاق محلي {#creating-local-scope}

يمكن إنشاء نطاق أحداث (events) جديد على مستوى feature أو component باستخدام الدالة `provideDispatcher()`.
وأي أحداث يُعمل لها dispatch داخل هذا الحد تنتمي إلى النطاق المحلي ما لم تُمرَّر صراحةً إلى نطاق آخر.

وعند عمل dispatch لحدث، يمكن اختيار النطاق صراحةً باستخدام إعدادات الـ dispatch:

- `self` (الافتراضي): حدث يُعمل له dispatch ويُعالَج داخل النطاق المحلي فقط.
- `parent`: حدث يُمرَّر إلى الـ dispatcher الأب.
- `global`: حدث يُمرَّر إلى الـ dispatcher العام.

<ngrx-code-example header="book-search.ts">

```ts
// ... other imports
import { provideDispatcher } from '@ngrx/signals/events';

@Component({
  // ... component config
  providers: [
    // 👇 Provide local `Dispatcher` and `Events` services
    // at the `BookSearch` injector level.
    provideDispatcher(),
    BookSearchStore,
  ],
})
export class BookSearch {
  readonly store = inject(BookSearchStore);
  readonly dispatch = injectDispatch(bookSearchEvents);

  constructor() {
    // 👇 Dispatch event to the local scope.
    this.dispatch.opened();
  }

  changeQuery(query: string): void {
    // 👇 Dispatch event to the parent scope.
    this.dispatch({ scope: 'parent' }).queryChanged(query);
  }

  triggerRefresh(): void {
    // 👇 Dispatch event to the global scope.
    this.dispatch({ scope: 'global' }).refreshTriggered();
  }
}
```

</ngrx-code-example>

يتبع تدفق الأحداث داخل النطاقات قاعدة رؤية هرمية، أي أن الـ service المسمّى `Events` يستقبل الأحداث التي عُمل لها dispatch في نطاقه، والأحداث التي عُمل لها dispatch في أي نطاق أب، بما فيه النطاق العام.
أما الأحداث التي يُعمل لها dispatch محليًا فلا تكون مرئية للنطاقات الأعلى.

<ngrx-docs-alert type="help">

عند استخدام `Dispatcher`، يمكن تمرير النطاق وسيطًا (argument) ثانيًا للدالة `dispatch`.

```ts
@Component({
  // ... component config
  providers: [provideDispatcher(), CounterStore],
})
export class Counter {
  readonly dispatcher = inject(Dispatcher);

  increment(): void {
    this.dispatcher.dispatch(counterPageEvents.increment(), {
      scope: 'parent',
    });
  }

  incrementBy(count: number): void {
    this.dispatcher.dispatch(counterPageEvents.incrementBy(count), {
      scope: 'global',
    });
  }
}
```

</ngrx-docs-alert>

### الأحداث ذات النطاق في معالجات الأحداث {#scoped-events-in-event-handlers}

يمكن أيضًا عمل dispatch للأحداث (events) ذات النطاق من معالجات الأحداث. ويوفّر الـ plugin المسمّى Events ما يأتي:

- `toScope`: تمرّر الحدث المُرجَع إلى النطاق المحدد.
- `mapToScope`: operator من RxJS يطبّق تمرير النطاق على جميع الأحداث المُرجَعة داخل المعالج.

<ngrx-code-example header="book-search-store.ts">

```ts
// ... other imports
import { mapToScope, toScope } from '@ngrx/signals/events';

export const BookSearchStore = signalStore(
  // ... other features
  withEventHandlers(
    (
      store,
      events = inject(Events),
      booksService = inject(BooksService)
    ) => ({
      loadBooksByQuery$: events
        .on(bookSearchEvents.queryChanged)
        .pipe(
          switchMap(({ payload: query }) =>
            booksService.getByQuery(query).pipe(
              mapResponse({
                // 👇 Dispatch `loadedSuccess` to the current scope.
                next: (books) => booksApiEvents.loadedSuccess(books),
                // 👇 Dispatch `loadedFailure` to the global scope.
                error: (error: { message: string }) => [
                  booksApiEvents.loadedFailure(error.message),
                  toScope('global'),
                ],
              })
            )
          )
        ),
      loadBookById$: events.on(bookSearchEvents.bookSelected).pipe(
        exhaustMap(({ payload: bookId }) =>
          booksService.getById(bookId).pipe(
            mapResponse({
              next: (book) => booksApiEvents.loadedByIdSuccess(book),
              error: (error: { message: string }) =>
                booksApiEvents.loadedByIdFailure(error.message),
            }),
            // 👇 Dispatch all returned events to the parent scope.
            mapToScope('parent')
          )
        )
      ),
    })
  )
);
```

</ngrx-code-example>
