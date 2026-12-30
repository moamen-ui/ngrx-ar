# Feature Creators {#feature-creators}

<div class="video-container">
  <div class="video-responsive-wrapper">
    <iframe
      src="https://www.youtube.com/embed/bHw8SV4SNUU"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      frameborder="0"
    ></iframe>
  </div>
</div>

## ما هو الـ feature في NgRx؟ {#what-is-an-ngrx-feature?}

هناك ثلاث لبنات أساسية لإدارة الحالة (state) العامة باستخدام `@ngrx/store`: الـ actions والـ reducers والـ selectors.
فلكل feature state نُنشئ reducer يعالج انتقالات الحالة بناءً على الـ actions التي عُمل لها dispatch،
وselectors للحصول على state slices من الـ feature state. كما نحتاج إلى تعريف اسم للـ feature لازم لتسجيل
الـ feature reducer في الـ store الخاص بـ NgRx. ولذلك يمكننا اعتبار الـ feature في NgRx تجميعًا لاسم الـ feature
والـ feature reducer والـ selectors الخاصة بالـ feature state المعيّن.

## استخدام feature creator {#using-feature-creator}

تقلل الدالة (function) `createFeature` الشيفرة المتكررة في ملفات الـ selectors، إذ تولّد feature selector وselectors فرعية
لكل خاصية (property) من خصائص الـ feature state. وتستقبل كائنًا (object) يحتوي على اسم الـ feature والـ feature reducer كوسيط (argument) للإدخال:

<ngrx-code-example header="books.reducer.ts">

```ts
import { createFeature, createReducer, on } from '@ngrx/store';
import { Book } from './book.model';

import * as BookListPageActions from './book-list-page.actions';
import * as BooksApiActions from './books-api.actions';

interface State {
  books: Book[];
  loading: boolean;
}

const initialState: State = {
  books: [],
  loading: false,
};

export const booksFeature = createFeature({
  name: 'books',
  reducer: createReducer(
    initialState,
    on(BookListPageActions.enter, (state) => ({
      ...state,
      loading: true,
    })),
    on(BooksApiActions.loadBooksSuccess, (state, { books }) => ({
      ...state,
      books,
      loading: false,
    }))
  ),
});

export const {
  name, // feature name
  reducer, // feature reducer
  selectBooksState, // feature selector
  selectBooks, // selector for `books` property
  selectLoading, // selector for `loading` property
} = booksFeature;
```

</ngrx-code-example>

يحتوي الكائن المنشأ بالدالة `createFeature` على اسم الـ feature والـ feature reducer وfeature selector،
وselector لكل خاصية من خصائص الـ feature state. تحمل كل الـ selectors المولَّدة البادئة "select"، ويحمل الـ feature selector
اللاحقة "State". في هذا المثال اسم الـ feature selector هو `selectBooksState`، حيث "books" هو اسم الـ feature.
وأسماء الـ selectors الفرعية هي `selectBooks` و`selectLoading`، بناءً على أسماء خصائص الـ feature state الخاصة بـ books.

يمكن استخدام الـ selectors المولَّدة بصورة مستقلة، أو لإنشاء selectors أخرى:

<ngrx-code-example header="books.selectors.ts">

```ts
import { createSelector } from '@ngrx/store';
import { booksFeature } from './books.reducer';

export const selectBookListPageViewModel = createSelector(
  booksFeature.selectBooks,
  booksFeature.selectLoading,
  (books, loading) => ({ books, loading })
);
```

</ngrx-code-example>

## توفير selectors إضافية {#providing-extra-selectors}

يمكن استخدام `createFeature` أيضًا لتوفير selectors إضافية للـ feature state بالخيار `extraSelectors`:

<ngrx-code-example header="books.feature.ts">

```ts
import { createFeature, createReducer, on } from '@ngrx/store';
import { Book } from './book.model';

import * as BookListPageActions from './book-list-page.actions';

interface State {
  books: Book[];
  query: string;
}

const initialState: State = {
  books: [],
  query: '',
};

export const booksFeature = createFeature({
  name: 'books',
  reducer: createReducer(
    initialState,
    on(BookListPageActions.search, (state, action) => ({
      ...state,
      query: action.query,
    }))
  ),
  extraSelectors: ({ selectQuery, selectBooks }) => ({
    selectFilteredBooks: createSelector(
      selectQuery,
      selectBooks,
      (query, books) =>
        books.filter((book) => book.title.includes(query))
    ),
  }),
});
```

</ngrx-code-example>

يقبل الخيار `extraSelectors` دالة (function) تأخذ الـ selectors المولَّدة كوسائط (arguments) وتُرجع كائنًا (object) بكل الـ selectors الإضافية. ويمكننا استخدامه لتعريف أي عدد نحتاجه من الـ selectors الإضافية.

### إعادة استخدام الـ selectors الإضافية {#reusing-extra-selectors}

يمكن إعادة استخدام الـ selectors الإضافية بتعريف factory للـ `extraSelectors` على النحو التالي:

<ngrx-code-example header="books.feature.ts">

```ts
import { createFeature, createReducer, on } from '@ngrx/store';
import { Book } from './book.model';

import * as BookListPageActions from './book-list-page.actions';

interface State {
  books: Book[];
  query: string;
}

const initialState: State = {
  books: [],
  query: '',
};

export const booksFeature = createFeature({
  name: 'books',
  reducer: createReducer(
    initialState,
    on(BookListPageActions.search, (state, action) => ({
      ...state,
      query: action.query,
    }))
  ),
  extraSelectors: ({ selectQuery, selectBooks }) => {
    const selectFilteredBooks = createSelector(
      selectQuery,
      selectBooks,
      (query, books) =>
        books.filter((book) => book.title.includes(query))
    );
    const selectFilteredBooksWithRating = createSelector(
      selectFilteredBooks,
      (books) => books.filter((book) => book.ratingsCount >= 1)
    );

    return { selectFilteredBooks, selectFilteredBooksWithRating };
  },
});
```

</ngrx-code-example>

## تسجيل الـ feature {#feature-registration}

يمكن تسجيل الـ feature reducer في الـ store بتمرير كائن (object) الـ feature كاملًا إلى الدالة `StoreModule.forFeature`:

<ngrx-code-example header="books.module.ts">

```ts
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';

import { booksFeature } from './books.reducer';

@NgModule({
  imports: [StoreModule.forFeature(booksFeature)],
})
export class BooksModule {}
```

</ngrx-code-example>

### استخدام الـ Standalone API {#using-the-standalone-api}

يمكن تسجيل الـ feature باستخدام الـ standalone APIs إذا كنت تشغّل تطبيق Angular بالاعتماد على ميزات standalone.

<ngrx-code-example header="main.ts">

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore, provideState } from '@ngrx/store';

import { AppComponent } from './app.component';
import { booksFeature } from './books.reducer';

bootstrapApplication(AppComponent, {
  providers: [provideStore(), provideState(booksFeature)],
});
```

</ngrx-code-example>

ويمكن أيضًا تسجيل الـ feature states في المصفوفة (array) `providers` ضمن إعدادات الـ route.

<ngrx-code-example header="books-routes.ts">

```ts
import { Route } from '@angular/router';
import { provideState } from '@ngrx/store';

import { booksFeature } from './books.reducer';

export const routes: Route[] = [
  {
    path: 'books',
    providers: [provideState(booksFeature)],
  },
];
```

</ngrx-code-example>

## القيود {#restrictions}

لا يمكن استخدام الدالة (function) `createFeature` مع الـ features التي تحتوي حالتها (state) على خصائص (properties) اختيارية.
أي يجب تمرير كل خصائص الحالة إلى كائن (object) الحالة الابتدائية.

فإذا كانت الحالة تحتوي على خصائص اختيارية:

<ngrx-code-example header="books.reducer.ts">

```ts
interface State {
  books: Book[];
  activeBookId?: string;
}

const initialState: State = {
  books: [],
};
```

</ngrx-code-example>

فيجب استبدال كل رمز اختياري (`?`) بـ `| null` أو `| undefined`:

<ngrx-code-example header="books.reducer.ts">

```ts
interface State {
  books: Book[];
  activeBookId: string | null;
  // or activeBookId: string | undefined;
}

const initialState: State = {
  books: [],
  activeBookId: null,
  // or activeBookId: undefined,
};
```

</ngrx-code-example>
