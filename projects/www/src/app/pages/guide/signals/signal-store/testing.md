# الاختبار {#testing}

يُعد SignalStore service من Angular، ويُختبر كأي service آخر. يفترض هذا الدليل استخدام Vitest (في browser mode)، وتنطبق الأفكار نفسها على أدوات تشغيل الاختبارات الأخرى.

يمكن تناول الاختبار بثلاث طرق:

- **اختبار الـ store بمعزل عن غيره**، بعمل mock لـ dependencies الخاصة به واستدعاء الـ API الخاص به. وعند ذلك لا ينبغي أن تعمل الاختبارات spy على دوال (functions) الـ store: فإذا تعقّدت إحدى الدوال، يمكن استخراج منطقها إلى service، فتستدعي الدالة الـ service، ويعمل الاختبار mock للـ service أو يستبدل به نسخة بديلة (fake).
- **تضمين الـ store في اختبار أوسع**، مثل feature كامل تُختبر فيه الـ components والـ store معًا.
- **توفير نسخة بديلة أو mock من الـ store** عند اختبار component أو service يستخدمه.

## المبادئ الإرشادية {#guiding-principles}

- **الـ API العام فقط.** التحقق من الحالة (state) الداخلية أو استدعاء الدوال (functions) الداخلية يربط الاختبارات بالتنفيذ ويجعلها هشّة.
- **يُستخدم `TestBed`** عند اختبار الـ store. فهو يوفّر dependency injection والـ injection context اللذين تتطلبهما ميزات كثيرة مثل `rxMethod()` و`signalMethod()` و`inject()`، ولا يصلح إنشاء الـ store بـ `new` لهذه الميزات.

## اختبار SignalStore بنطاقات مختلفة {#testing-signalstores-with-different-scopes}

يمكن توفير SignalStore محليًا أو عامًا. وفي الحالتين يستطيع `TestBed` حقنه.

ولأجل الاختصار، تحتوي أمثلة الاختبار على التنفيذ والاختبار معًا.

### الـ store المُوفَّر عامًا {#globally-provided-store}

إذا أُنشئ الـ store بالخيار `{ providedIn: 'root' }`، فيكفي `TestBed.inject(CounterStore)` لإنشاء نسخته.

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import { signalStore, withState } from '@ngrx/signals';

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 })
);

// Test
describe('CounterStore (global)', () => {
  it('is defined with an initial count', () => {
    const store = TestBed.inject(CounterStore);

    expect(store).toBeDefined();
    expect(store.count()).toBe(0);
  });
});
```

</ngrx-code-example>

### الـ store المُوفَّر محليًا {#locally-provided-store}

إذا لم يكن الـ store مُوفَّرًا في الـ root، فإن testing module هو الذي يوفّره.

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import { signalStore, withState } from '@ngrx/signals';

const CounterStore = signalStore(withState({ count: 0 }));

// Test
describe('CounterStore (local)', () => {
  it('is defined with an initial count', () => {
    TestBed.configureTestingModule({
      // 👇 provide the store in the testing module
      providers: [CounterStore],
    });

    const store = TestBed.inject(CounterStore);

    expect(store).toBeDefined();
    expect(store.count()).toBe(0);
  });
});
```

</ngrx-code-example>

## اختبار أعضاء SignalStore {#testing-signalstore-members}

يُختبر SignalStore كأي service آخر في Angular، بالتحقق من الحالة الابتدائية (initial state)، ومن القيم المشتقة، ومن أثر استدعاء دوال (functions) الـ store. يستخدم المثال الآتي `CounterStore` نفسه من القسم السابق، مع إضافة computed value ودالة. وليس لـ `CounterStore` أي dependencies ولا عمليات غير متزامنة (asynchronous).

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 }),
  withComputed(({ count }) => ({
    doubleCount: () => count() * 2,
  })),
  withMethods((store) => ({
    increment() {
      patchState(store, ({ count }) => ({ count: count + 1 }));
    },
  }))
);

// Test
describe('CounterStore', () => {
  it('has an initial state and derived doubleCount', () => {
    const store = TestBed.inject(CounterStore);

    expect(store.count()).toBe(0);
    expect(store.doubleCount()).toBe(0);
  });

  it('updates doubleCount when count changes on increment', () => {
    const store = TestBed.inject(CounterStore);

    store.increment();
    expect(store.count()).toBe(1);
    expect(store.doubleCount()).toBe(2);

    store.increment();
    expect(store.count()).toBe(2);
    expect(store.doubleCount()).toBe(4);
  });
});
```

</ngrx-code-example>

## الأداة المساعدة `unprotected` {#the-unprotected-helper}

لا تستطيع `patchState` تحديث نسخة SignalStore حين تكون حالتها محمية، وهذا هو الوضع الافتراضي. وأحيانًا يلزم ضبط الحالة (state) مباشرةً حين لا تتوفر الـ setters العامة اللازمة.

يُرجع تغليف نسخة الـ store بالدالة `unprotected` عرضًا قابلًا للكتابة يمكن تحديثه بـ `patchState`.

وللتحقق من أن الـ computed المسمّى `doubleCount` يتحدّث عند تغيّر `count`، تُعدَّل الحالة عبر `unprotected` ويُقرأ الـ computed من الـ store.

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  withComputed,
  withState,
} from '@ngrx/signals';
import { unprotected } from '@ngrx/signals/testing';

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 }),
  withComputed(({ count }) => ({
    doubleCount: () => count() * 2,
  }))
);

// Test
describe('CounterStore', () => {
  it('recomputes doubleCount when count is patched via unprotected', () => {
    const store = TestBed.inject(CounterStore);

    //         👇 makes the store writable
    patchState(unprotected(store), { count: 5 });

    expect(store.count()).toBe(5);
    expect(store.doubleCount()).toBe(10);
  });
});
```

</ngrx-code-example>

## عمل mock لـ dependencies الخاصة بـ SignalStore {#mocking-signalstore-dependencies}

عندما يحقن الـ store service (مثلًا داخل `withMethods`)، يمكن للاختبار أن يعمل mock لذلك الـ service.

والطريقة الأبسط هي تسجيل الـ dependency بالخيار `useValue` وتمرير كائن (object) ينفّذ الدوال (functions) التي يستخدمها الـ store. في المثال الآتي يعتمد `CounterStore` على `StepService` لتحديد خطوة الزيادة؛ ويوفّر الاختبار mock للـ `StepService` يُرجع خطوة ثابتة، لتكون نتائج التحقق قابلة للتوقع.

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  withMethods,
  withState,
} from '@ngrx/signals';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
class StepService {
  getStep() {
    return 1;
  }
}

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 }),
  withMethods((store, stepService = inject(StepService)) => ({
    increment() {
      patchState(store, ({ count }) => ({
        count: count + stepService.getStep(),
      }));
    },
  }))
);

// Test
describe('CounterStore with StepService', () => {
  it('increments by the step returned by the injected service', () => {
    const mockStepService = { getStep: () => 3 };

    TestBed.configureTestingModule({
      providers: [
        //                      👇 provide the mock service
        { provide: StepService, useValue: mockStepService },
      ],
    });

    const store = TestBed.inject(CounterStore);

    store.increment();

    expect(store.count()).toBe(3);
  });
});
```

</ngrx-code-example>

## اختبار نسخة `signalMethod` {#testing-signalmethod-instance}

عند اختبار store يعرض دالة (function) أُنشئت بـ [`signalMethod`](/guide/signals/signal-method)، يوفّر `TestBed` الـ injection context. وعند استدعاء الدالة بـ Signal، يجب على الاختبار انتظار الـ effect (مثلًا بـ `TestBed.tick()` أو `expect.poll`) قبل التحقق. وبالإضافة إلى ذلك، يجب أن يتم الاستدعاء داخل injection context.

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  signalMethod,
  withMethods,
  withState,
} from '@ngrx/signals';

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 }),
  withMethods((store) => ({
    increment: signalMethod<number>((step) => {
      patchState(store, ({ count }) => ({ count: count + step }));
    }),
  }))
);

// Test
describe('CounterStore with signalMethod', () => {
  it('increments by a static step synchronously', () => {
    const store = TestBed.inject(CounterStore);

    store.increment(1);
    expect(store.count()).toBe(1);

    store.increment(2);
    expect(store.count()).toBe(3);
  });

  it('increments by a signal step after tick', async () => {
    const store = TestBed.inject(CounterStore);
    const step = signal(2);

    TestBed.runInInjectionContext(() => store.increment(step));
    expect(store.count()).toBe(0);

    await expect.poll(() => store.count()).toBe(2);

    step.set(3);
    await expect.poll(() => store.count()).toBe(5);

    // Alternatively, TestBed.tick() would flush the effect
    step.set(1);
    TestBed.tick();
    expect(store.count()).toBe(6);
  });
});
```

</ngrx-code-example>

## اختبار نسخة `rxMethod` {#testing-rxmethod-instance}

يتبع اختبار دالة (function) في الـ store أُنشئت بـ [`rxMethod`](/guide/signals/rxjs-integration) الأفكار نفسها المتبعة في اختبار [`signalMethod`](/guide/signals/signal-store/testing#testing-signalmethod-instance). والفرق الوحيد أن `rxMethod` تدعم أيضًا `Observable` وسيطًا (argument) للإدخال.

<ngrx-code-example header="counter-store.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import { of, scheduled, tap, asyncScheduler } from 'rxjs';
import {
  patchState,
  signalStore,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 }),
  withMethods((store) => ({
    increment: rxMethod<number>(
      tap((n) =>
        patchState(store, ({ count }) => ({ count: count + n }))
      )
    ),
  }))
);

// Test
describe('CounterStore with rxMethod', () => {
  it('adds emitted values to count when called with a synchronous Observable', () => {
    const store = TestBed.inject(CounterStore);

    store.increment(of(1, 2, 3));
    expect(store.count()).toBe(6);
  });

  it('adds emitted values to count when called with an asynchronous Observable', async () => {
    const store = TestBed.inject(CounterStore);

    store.increment(scheduled([1, 2, 3], asyncScheduler));
    expect(store.count()).toBe(0);

    await expect.poll(() => store.count()).toBe(6);
  });
});
```

</ngrx-code-example>

## عمل mock لـ SignalStore {#mocking-the-signalstore}

عند اختبار component يستخدم SignalStore، يمكن استبدال الـ store بكائن (object) عادي يعرض الـ API نفسه: signals للحالة (state) وللقيم المشتقة، ودوال (functions) تمثّل دوال الـ store. يحقن الـ component الـ store، ويوفّر الاختبار الـ mock عبر dependency injection.

يستخدم المثال الآتي component بسيطًا للعداد يعرض القيمة وفيه زر لزيادتها. ويُعرض أسلوبان للاختبار: أسلوب يتحقق من تغيّر الحالة بتنفيذ `increment` في الـ mock، وأسلوب يتحقق من التفاعل بتوفير `increment` على أنها `vi.fn()` والتحقق من أنها استُدعيت.

<ngrx-code-example header="counter.component.spec.ts">

```ts
import { Component, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  withMethods,
  withState,
} from '@ngrx/signals';
import { page } from 'vitest/browser';

const CounterStore = signalStore(
  { providedIn: 'root' },
  withState({ count: 0 }),
  withMethods((store) => ({
    increment() {
      patchState(store, ({ count }) => ({ count: count + 1 }));
    },
  }))
);

@Component({
  selector: 'app-counter',
  template: `
    <p aria-label="count">{{ store.count() }}</p>
    <button type="button" (click)="store.increment()">
      Increment
    </button>
  `,
})
class CounterComponent {
  protected readonly store = inject(CounterStore);
}

// Test
describe('CounterComponent', () => {
  it('updates displayed count when the mock implements increment', async () => {
    const count = signal(0);
    const mockStore = {
      count,
      increment() {
        count.set(count() + 1);
      },
    };

    TestBed.configureTestingModule({
      providers: [{ provide: CounterStore, useValue: mockStore }],
    }).createComponent(CounterComponent);

    await expect
      .element(page.getByLabelText('count'))
      .toHaveTextContent('0');
    await page.getByRole('button', { name: 'Increment' }).click();
    await expect
      .element(page.getByLabelText('count'))
      .toHaveTextContent('1');
  });

  it('calls increment when the button is clicked and mock uses vi.fn()', async () => {
    const count = signal(0);
    const increment = vi.fn(() => count.set(count() + 1));
    const mockStore = { count, increment };

    TestBed.configureTestingModule({
      providers: [{ provide: CounterStore, useValue: mockStore }],
    }).createComponent(CounterComponent);

    await page.getByRole('button', { name: 'Increment' }).click();
    expect(increment).toHaveBeenCalledTimes(1);
  });
});
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

**ملاحظة:** يُفضَّل التحقق من الحالة (كما في الاختبار الأول) على التحقق من أن دالة قد استُدعيت (كما في الاختبار الثاني). انظر [المبادئ الإرشادية](/guide/signals/signal-store/testing#guiding-principles).

</ngrx-docs-alert>

## اختبار الـ features المخصصة لـ SignalStore {#testing-custom-signalstore-features}

يمكن اختبار الـ features المخصصة المبنية بـ [`signalStoreFeature`](/guide/signals/signal-store/custom-store-features) بإنشاء store بسيط يستخدم الـ feature والتحقق منه.

<ngrx-code-example header="with-counter.spec.ts">

```ts
import { TestBed } from '@angular/core/testing';
import {
  patchState,
  signalStore,
  signalStoreFeature,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';

function withCounter() {
  return signalStoreFeature(
    withState({ count: 0 }),
    withComputed(({ count }) => ({
      doubleCount: () => count() * 2,
    })),
    withMethods((store) => ({
      increment() {
        patchState(store, ({ count }) => ({ count: count + 1 }));
      },
    }))
  );
}

// Test
describe('withCounter', () => {
  it('has initial count and doubleCount, and increment updates both', () => {
    // 👇 "testing store" wraps the feature
    const CounterStore = signalStore(
      { providedIn: 'root' },
      withCounter()
    );

    const store = TestBed.inject(CounterStore);

    expect(store.count()).toBe(0);
    expect(store.doubleCount()).toBe(0);

    store.increment();
    expect(store.count()).toBe(1);
    expect(store.doubleCount()).toBe(2);
  });
});
```

</ngrx-code-example>
