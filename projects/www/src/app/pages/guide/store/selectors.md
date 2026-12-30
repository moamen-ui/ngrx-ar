# الـ selectors {#selectors}

الـ selectors دوال نقية (pure functions) تُستخدم للحصول على state slices من حالة (state) الـ store. ويوفّر @ngrx/store عدة دوال مساعدة لتحسين هذا الاختيار. وتقدّم الـ selectors مزايا كثيرة عند اختيار الـ state slices:

- قابلية النقل
- الـ memoization
- التركيب
- قابلية الاختبار
- أمان الأنواع

عند استخدام الدالتين `createSelector` و`createFeatureSelector`، يتتبّع @ngrx/store آخر الوسائط (arguments) التي استُدعيت بها دالة الـ selector. ولأن الـ selectors [دوال نقية](https://en.wikipedia.org/wiki/Pure_function)، يمكن إرجاع آخر نتيجة عندما تتطابق الوسائط دون إعادة استدعاء دالة الـ selector. وقد يحسّن هذا الأداء، خصوصًا مع الـ selectors التي تُجري حسابات مكلفة. وتُعرف هذه الممارسة بـ [memoization](https://en.wikipedia.org/wiki/Memoization).

### استخدام selector لجزء واحد من الحالة {#using-a-selector-for-one-piece-of-state}

<ngrx-code-example header="index.ts">

```ts
import { createSelector } from '@ngrx/store';

export interface FeatureState {
  counter: number;
}

export interface AppState {
  feature: FeatureState;
}

export const selectFeature = (state: AppState) => state.feature;

export const selectFeatureCount = createSelector(
  selectFeature,
  (state: FeatureState) => state.counter
);
```

</ngrx-code-example>

### استخدام selectors لعدة أجزاء من الحالة {#using-selectors-for-multiple-pieces-of-state}

يمكن استخدام `createSelector` لاختيار بعض البيانات من الحالة (state) بناءً على عدة state slices من الحالة نفسها.

يمكن أن تأخذ الدالة `createSelector` حتى 8 دوال (functions) selector لاختيارات أكثر اكتمالًا للحالة.

على سبيل المثال، تخيّل أن لديك كائنًا (object) `selectedUser` في الحالة. ولديك أيضًا مصفوفة (array) `allBooks` من كائنات الكتب.

وتريد عرض كل الكتب الخاصة بالمستخدم الحالي.

يمكنك استخدام `createSelector` لتحقيق ذلك تمامًا. وستظل الكتب المرئية محدّثة دائمًا حتى لو حدّثتها في `allBooks`. وستعرض دائمًا الكتب التي تخص المستخدم إذا كان هناك مستخدم محدد، وستعرض كل الكتب إذا لم يكن هناك مستخدم محدد.

ستكون النتيجة جزءًا من حالتك مُصفّى بحسب جزء آخر من الحالة، وستكون محدّثة دائمًا.

<ngrx-code-example header="index.ts">

```ts
import { createSelector } from '@ngrx/store';

export interface User {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  userId: number;
  name: string;
}

export interface AppState {
  selectedUser: User;
  allBooks: Book[];
}

export const selectUser = (state: AppState) => state.selectedUser;
export const selectAllBooks = (state: AppState) => state.allBooks;

export const selectVisibleBooks = createSelector(
  selectUser,
  selectAllBooks,
  (selectedUser: User, allBooks: Book[]) => {
    if (selectedUser && allBooks) {
      return allBooks.filter(
        (book: Book) => book.userId === selectedUser.id
      );
    } else {
      return allBooks;
    }
  }
);
```

</ngrx-code-example>

تتيح الدالة `createSelector` أيضًا تمرير قاموس (dictionary) من الـ selectors دون projector.
وفي هذه الحالة، ستولّد `createSelector` دالة projector تحوّل نتائج الـ selectors المُدخلة إلى قاموس.

```ts
// result type - { books: Book[]; query: string }
const selectBooksPageViewModel = createSelector({
  books: selectBooks, // result type - Book[]
  query: selectQuery, // result type - string
});
```

### استخدام الـ selectors مع props {#using-selectors-with-props}

<ngrx-docs-alert type="error">

الـ selectors التي تستخدم props [مهملة (deprecated)](https://github.com/ngrx/platform/issues/2980) وستُزال في الإصدار v23.

</ngrx-docs-alert>

لاختيار جزء من الحالة (state) بناءً على بيانات غير متوفرة في الـ store، يمكنك تمرير `props` إلى دالة (function) الـ selector. وتُمرَّر هذه الـ `props` عبر كل selector ودالة الـ projector.
ولفعل ذلك يجب أن نحدد هذه الـ `props` عندما نستخدم الـ selector داخل الـ component.

فعلى سبيل المثال، إذا كان لدينا عدّاد ونريد ضرب قيمته، يمكننا إضافة عامل الضرب كـ `prop`:

آخر وسيط (argument) في الـ selector أو الـ projector هو وسيط `props`، ويبدو في مثالنا كما يلي:

<ngrx-code-example header="index.ts">

```ts
export const selectCount = createSelector(
  selectCounterValue,
  (counter, props) => counter * props.multiply
);
```

</ngrx-code-example>

داخل الـ component يمكننا تعريف الـ `props`:

<ngrx-code-example header="app.component.ts">

```ts
ngOnInit() {
  this.counter = this.store.select(fromRoot.selectCount, { multiply: 2 })
}
```

</ngrx-code-example>

ضع في اعتبارك أن الـ selector لا يحتفظ في الـ cache الخاص به إلا بآخر وسائط مُدخلة. فإذا أعدت استخدام هذا الـ selector مع عامل ضرب آخر، فسيضطر دائمًا إلى إعادة حساب قيمته، لأنه يستقبل عاملَي الضرب معًا (مثلًا `2` مرة و`4` مرة أخرى). ولكي يعمل الـ memoization للـ selector بشكل صحيح، غلّف الـ selector داخل دالة factory لإنشاء نسخ مختلفة من الـ selector.

فيما يلي مثال على استخدام عدة عدّادات يتميّز كل منها بـ `id`.

<ngrx-code-example header="index.ts">

```ts
export const selectCount = () =>
  createSelector(
    (state, props) => state.counter[props.id],
    (counter, props) => counter * props.multiply
  );
```

</ngrx-code-example>

تستدعي الـ selectors الخاصة بالـ component الآن دالة الـ factory لإنشاء نسخ مختلفة من الـ selector:

<ngrx-code-example header="app.component.ts">

```ts
ngOnInit() {
  this.counter2 = this.store.select(fromRoot.selectCount(), { id: 'counter2', multiply: 2 });
  this.counter4 = this.store.select(fromRoot.selectCount(), { id: 'counter4', multiply: 4 });
  this.counter6 = this.store.select(fromRoot.selectCount(), { id: 'counter6', multiply: 6 });
}
```

</ngrx-code-example>

## اختيار الـ feature states {#selecting-feature-states}

الدالة `createFeatureSelector` دالة (function) مساعدة تُرجع feature state من المستوى الأعلى. وتُرجع دالة selector محددة الأنواع لـ feature slice من الحالة (state).

<ngrx-code-example header="index.ts">

```ts
import { createSelector, createFeatureSelector } from '@ngrx/store';

export const featureKey = 'feature';

export interface FeatureState {
  counter: number;
}

export const selectFeature =
  createFeatureSelector<FeatureState>(featureKey);

export const selectFeatureCount = createSelector(
  selectFeature,
  (state: FeatureState) => state.counter
);
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

عند استخدام [Feature Creator](guide/store/feature-creators) يُولَّد الـ selector ذو المستوى الأعلى والـ selectors الفرعية لكل خاصية (property) من خصائص الـ feature state.

</ngrx-docs-alert>

## إعادة ضبط الـ memoized selectors {#resetting-memoized-selectors}

يبدأ الـ memoized value لدالة (function) الـ selector التي يُرجعها استدعاء `createSelector` أو `createFeatureSelector` بالقيمة `null`. وبعد استدعاء الـ selector أول مرة يُخزَّن الـ memoized value في الذاكرة. وإذا استُدعي الـ selector لاحقًا بالوسائط (arguments) نفسها فسيُرجع الـ memoized value. وإذا استُدعي بعد ذلك بوسائط مختلفة فسيعيد حسابه ويحدّث الـ memoized value. تأمّل ما يلي:

<ngrx-code-example header="example.ts">

```ts
import { createSelector } from '@ngrx/store';

export interface State {
  counter1: number;
  counter2: number;
}

export const selectCounter1 = (state: State) => state.counter1;
export const selectCounter2 = (state: State) => state.counter2;
export const selectTotal = createSelector(
  selectCounter1,
  selectCounter2,
  (counter1, counter2) => counter1 + counter2
); // selectTotal has a memoized value of null, because it has not yet been invoked.

let state = { counter1: 3, counter2: 4 };

selectTotal(state); // computes the sum of 3 & 4, returning 7. selectTotal now has a memoized value of 7
selectTotal(state); // does not compute the sum of 3 & 4. selectTotal instead returns the memoized value of 7

state = { ...state, counter2: 5 };

selectTotal(state); // computes the sum of 3 & 5, returning 8. selectTotal now has a memoized value of 8
```

</ngrx-code-example>

يبقى الـ memoized value الخاص بالـ selector في الذاكرة إلى أجل غير محدد. فإذا كان الـ memoized value مثلًا مجموعة بيانات كبيرة لم تعد مطلوبة، يمكن إعادة ضبطه إلى null لكي تُزال مجموعة البيانات الكبيرة من الذاكرة. ويتحقق ذلك باستدعاء دالة الصنف (method) `release` على الـ selector.

<ngrx-code-example header="example.ts">

```ts
selectTotal(state); // returns the memoized value of 8
selectTotal.release(); // memoized value of selectTotal is now null
```

</ngrx-code-example>

ويؤدي تحرير الـ selector أيضًا إلى تحرير كل الـ selectors التي بُني عليها، بشكل تعاودي. تأمّل ما يلي:

<ngrx-code-example header="index.ts">

```ts
export interface State {
  evenNums: number[];
  oddNums: number[];
}

export const selectSumEvenNums = createSelector(
  (state: State) => state.evenNums,
  (evenNums) => evenNums.reduce((prev, curr) => prev + curr)
);
export const selectSumOddNums = createSelector(
  (state: State) => state.oddNums,
  (oddNums) => oddNums.reduce((prev, curr) => prev + curr)
);
export const selectTotal = createSelector(
  selectSumEvenNums,
  selectSumOddNums,
  (evenSum, oddSum) => evenSum + oddSum
);

selectTotal({
  evenNums: [2, 4],
  oddNums: [1, 3],
});

/**
 * Memoized Values before calling selectTotal.release()
 *   selectSumEvenNums  6
 *   selectSumOddNums   4
 *   selectTotal        10
 */

selectTotal.release();

/**
 * Memoized Values after calling selectTotal.release()
 *   selectSumEvenNums  null
 *   selectSumOddNums   null
 *   selectTotal        null
 */
```

</ngrx-code-example>

## استخدام Store دون generic للنوع {#using-store-without-type-generic}

الطريقة الأكثر شيوعًا لاختيار المعلومات من الـ store هي استخدام دالة (function) selector معرّفة بـ `createSelector`. ويستطيع TypeScript استنتاج الأنواع (type inference) من `createSelector` تلقائيًا، مما يقلل الحاجة إلى تزويد `Store` بشكل الحالة (state) عبر وسيط (argument) generic.

لذلك، عند تزويد الـ components وغيرها من الـ injectables بـ `Store`، يمكن حذف الـ generic. وإذا استُخدم `Store` دون generic فإن الـ generic الافتراضي المُطبَّق هو `Store<T = object>`.

<ngrx-docs-alert type="inform">

من المهم الاستمرار في تزويد Store بنوع generic إذا كنت تستخدم الـ selectors بصيغة السلسلة النصية (string)، لأنه لا يمكن استنتاج الأنواع تلقائيًا في تلك الحالات.

</ngrx-docs-alert>

يوضح المثال التالي استخدام `Store` دون تزويده بـ generic:

<ngrx-code-example header="app.component.ts">

```ts
export class AppComponent {
  counter$ = this.store.select(fromCounter.selectCounter);

  constructor(private readonly store: Store) {}
}
```

</ngrx-code-example>

عند استخدام strict mode، تتوقع دالة الصنف `select` أن يُمرَّر إليها selector يختار في الأساس من `object`.

وهذا هو السلوك الافتراضي للدالة `createFeatureSelector` عند تزويدها بوسيط generic واحد فقط:

<ngrx-code-example header="index.ts">

```ts
import { createSelector, createFeatureSelector } from '@ngrx/store';

export const featureKey = 'feature';

export interface FeatureState {
  counter: number;
}

// selectFeature will have the type MemoizedSelector<object, FeatureState>
export const selectFeature =
  createFeatureSelector<FeatureState>(featureKey);

// selectFeatureCount will have the type MemoizedSelector<object, number>
export const selectFeatureCount = createSelector(
  selectFeature,
  (state) => state.counter
);
```

</ngrx-code-example>

## استخدام signal selector {#using-signal-selector}

تتوقع دالة الصنف (method) `selectSignal` الحصول على selector كوسيط (argument) إدخال، وتُرجع signal للـ state slice المختار. ولها توقيع مشابه لدالة الصنف `select`، لكن على عكس `select`، تُرجع `selectSignal` signal بدلًا من observable.

### مثال على الاستخدام في الـ components {#example-usage-in-components}

```typescript
import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { Store } from '@ngrx/store';

import { selectUsers } from './users.selectors';

@Component({
  standalone: true,
  imports: [NgFor],
  template: `
    <h1>Users</h1>
    <ul>
      <li *ngFor="let user of users()">
        {{ user.name }}
      </li>
    </ul>
  `,
})
export class UsersComponent {
  private readonly store = inject(Store);

  // type: Signal<User[]>
  readonly users = this.store.selectSignal(selectUsers);
}
```

### الاختيار مع دالة المساواة {#selecting-with-equality-function}

على غرار الدالة `computed`، تقبل دالة الصنف `selectSignal` أيضًا دالة المساواة (equality function) لإيقاف إعادة حساب سلسلة الاعتماديات (dependencies) الأعمق إذا تبيّن أن قيمتين متساويتان.

## الاستخدام المتقدم {#advanced-usage}

تمكّنك الـ selectors من تركيب [نموذج قراءة (read model) لحالة (state) تطبيقك](https://docs.microsoft.com/en-us/azure/architecture/patterns/cqrs#solution).
ومن منظور النمط المعماري CQRS، يفصل NgRx نموذج القراءة (الـ selectors) عن نموذج الكتابة (الـ reducers).
ومن التقنيات المتقدمة الجمع بين الـ selectors و[الـ pipeable operators في RxJS](https://rxjs.dev/guide/operators#what-are-operators).

يغطي هذا القسم بعض أساسيات مقارنة الـ selectors بالـ pipeable operators، ويوضح كيف تُستخدم `createSelector` و`scan` لعرض سجل لانتقالات الحالة.

### تفصيل الأساسيات {#breaking-down-the-basics}

#### اختيار حالة غير فارغة باستخدام pipeable operators {#select-a-non-empty-state-using-pipeable-operators}

لنفترض أن لدينا selector باسم `selectValues`، وأن الـ component الذي يعرض البيانات لا يهتم إلا بالقيم المعرّفة، أي أنه لا ينبغي أن يعرض حالات (states) فارغة.

يمكننا تحقيق هذا السلوك باستخدام RxJS pipeable operators فقط:

<ngrx-code-example header="app.component.ts">

```ts
import { map, filter } from 'rxjs/operators';

store
  .pipe(
    map((state) => selectValues(state)),
    filter((val) => val !== undefined)
  )
  .subscribe(/* .. */);
```

</ngrx-code-example>

ويمكن إعادة كتابة ما سبق ليستخدم دالة `select()` المساعدة من NgRx:

<ngrx-code-example header="app.component.ts">

```ts
import { select } from '@ngrx/store';
import { map, filter } from 'rxjs/operators';

store
  .pipe(
    select(selectValues),
    filter((val) => val !== undefined)
  )
  .subscribe(/* .. */);
```

</ngrx-code-example>

#### الحل: استخراج pipeable operator {#solution-extracting-a-pipeable-operator}

لجعل سلوك `select()` و`filter()` جزءًا من الشيفرة يمكن إعادة استخدامه، نستخرج [pipeable operator](https://rxjs.dev/guide/operators) باستخدام دالة `pipe()` المساعدة من RxJS:

<ngrx-code-example header="app.component.ts">

```ts
import { select } from '@ngrx/store';
import { pipe } from 'rxjs';
import { filter } from 'rxjs/operators';

export const selectFilteredValues = pipe(
  select(selectValues),
  filter((val) => val !== undefined)
);

store.pipe(selectFilteredValues).subscribe(/* .. */);
```

</ngrx-code-example>

### مثال متقدم: اختيار آخر {n} من انتقالات الحالة {#advanced-example-select-the-last-{n}-state-transitions}

لنفحص تقنية الجمع بين الـ selectors في NgRx والـ operators في RxJS من خلال مثال متقدم.

في هذا المثال سنكتب دالة (function) selector تُسقط قيمًا من اثنتين مختلفتين من الـ state slices في حالة (state) التطبيق.
وستُصدر الحالة المُسقطة قيمة عندما يكون لكلتا الـ state slices قيمة.
وإلا فسيُصدر الـ selector القيمة `undefined`.

<ngrx-code-example header="index.ts">

```ts
export const selectProjectedValues = createSelector(
  selectFoo,
  selectBar,
  (foo, bar) => {
    if (foo && bar) {
      return { foo, bar };
    }

    return undefined;
  }
);
```

</ngrx-code-example>

بعد ذلك، يجب أن يعرض الـ component سجل انتقالات الحالة.
لا نهتم بالحالة الحالية فقط، بل نريد عرض آخر `n` من أجزاء الحالة.
أي أننا سنحوّل stream من قيم الحالة (`1` و`2` و`3`) إلى مصفوفة (array) من قيم الحالة (`[1, 2, 3]`).

<ngrx-code-example header="select-last-state-transition.ts">

```ts
// The number of state transitions is given by the user (subscriber)
export const selectLastStateTransitions = (count: number) => {
  return pipe(
    // Thanks to `createSelector` the operator will have memoization "for free"
    select(selectProjectedValues), // Combines the last `count` state values in array
    scan(
      (acc, curr) => {
        return [curr, ...acc].filter(
          (val, index) => index < count && val !== undefined
        );
      },
      [] as { foo: number; bar: string }[]
    ) // XX: Explicit type hint for the array.
    // Equivalent to what is emitted by the selector
  );
};
```

</ngrx-code-example>

وأخيرًا، سيشترك (subscribe) الـ component في الـ store، محددًا عدد انتقالات الحالة التي يريد عرضها:

<ngrx-code-example header="app.component.ts">

```ts
// Subscribe to the store using the custom pipeable operator
store.pipe(selectLastStateTransitions(3)).subscribe(/* .. */);
```

</ngrx-code-example>
