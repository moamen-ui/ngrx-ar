# الاختبار {#testing}

## دوال مساعدة للاختبار {#test-helpers}

### `provideMockActions` {#providemockactions}

يعمل الـ effect subscribe في الـ observable `Actions` لتنفيذ الـ side effects.
توفّر `provideMockActions` provider وهميًا (mock) للـ observable `Actions` ليُعمل له subscribe، لكل اختبار على حدة.

<ngrx-code-example header="my.effects.spec.ts">

```ts
import { provideMockActions } from '@ngrx/effects/testing';

let actions$ = new Observable<Action>();

TestBed.configureTestingModule({
  providers: [provideMockActions(() => actions$)],
});
```

</ngrx-code-example>

ثم نُسند في حالات الاختبار المتغير (variable) `actions$` إلى stream من الـ actions.

<ngrx-code-example header="my.effects.spec.ts">

```ts
// by creating an Observable
actions$ = of({ type: 'Action One' });

// or by using a marble diagram
actions$ = hot('--a-', { a: { type: 'Action One' } });
```

</ngrx-code-example>

### الـ effects ذات المعاملات {#effects-with-parameters}

في الـ effects المعتمدة على الوقت، مثل `debounceTime`، يجب أن نتمكن من استبدال الـ scheduler الافتراضي في RxJS بـ `TestScheduler` أثناء الاختبار.
لهذا ننشئ الـ effect على شكل دالة (function) لها معاملات (parameters). وبذلك يمكننا إعطاء الـ effect قيمًا افتراضية لمعاملاته، ثم استبدالها لاحقًا في حالات الاختبار.

وتتيح هذه الممارسة أيضًا إخفاء تفاصيل تنفيذ الـ effect.
ففي اختبار `debounceTime` يمكننا ضبط مدة الـ debounce على قيمة نتحكم فيها.

<ngrx-code-example header="my.effects.ts">

```ts
search$ = createEffect(() => ({
  // assign default values
  debounce = 300,
  scheduler = asyncScheduler
} = {}) =>
  this.actions$.pipe(
    ofType(BookActions.search),
    debounceTime(debounce, scheduler),
    ...
  )
);
```

</ngrx-code-example>

<ngrx-code-example header="my.effects.spec.ts">

```ts
// override the default values
effects.search$({
  debounce: 30,
  scheduler: getTestScheduler(),
});
```

</ngrx-code-example>

## ممارسات الاختبار {#testing-practices}

### الـ marble diagrams {#marble-diagrams}

يفيد اختبار الـ effects عبر الـ marble diagrams خاصةً عندما يكون الـ effect حساسًا للوقت أو عندما يتضمن سلوكًا كثيرًا.

<ngrx-code-example header="my.effects.spec.ts">

```ts
// create an actions stream to represent a user that is typing
actions$ = hot('-a-b-', {
  a: { type: '[Customers Page] Search Customers', name: 'J' },
  b: { type: '[Customers Page] Search Customers', name: 'Jes' },
})

// mock the service to prevent an HTTP request to return an array of customers
customersServiceSpy.searchCustomers.and.returnValue(
  cold('--a|', { a: [...] })
);

// expect the first action to debounce and not to dispatch
// expect the second action to result in a SUCCESS action
const expected = hot('-------a', {
  a: {
    type: '[Customers API] Search Customers Success',
    customers: [...],
  },
});

expect(
  effects.searchCustomers$({
    debounce: 20,
    scheduler: getTestScheduler(),
  })
).toBeObservable(expected);
```

</ngrx-code-example>

### باستخدام `TestScheduler` {#with-testscheduler}

يمكن تشغيل اختبارات الـ marble باستخدام [`TestScheduler` من RxJS](https://rxjs.dev/guide/testing/marble-testing).

لاستخدام `TestScheduler` علينا أولًا إنشاء نسخة منه،
ويمكن ذلك داخل حالة الاختبار أو داخل كتلة `beforeEach`.

<ngrx-code-example header="my.effects.spec.ts">

```ts
import { TestScheduler } from 'rxjs/testing';

let testScheduler: TestScheduler;

beforeEach(() => {
  testScheduler = new TestScheduler((actual, expected) => {
    expect(actual).toEqual(expected);
  });
});
```

</ngrx-code-example>

يوفّر `TestScheduler` الدالة `run` التي تتوقع callback، وفيها نكتب اختبار الـ effect.
ويوفّر هذا الـ callback دوال مساعدة لمحاكاة (mock) الـ observable streams، ودوال مساعدة للتحقق من ناتج الـ stream.

<ngrx-code-example header="my.effects.spec.ts">

```ts
// more info about the API can be found at https://rxjs.dev/guide/testing/marble-testing#api
testScheduler.run(({ cold, hot, expectObservable }) => {
  // use the `hot` and `cold` helper methods to create the action and service streams
  actions$ = hot('-a', { a : { type: '[Customers Page] Get Customers' }});
  customersServiceSpy.getAllCustomers.and.returnValue(cold('--a|', { a: [...] }));

  // use the `expectObservable` helper method to assert if the output matches the expected output
  expectObservable(effects.getAll$).toBe('---c', {
    c: {
      type: '[Customers API] Get Customers Success',
      customers: [...],
    }
  });
});
```

</ngrx-code-example>

باستخدام `TestScheduler` يمكننا أيضًا اختبار الـ effects المعتمدة على scheduler.
فبدل إنشاء الـ effect على شكل دالة لاستبدال خصائصه في حالات الاختبار، كما في [الـ effects ذات المعاملات](#effects-with-parameters)، يمكننا إعادة كتابة حالة الاختبار باستخدام `TestScheduler`.

<ngrx-code-example header="my.effects.spec.ts">

```ts
testScheduler.run(({ cold, hot, expectObservable }) => {
  // create an actions stream to represent a user that is typing
  actions$ = hot('-a-b-', {
    a: { type: '[Customers Page] Search Customers', name: 'J' },
    b: { type: '[Customers Page] Search Customers', name: 'Jes' },
  })

  // mock the service to prevent an HTTP request to return an array of customers
  customersServiceSpy.searchCustomers.and.returnValue(
    cold('--a|', { a: [...] })
  );

  // the `300ms` is the set debounce time
  // the `5ms` represents the time for the actions stream and the service to return a value
  expectObservable(effects.searchCustomers).toBe('300ms 5ms c', {
    c: {
      type: '[Customers API] Search Customers Success',
      customers: [...],
    },
  });
});
```

</ngrx-code-example>

### باستخدام الـ observables {#with-observables}

لاختبار الـ effects البسيطة، قد يكون إنشاء observable أسهل من استخدام marble diagram.

<ngrx-code-example header="my.effects.spec.ts">

```ts
// create an actions stream and immediately dispatch a GET action
actions$ = of({ type: '[Customers Page] Get Customers' });

// mock the service to prevent an HTTP request
customersServiceSpy.getAllCustomers.and.returnValue(of([...]));

// subscribe to the Effect stream and verify it dispatches a SUCCESS action
effects.getAll$.subscribe(action => {
  expect(action).toEqual({
    type: '[Customers API] Get Customers Success',
    customers: [...],
  });
  done();
});
```

</ngrx-code-example>

### باستخدام `ReplaySubject` {#with-replaysubject}

يمكن أيضًا استخدام `ReplaySubject` كبديل.

<ngrx-code-example header="my.effects.spec.ts">

```ts
// create a ReplaySubject
actions$ = new ReplaySubject(1);

// mock the service to prevent an HTTP request
customersServiceSpy.getAllCustomers.and.returnValue(of([...]));

// dispatch the GET action
(actions$ as ReplaySubject).next({ type: '[Customers Page] Get Customers' })

// subscribe to the Effect stream and verify it dispatches a SUCCESS action
effects.getAll$.subscribe(action => {
  expect(action).toEqual({
    type: '[Customers API] Get Customers Success',
    customers: [...],
  });
  done();
});
```

</ngrx-code-example>

## أمثلة {#examples}

### الـ effect الذي لا يعمل dispatch {#a-non-dispatching-effect}

لم نرَ حتى الآن إلا effects تعمل dispatch لـ action، وتحققنا من الـ action الذي عُمل له dispatch.
أما الـ effect الذي لا يعمل dispatch لـ action، فلا يمكننا التحقق من الـ stream الخاص به.
لكن يمكننا التحقق من أن الـ side effect قد استُدعي.

ومثال على ذلك التحقق من أننا ننتقل إلى الصفحة الصحيحة.

<ngrx-code-example header="my.effects.spec.ts">

```ts
it('should navigate to the customers detail page', () => {
  actions$ = of({
    type: '[Customers Page] Customer Selected',
    name: 'Bob',
  });

  // create a spy to verify the navigation will be called
  spyOn(router, 'navigateByUrl');

  // subscribe to execute the Effect
  effects.selectCustomer$.subscribe();

  // verify the navigation has been called
  expect(router.navigateByUrl).toHaveBeenCalledWith('customers/bob');
});
```

</ngrx-code-example>

### الـ effect الذي يستخدم الحالة {#effect-that-uses-state}

استفد من [`MockStore`](/guide/store/testing#using-a-mock-store) و[`MockSelectors`](/guide/store/testing#using-mock-selectors) لاختبار الـ effects التي تختار الـ slices من الحالة (state).

ومثال على ذلك ألا نجلب entity (العميل في هذه الحالة) إذا كان موجودًا بالفعل في حالة الـ store.

<ngrx-code-example header="my.effects.spec.ts">

```ts
let actions$: Observable<Action>;

TestBed.configureTestingModule({
  providers: [
    CustomersEffects,
    provideMockActions(() => actions$),
    // mock the Store and the selectors that are used within the Effect
    provideMockStore({
      selectors: [
        {
          selector: selectCustomers,
          value: {
            Bob: { name: 'Bob' },
          },
        },
      ],
    }),
  ],
});

effects = TestBed.inject<CustomersEffects>(CustomersEffects);

it('should not fetch if the user is already in the store', () => {
  actions$ = hot('-a--', {
    a: { type: '[Customers Page] Search Customers', name: 'Bob' },
  });

  // there is no output, because Bob is already in the Store state
  const expected = hot('----');

  expect(effects.getByName$).toBeObservable(expected);
});
```

</ngrx-code-example>

### الإعداد دون `TestBed` {#setup-without-testbed}

بدل استخدام `TestBed` من Angular، يمكننا إنشاء نسخة من صنف (class) الـ effect.

<ngrx-code-example header="my.effects.spec.ts">

```ts
it('should get customers', () => {
  // instead of using `provideMockActions`,
  // define the actions stream by creating a new `Actions` instance
  const actions = new Actions(
    hot('-a--', {
      a: { type: '[Customers Page] Get Customers' },
    })
  );

  // create the effect
  const effects = new CustomersEffects(actions, customersServiceSpy);

  const expected = hot('-a--', {
    a: {
      type: '[Customers API] Get Customers Success',
      customers: [...],
    }
  });

  // expect remains the same
  expect(effects.getAll$).toBeObservable(expected);
})
```

</ngrx-code-example>

وللـ effect الذي يتفاعل مع الـ store، استخدم `createMockStore` لإنشاء نسخة جديدة من `MockStore`.

<ngrx-code-example header="my.effects.spec.ts">

```ts
it('should get customers', () => {
  // create the store, and provide selectors.
  const store = createMockStore({
    selectors: [
      { selector: selectCustomers, value: { Bob: { name: 'Bob' } } },
    ],
  });

  // instead of using `provideMockActions`,
  // define the actions stream by creating a new `Actions` instance
  const actions = new Actions(
    hot('-a--', {
      a: {
        type: '[Search Customers Page] Get Customer',
        name: 'Bob',
      },
    })
  );

  // create the effect
  const effects = new CustomersEffects(
    store as Store,
    actions,
    customersServiceSpy
  );

  // there is no output, because Bob is already in the Store state
  const expected = hot('----');

  expect(effects.getByName$).toBeObservable(expected);
});
```

</ngrx-code-example>

### الـ functional effects {#functional-effects}

يمكن اختبار الـ functional effects مثل أي دالة (function) أخرى. وإذا حقنّا كل الـ dependencies وسائط (arguments) لدالة الـ effect، فلا حاجة إلى `TestBed` لمحاكاة الـ dependencies. بل يمكننا تمرير نسخ وهمية وسائطَ إدخال للـ functional effect.

<ngrx-code-example header="actors.effects.spec.ts">

```ts
import { of } from 'rxjs';

import { loadActors } from './actors.effects';
import { ActorsService } from './actors.service';
import { actorsMock } from './actors.mock';
import { ActorsPageActions } from './actors-page.actions';
import { ActorsApiActions } from './actors-api.actions';

it('loads actors successfully', (done) => {
  const actorsServiceMock = {
    getAll: () => of(actorsMock),
  } as ActorsService;
  const actionsMock$ = of(ActorsPageActions.opened());

  loadActors(actionsMock$, actorsServiceMock).subscribe((action) => {
    expect(action).toEqual(
      ActorsApiActions.actorsLoadedSuccess({ actors: actorsMock })
    );
    done();
  });
});
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

يمكنك الاطلاع على تنفيذ الـ effect المسمّى `loadActors` [هنا](guide/effects#functional-effects).

</ngrx-docs-alert>
