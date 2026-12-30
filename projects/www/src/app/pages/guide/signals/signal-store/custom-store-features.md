# الـ Features المخصصة للـ Store {#custom-store-features}

توفّر الـ features المخصصة للـ SignalStore آلية قوية لتوسيع الوظائف الأساسية وتغليف الأنماط الشائعة، مما يسهّل إعادة استخدامها في عدة stores.

## إنشاء feature مخصص {#creating-a-custom-feature}

يُنشأ الـ feature المخصص بالدالة (function) `signalStoreFeature`، التي تقبل سلسلة من الـ features الأساسية أو المخصصة الأخرى وسائط (arguments) وتدمجها في feature واحد.

### المثال 1: تتبّع حالة الطلب {#example-1-tracking-request-status}

يوضح المثال التالي كيفية إنشاء feature مخصص يتضمن الـ state slice المسمّى `requestStatus` مع computed signals للتحقق من حالة الطلب (request).

<ngrx-code-example header="with-request-status.ts">

```ts
import { computed } from '@angular/core';
import {
  signalStoreFeature,
  withComputed,
  withState,
} from '@ngrx/signals';

export type RequestStatus =
  | 'idle'
  | 'pending'
  | 'fulfilled'
  | { error: string };
export type RequestStatusState = { requestStatus: RequestStatus };

export function withRequestStatus() {
  return signalStoreFeature(
    withState<RequestStatusState>({ requestStatus: 'idle' }),
    withComputed(({ requestStatus }) => ({
      isPending: computed(() => requestStatus() === 'pending'),
      isFulfilled: computed(() => requestStatus() === 'fulfilled'),
      error: computed(() => {
        const status = requestStatus();
        return typeof status === 'object' ? status.error : null;
      }),
    }))
  );
}
```

</ngrx-code-example>

وإضافة إلى الـ state slice والـ computed signals، يحدد هذا الـ feature أيضًا مجموعة من الـ updaters لتعديل حالة الطلب.

<ngrx-code-example header="with-request-status.ts">

```ts
export function setPending(): RequestStatusState {
  return { requestStatus: 'pending' };
}

export function setFulfilled(): RequestStatusState {
  return { requestStatus: 'fulfilled' };
}

export function setError(error: string): RequestStatusState {
  return { requestStatus: { error } };
}
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

يُوصى في الـ feature المخصص بتعريف الـ updaters كدوال (functions) مستقلة بدلًا من تعريفها كدوال للـ feature. فهذا الأسلوب يتيح الـ tree-shaking، ويبسّط الاختبار، ويسهّل استخدامها مع updaters أخرى في استدعاء `patchState` واحد.

</ngrx-docs-alert>

يمكن استخدام الـ feature المسمّى `withRequestStatus` والـ updaters لإضافة الـ state slice المسمّى `requestStatus`، مع الـ computed signals `isPending` و`isFulfilled` و`error`، إلى `BooksStore`، على النحو التالي:

<ngrx-code-example header="books-store.ts">

```ts
import { inject } from '@angular/core';
import { patchState, signalStore, withMethods } from '@ngrx/signals';
import { setAllEntities, withEntities } from '@ngrx/signals/entities';
import {
  setFulfilled,
  setPending,
  withRequestStatus,
} from './with-request-status';
import { BooksService } from './books-service';
import { Book } from './book';

export const BooksStore = signalStore(
  withEntities<Book>(),
  withRequestStatus(),
  withMethods((store, booksService = inject(BooksService)) => ({
    async loadAll() {
      patchState(store, setPending());

      const books = await booksService.getAll();
      patchState(store, setAllEntities(books), setFulfilled());
    },
  }))
);
```

</ngrx-code-example>

ستحتوي نسخة `BooksStore` على الخصائص (properties) والدوال التالية:

- State signals من الـ feature المسمّى `withEntities`:
  - `entityMap: Signal&lt;EntityMap&lt;Book&gt;&gt;`
  - `ids: Signal&lt;EntityId[]&gt;`
- Computed signals من الـ feature المسمّى `withEntities`:
  - `entities: Signal&lt;Book[]&gt;`
- State signals من الـ feature المسمّى `withRequestStatus`:
  - `requestStatus: Signal&lt;RequestStatus&gt;`
- Computed signals من الـ feature المسمّى `withRequestStatus`:
  - `isPending: Signal&lt;boolean&gt;`
  - `isFulfilled: Signal&lt;boolean&gt;`
  - `error: Signal&lt;string | null&gt;`
- الدوال:
  - `loadAll(): Promise&lt;void&gt;`

<ngrx-docs-alert type="help">

يستخدم هذا المثال الـ feature المسمّى `withEntities` من الـ plugin المسمّى `entities`.
للمزيد من التفاصيل، راجع [دليل إدارة الـ Entities](guide/signals/signal-store/entity-management).

</ngrx-docs-alert>

### المثال 2: تسجيل تغيّرات الحالة {#example-2-logging-state-changes}

يوضح المثال التالي كيفية إنشاء feature مخصص يسجّل تغيّرات حالة (state) الـ SignalStore في الـ console.

<ngrx-code-example header="with-logger.ts">

```ts
import { effect } from '@angular/core';
import {
  getState,
  signalStoreFeature,
  withHooks,
} from '@ngrx/signals';

export function withLogger(name: string) {
  return signalStoreFeature(
    withHooks({
      onInit(store) {
        effect(() => {
          const state = getState(store);
          console.log(`${name} state changed`, state);
        });
      },
    })
  );
}
```

</ngrx-code-example>

يمكن استخدام الـ feature المسمّى `withLogger` في `BooksStore` على النحو التالي:

<ngrx-code-example header="books-store.ts">

```ts
import { signalStore } from '@ngrx/signals';
import { withEntities } from '@ngrx/signals/entities';
import { withRequestStatus } from './with-request-status';
import { withLogger } from './with-logger';
import { Book } from './book';

export const BooksStore = signalStore(
  withEntities<Book>(),
  withRequestStatus(),
  withLogger('books')
);
```

</ngrx-code-example>

ستُسجَّل تغيّرات الحالة في الـ console كلما تحدّثت حالة `BooksStore`.

## إنشاء feature مخصص بمُدخل {#creating-a-custom-feature-with-input}

تتيح الدالة `signalStoreFeature` إنشاء feature مخصص يتطلب تعريف state slices وخصائص (properties) و/أو دوال (functions) معيّنة في الـ store الذي يُستخدم فيه.
وهذا يتيح استخدام الخصائص المُدخلة داخل الـ feature المخصص، حتى لو لم تكن معرّفة داخله صراحةً.

يجب تعريف نوع (type) المُدخل المتوقع وسيطًا (argument) أول للدالة `signalStoreFeature`، باستخدام الدالة المساعدة `type` من الـ package المسمّى `@ngrx/signals`.

<ngrx-docs-alert type="inform">

يُوصى بتعريف features مستقلة وضعيفة الترابط كلما أمكن.

</ngrx-docs-alert>

### المثال 3: إدارة الـ entity المحدد {#example-3-managing-selected-entity}

يوضح المثال التالي كيفية إنشاء الـ feature المسمّى `withSelectedEntity`.

<ngrx-code-example header="with-selected-entity.ts">

```ts
import { computed } from '@angular/core';
import {
  signalStoreFeature,
  type,
  withComputed,
  withState,
} from '@ngrx/signals';
import { EntityId, EntityState } from '@ngrx/signals/entities';

export type SelectedEntityState = {
  selectedEntityId: EntityId | null;
};

export function withSelectedEntity<Entity>() {
  return signalStoreFeature(
    { state: type<EntityState<Entity>>() },
    withState<SelectedEntityState>({ selectedEntityId: null }),
    withComputed(({ entityMap, selectedEntityId }) => ({
      selectedEntity: computed(() => {
        const selectedId = selectedEntityId();
        return selectedId ? entityMap()[selectedId] : null;
      }),
    }))
  );
}
```

</ngrx-code-example>

يضيف الـ feature المسمّى `withSelectedEntity` الـ state slice المسمّى `selectedEntityId` والـ computed signal المسمّى `selectedEntity` إلى الـ store الذي يُستخدم فيه.
لكنه يتوقع أن تكون خصائص (properties) الحالة (state) من النوع `EntityState` معرّفة في ذلك الـ store.
ويمكن إضافة هذه الخصائص إلى الـ store باستخدام الـ feature المسمّى `withEntities` من الـ plugin المسمّى `entities`.

<ngrx-code-example header="books-store.ts">

```ts
import { signalStore } from '@ngrx/signals';
import { withEntities } from '@ngrx/signals/entities';
import { withSelectedEntity } from './with-selected-entity';
import { Book } from './book';

export const BooksStore = signalStore(
  withEntities<Book>(),
  withSelectedEntity()
);
```

</ngrx-code-example>

ستحتوي نسخة `BooksStore` على الخصائص التالية:

- State signals من الـ feature المسمّى `withEntities`:
  - `entityMap: Signal&lt;EntityMap&lt;Book&gt;&gt;`
  - `ids: Signal&lt;EntityId[]&gt;`
- Computed signals من الـ feature المسمّى `withEntities`:
  - `entities: Signal&lt;Book[]&gt;`
- State signals من الـ feature المسمّى `withSelectedEntity`:
  - `selectedEntityId: Signal&lt;EntityId | null&gt;`
- Computed signals من الـ feature المسمّى `withSelectedEntity`:
  - `selectedEntity: Signal&lt;Book | null&gt;`

يوفّر الـ package المسمّى `@ngrx/signals` مستوى عاليًا من أمان الأنواع (type safety).
ولذلك، إذا لم يحتوِ `BooksStore` على خصائص الحالة من النوع `EntityState`، فسيحدث خطأ في التصريف.

<ngrx-code-example header="books-store.ts">

```ts
import { signalStore } from '@ngrx/signals';
import { withSelectedEntity } from './with-selected-entity';
import { Book } from './book';

export const BooksStore = signalStore(
  withState({ books: [] as Book[], isLoading: false }),
  // Error: `EntityState` properties (`entityMap` and `ids`) are missing in the `BooksStore`.
  withSelectedEntity()
);
```

</ngrx-code-example>

### المثال 4: تعريف الخصائص والدوال مُدخلات {#example-4-defining-properties-and-methods-as-input}

وإضافة إلى الحالة (state)، يمكن أيضًا تعريف الخصائص (properties) والدوال (functions) المتوقعة بالطريقة التالية:

<ngrx-code-example header="with-baz.ts">

```ts
import { Signal } from '@angular/core';
import { signalStoreFeature, type, withMethods } from '@ngrx/signals';

export function withBaz<Foo extends string | number>() {
  return signalStoreFeature(
    {
      props: type<{ foo: Signal<Foo> }>(),
      methods: type<{ bar(foo: number): void }>(),
    },
    withMethods((store) => ({
      baz(): void {
        const foo = store.foo();
        store.bar(typeof foo === 'number' ? foo : Number(foo));
      },
    }))
  );
}
```

</ngrx-code-example>

لا يمكن استخدام الـ feature المسمّى `withBaz` إلا في store تكون فيه الخاصية `foo` والدالة `bar` معرّفتين.

## استخدام `SignalStoreFeatureType` {#using-signalstorefeaturetype}

يمكن لـ `SignalStoreFeatureType` استخراج الحالة (state) والأعضاء من factory لـ feature مخصص، وإعادة استخدامها كنوع المُدخل لـ feature مخصص آخر.

<ngrx-code-example header="with-request-status.ts">

```ts
import { SignalStoreFeatureType } from '@ngrx/signals';

export type RequestStatusFeature = SignalStoreFeatureType<
  typeof withRequestStatus
>;
```

</ngrx-code-example>

<ngrx-code-example header="with-status-message.ts">

```ts
import {
  signalStoreFeature,
  type,
  withComputed,
} from '@ngrx/signals';
import { RequestStatusFeature } from './with-request-status';

export function withStatusMessage() {
  return signalStoreFeature(
    type<RequestStatusFeature>(),
    withComputed(({ isPending, error }) => ({
      statusMessage: () => {
        if (isPending()) {
          return 'Loading...';
        }

        return error() ?? 'Ready';
      },
    }))
  );
}
```

</ngrx-code-example>

## استخدام `withFeature` {#using-withfeature}

هناك أسلوب بديل للـ features المخصصة ذات المُدخل، وهو استخدام الأداة `withFeature` التي تمنح مرونة أكبر.

تقبل الدالة (function) `withFeature` دالة callback تستقبل نسخة من الـ store وتُرجع feature للـ SignalStore.
وهذا يتيح استخدام features تعتمد على مُدخلات خارجية دون الاعتماد على البنية الداخلية للـ store.

```ts
import { computed, Signal } from '@angular/core';
import {
  patchState,
  signalStore,
  signalStoreFeature,
  withComputed,
  withFeature,
  withMethods,
  withState,
} from '@ngrx/signals';
import { withEntities } from '@ngrx/signals/entities';
import { Book } from './book';

export function withBooksFilter(books: Signal<Book[]>) {
  return signalStoreFeature(
    withState({ query: '' }),
    withComputed(({ query }) => ({
      filteredBooks: computed(() =>
        books().filter((b) => b.name.includes(query()))
      ),
    })),
    withMethods((store) => ({
      setQuery(query: string): void {
        patchState(store, { query });
      },
    }))
  );
}

export const BooksStore = signalStore(
  withEntities<Book>(),
  // 👇 Using `withFeature` to pass input to the `withBooksFilter` feature.
  withFeature(({ entities }) => withBooksFilter(entities))
);
```

## مشكلات معروفة في TypeScript {#known-typescript-issues}

قد يؤدي دمج عدة features مخصصة بمُدخل ثابت إلى أخطاء غير متوقعة في التصريف:

```ts
function withZ() {
  return signalStoreFeature(
    { state: type<{ x: number }>() },
    withState({ z: 10 })
  );
}

function withW() {
  return signalStoreFeature(
    { state: type<{ y: number }>() },
    withState({ w: 100 })
  );
}

const Store = signalStore(
  withState({ x: 10, y: 100 }),
  withZ(),
  withW()
); // ❌ compilation error
```

تظهر هذه المشكلة تحديدًا مع الـ features المخصصة التي تقبل مُدخلًا لكنها لا تعرّف أي generic parameters.
ولتجنّب هذه المشكلة، يُوصى بتحديد generic غير مستخدم لهذه الـ features المخصصة:

<ngrx-code-example>

```ts
//            👇
function withZ<_>() {
  return signalStoreFeature(
    { state: type<{ x: number }>() },
    withState({ z: 10 })
  );
}

//            👇
function withW<_>() {
  return signalStoreFeature(
    { state: type<{ y: number }>() },
    withState({ w: 100 })
  );
}

const Store = signalStore(
  withState({ x: 10, y: 100 }),
  withZ(),
  withW()
); // ✅ works as expected
```

</ngrx-code-example>
