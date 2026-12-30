# الاختبار {#testing}

### استخدام Mock Store {#using-a-mock-store}

تسجّل الدالة (function) `provideMockStore()` providers تتيح لك عمل mock للـ `Store` عند اختبار وظائف لها dependency على `Store` دون إعداد reducers.
ويمكنك بسهولة كتابة اختبارات تتحقق من السلوك المقابل للقطة (snapshot) معينة من الحالة (state).

<ngrx-docs-alert type="help">

**ملاحظة:** كل الـ actions التي يُعمل لها dispatch لا تؤثر في الحالة، لكن يمكنك رؤيتها في الـ stream المسمّى `scannedActions$`.

</ngrx-docs-alert>

الاستخدام:

<ngrx-code-example header="auth.guard.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { TestScheduler } from 'rxjs/testing';

import { AuthGuard } from '../guards/auth.guard';

describe('Auth Guard', () => {
  let guard: AuthGuard;
  let store: MockStore;
  let testScheduler: TestScheduler;
  const initialState = { loggedIn: false };

  beforeEach(() => {
    testScheduler = new TestScheduler((actual, expected) => {
      expect(actual).toEqual(expected);
    });

    TestBed.configureTestingModule({
      imports: [
        // any modules needed
      ],
      providers: [
        AuthGuard,
        provideMockStore({ initialState }),
        // other providers
      ],
    });

    store = TestBed.inject(MockStore);
    guard = TestBed.inject(AuthGuard);
  });

  it('should return false if the user state is not logged in', () => {
    testScheduler.run(({ expectObservable }) => {
      expectObservable(guard.canActivate()).toBe('(a|)', { a: false });
    });
  });

  it('should return true if the user state is logged in', () => {
    store.setState({ loggedIn: true });

    testScheduler.run(({ expectObservable }) => {
      expectObservable(guard.canActivate()).toBe('(a|)', { a: true });
    });
  });
});
```

</ngrx-code-example>

### استخدام Mock Selectors {#using-mock-selectors}

يتيح `MockStore` أيضًا عمل mock لـ selectors منفردة بحيث تُرجع قيمة تمررها، وذلك باستدعاء `overrideSelector()`. فعندما يستدعي `select` الـ selector، تُستبدل القيمة المُرجَعة بالقيمة التي مرّرتها، أيًّا كانت الحالة (state) الحالية في الـ store.

تُرجع `overrideSelector()` كائنًا (object) من النوع `MemoizedSelector`. ولتحديث الـ mock selector بحيث يُرجع قيمة مختلفة، استخدم الدالة `setResult()` الخاصة بالـ `MemoizedSelector`. وتحديث قيمة الـ mock لـ selector لا يجعله يصدر قيمة تلقائيًا. ولجعل كل الـ selectors تصدر قيمة من جديد استدعِ `MockStore.refreshState()` بعد تحديث الـ selectors المطلوبة.

تدعم `overrideSelector()` عمل mock لـ `select` (المستخدمة في RxJS pipe) ولدالة `select` الخاصة بنسخة `Store`، باستخدام سلسلة نصية (string) أو selector.

الاستخدام:

<ngrx-code-example header="src/app/state/books.selectors.ts" path="testing-store/src/app/state/books.selectors.ts">

</ngrx-code-example>

<ngrx-code-example header="src/app/app.component.spec.ts (Using Mock Selectors)" path="testing-store/src/app/app.component.spec.ts" region="mockSelector">

</ngrx-code-example>

في هذا المثال المبني على [الدليل التفصيلي](guide/store/walkthrough)، نعمل mock للـ selector المسمّى `selectBooks` باستخدام `overrideSelector`، ونمرر إليها الـ selector `selectBooks` مع قيمة mock افتراضية مُرجَعة هي مصفوفة (array) من الكتب. وبالمثل نعمل mock للـ selector `selectBookCollection` ونمرره مع مصفوفة أخرى. وفي الاختبار نستخدم `setResult()` لتحديث الـ mock selectors كي تُرجع مصفوفات جديدة، ثم نستخدم `MockStore.refreshState()` لجعل الـ selectors `selectBooks` و`selectBookCollection` تصدر قيمة من جديد.

يمكنك إعادة ضبط الـ selectors باستدعاء `MockStore.resetSelectors()` في الـ hook المسمّى `afterEach()`.

<ngrx-code-example header="src/app/app.component.spec.ts (Reset Mock Selector)" path="testing-store/src/app/app.component.spec.ts" region="resetMockSelector">

</ngrx-code-example>

### اختبار التكامل {#integration-testing}

يجب أن يتحقق اختبار التكامل (integration test) من أن الـ `Store` يعمل بتناسق مع الـ components والـ services التي تحقن `Store`. ولا يعمل اختبار التكامل mock للـ store ولا لـ selectors منفردة كما تفعل اختبارات الوحدة (unit tests)، بل يدمج `Store` فعليًا باستخدام `StoreModule.forRoot` في إعدادات `TestBed`. فيما يلي جزء من اختبار تكامل للـ `AppComponent` الذي قُدّم في [الدليل التفصيلي](guide/store/walkthrough).

<ngrx-code-example header="src/app/tests/integration.spec.ts (Integrate Store)" path="testing-store/src/app/integration.spec.ts" region="integrate">

</ngrx-code-example>

يجهّز اختبار التكامل الـ `Store` المطلوب باستيراد `StoreModule`. وفي هذا الجزء من المثال نتحقق من أن النقر على الزر `add` يعمل dispatch للـ action المقابل، وأن الـ selector المسمّى `collection` يُصدر القيمة الصحيحة.

<ngrx-code-example header="src/app/tests/integration.spec.ts (addButton Test)" path="testing-store/src/app/integration.spec.ts" region="addTest">

</ngrx-code-example>

### اختبار الـ selectors {#testing-selectors}

يمكنك استخدام دالة (function) الـ projector التي يستخدمها الـ selector بالوصول إلى الخاصية (property) `.projector`. يختبر المثال التالي الـ selector المسمّى `books` من [الدليل التفصيلي](guide/store/walkthrough).

<ngrx-code-example header="src/app/state/books.selectors.spec.ts" path="testing-store/src/app/state/books.selectors.spec.ts">

</ngrx-code-example>

### اختبار الـ reducers {#testing-reducers}

يختبر المثال التالي الـ reducer المسمّى `booksReducer` من [الدليل التفصيلي](guide/store/walkthrough). في الاختبار الأول نتحقق من أن الحالة (state) تُرجع المرجع نفسه عندما لا يفترض أن يعالج الـ reducer الـ action (action غير معروف). ويتحقق الاختبار الثاني من أن الـ action المسمّى `retrievedBookList` يحدّث الحالة ويُرجع نسخة جديدة منها.

<ngrx-code-example header="src/app/state/books.reducer.spec.ts" path="testing-store/src/app/state/books.reducer.spec.ts">

</ngrx-code-example>

### الاختبار بدون `TestBed` {#testing-without-testbed}

يمكن أيضًا استخدام الدالة `provideMockStore()` مع `Injector.create`:

<ngrx-code-example header="books.component.spec.ts">

```ts
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { Injector } from '@angular/core';

describe('Books Component', () => {
  let store: MockStore;
  const initialState = { books: ['Book 1', 'Book 2', 'Book 3'] };

  beforeEach(() => {
    const injector = Injector.create({
      providers: [provideMockStore({ initialState })],
    });

    store = injector.get(MockStore);
  });
});
```

</ngrx-code-example>

وثمة خيار آخر لإنشاء `MockStore` بدون `TestBed`، وهو استدعاء الدالة `createMockStore()`:

<ngrx-code-example header="books.component.spec.ts">

```ts
import { MockStore, createMockStore } from '@ngrx/store/testing';

describe('Books Component', () => {
  let store: MockStore;
  const initialState = { books: ['Book 1', 'Book 2', 'Book 3'] };

  beforeEach(() => {
    store = createMockStore({ initialState });
  });
});
```

</ngrx-code-example>
