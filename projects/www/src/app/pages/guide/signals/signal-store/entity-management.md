# إدارة الـ entities {#entity-management}

يوفّر الـ plugin المسمّى `@ngrx/signals/entities` طريقة بسيطة وفعّالة لإدارة الـ entity collections في NgRx SignalStore.
ويقدّم هذا الـ plugin الـ feature المسمّى `withEntities` ومجموعة من الـ entity updaters.

## الـ feature المسمّى `withEntities` {#withentities-feature}

يدمج الـ feature المسمّى `withEntities` حالة (state) الـ entities في الـ store.
افتراضيًا، تشترط `withEntities` أن تكون للـ entity خاصية (property) `id`، تُستخدم معرّفًا فريدًا ويجب أن يكون نوعها (type) `EntityId`، أي `string` أو `number`.

<ngrx-code-example header="todos-store.ts">

```ts
import { computed } from '@angular/core';
import { signalStore } from '@ngrx/signals';
import { withEntities } from '@ngrx/signals/entities';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export const TodosStore = signalStore(withEntities<Todo>());
```

</ngrx-code-example>

يضيف الـ feature المسمّى `withEntities` الـ signals الآتية إلى `TodosStore`:

- `ids: Signal&lt;EntityId[]&gt;`: مصفوفة (array) بمعرّفات جميع الـ entities.
- `entityMap: Signal&lt;EntityMap&lt;Todo&gt;&gt;`: خريطة (map) للـ entities، يكون فيها كل مفتاح معرّفًا.
- `entities: Signal&lt;Todo[]&gt;`: مصفوفة بجميع الـ entities.

الخاصيتان `ids` و`entityMap` من الـ state slices، أما `entities` فهي computed signal.

## الـ entity updaters {#entity-updaters}

يوفّر الـ plugin المسمّى `entities` مجموعة من الـ entity updaters المستقلة.
ويمكن استخدام هذه الدوال (functions) مع `patchState` لتسهيل تحديث الـ entity collections.

<ngrx-code-example header="todos-store.ts">

```ts
import { patchState, signalStore, withMethods } from '@ngrx/signals';
import {
  addEntity,
  removeEntities,
  updateAllEntities,
  withEntities,
} from '@ngrx/signals/entities';

type Todo = {
  /* ... */
};

export const TodosStore = signalStore(
  withEntities<Todo>(),
  withMethods((store) => ({
    addTodo(todo: Todo): void {
      patchState(store, addEntity(todo));
    },
    removeEmptyTodos(): void {
      patchState(
        store,
        removeEntities(({ text }) => !text)
      );
    },
    completeAllTodos(): void {
      patchState(store, updateAllEntities({ completed: true }));
    },
  }))
);
```

</ngrx-code-example>

### `addEntity` {#addentity}

تضيف entity إلى الـ collection.
وإذا كان في الـ entity collection عنصر له المعرّف نفسه، فلا يُستبدل ولا يُرمى خطأ.

```ts
patchState(store, addEntity(todo));
```

### `addEntities` {#addentities}

تضيف عدة entities إلى الـ collection.
وإذا كان في الـ entity collection عناصر لها المعرّفات نفسها، فلا تُستبدل ولا يُرمى خطأ.

```ts
patchState(store, addEntities([todo1, todo2]));
```

### `prependEntity` {#prependentity}

تضيف entity إلى بداية الـ collection.
وإذا كان في الـ entity collection عنصر له المعرّف نفسه، فلا تُضاف ولا يُرمى خطأ.

```ts
patchState(store, prependEntity(todo));
```

### `prependEntities` {#prependentities}

تضيف عدة entities إلى بداية الـ collection مع الحفاظ على ترتيبها النسبي.
وإذا كان في الـ entity collection عناصر لها المعرّفات نفسها، فلا تُضاف ولا يُرمى خطأ.

```ts
patchState(store, prependEntities([todo1, todo2]));
```

### `updateEntity` {#updateentity}

تحدّث entity في الـ collection بحسب المعرّف، وتدعم التحديثات الجزئية. ولا يُرمى خطأ إن لم يكن الـ entity موجودًا.

```ts
patchState(
  store,
  updateEntity({ id: 1, changes: { completed: true } })
);

patchState(
  store,
  updateEntity({
    id: 1,
    changes: (todo) => ({ completed: !todo.completed }),
  })
);
```

### `updateEntities` {#updateentities}

تحدّث عدة entities في الـ collection بحسب المعرّفات أو بحسب شرط (predicate)، وتدعم التحديثات الجزئية. ولا يُرمى خطأ إن لم تكن الـ entities موجودة.

```ts
// update entities by IDs
patchState(
  store,
  updateEntities({ ids: [1, 2], changes: { completed: true } })
);

patchState(
  store,
  updateEntities({
    ids: [1, 2],
    changes: (todo) => ({ completed: !todo.completed }),
  })
);

// update entities by predicate
patchState(
  store,
  updateEntities({
    predicate: ({ text }) => text.endsWith('✅'),
    changes: { text: '' },
  })
);

patchState(
  store,
  updateEntities({
    predicate: ({ text }) => text.endsWith('❓'),
    changes: (todo) => ({ text: todo.text.slice(0, -1) }),
  })
);
```

### `updateAllEntities` {#updateallentities}

تحدّث جميع الـ entities في الـ collection، وتدعم التحديثات الجزئية. ولا يُرمى خطأ إن لم تكن الـ entities موجودة.

```ts
patchState(store, updateAllEntities({ text: '' }));

patchState(
  store,
  updateAllEntities((todo) => ({ text: `${todo.text} ${todo.id}` }))
);
```

### `setEntity` {#setentity}

تضيف entity إلى الـ collection أو تستبدله.

```ts
patchState(store, setEntity(todo));
```

### `setEntities` {#setentities}

تضيف عدة entities إلى الـ collection أو تستبدلها.

```ts
patchState(store, setEntities([todo1, todo2]));
```

### `setAllEntities` {#setallentities}

تستبدل الـ entity collection الحالي بالـ collection المُمرَّر.

```ts
patchState(store, setAllEntities([todo1, todo2, todo3]));
```

### `upsertEntity` {#upsertentity}

تضيف entity إلى الـ collection أو تحدّثه.
وعند التحديث لا تستبدل الـ entity الموجود، بل تدمجه مع الـ entity المُمرَّر.
ولا تُدمج مع الـ entity الموجود إلا الخصائص (properties) المُمرَّرة في الـ entity المحدَّث.
أما الخصائص غير الموجودة فيها فتبقى دون تغيير.

```ts
patchState(store, upsertEntity(todo));
```

### `upsertEntities` {#upsertentities}

تضيف عدة entities إلى الـ collection أو تحدّثها.
وعند التحديث لا تستبدل الـ entities الموجودة، بل تدمجها مع الـ entities المُمرَّرة.
ولا تُدمج مع الـ entities الموجودة إلا الخصائص (properties) المُمرَّرة في الـ entities المحدَّثة.
أما الخصائص غير الموجودة فيها فتبقى دون تغيير.

```ts
patchState(store, upsertEntities([todo1, todo2]));
```

### `removeEntity` {#removeentity}

تحذف entity من الـ collection بحسب المعرّف. ولا يُرمى خطأ إن لم يكن الـ entity موجودًا.

```ts
patchState(store, removeEntity(1));
```

### `removeEntities` {#removeentities}

تحذف عدة entities من الـ collection بحسب المعرّفات أو بحسب شرط (predicate). ولا يُرمى خطأ إن لم تكن الـ entities موجودة.

```ts
// remove entities by IDs
patchState(store, removeEntities([1, 2]));

// remove entities by predicate
patchState(
  store,
  removeEntities((todo) => todo.completed)
);
```

### `removeAllEntities` {#removeallentities}

تحذف جميع الـ entities من الـ collection. ولا يُرمى خطأ إن لم تكن الـ entities موجودة.

```ts
patchState(store, removeAllEntities());
```

## معرّف entity مخصص {#custom-entity-identifier}

إذا لم يكن للـ entity معرّف اسمه `id`، فيجب استخدام selector مخصص للمعرّف (ID selector).
وينبغي أن يكون نوع القيمة التي يُرجعها الـ selector (return type) `string` أو `number`.

ويجب تمرير الـ ID selector المخصص عند إضافة الـ entities أو تعيينها أو تحديثها.
لذلك تتضمن جميع صيغ الدوال `add*` و`set*` و`update*` وسيطًا (argument) ثانيًا اختياريًا، هو كائن (object) إعدادات يتيح تحديد الدالة `selectId`.

<ngrx-code-example header="todos-store.ts">

```ts
import { patchState, signalStore, withMethods } from '@ngrx/signals';
import {
  addEntities,
  removeEntity,
  SelectEntityId,
  setEntity,
  updateAllEntities,
  withEntities,
} from '@ngrx/signals/entities';

type Todo = {
  key: number;
  text: string;
  completed: boolean;
};

const selectId: SelectEntityId<Todo> = (todo) => todo.key;

export const TodosStore = signalStore(
  withEntities<Todo>(),
  withMethods((store) => ({
    addTodos(todos: Todo[]): void {
      patchState(store, addEntities(todos, { selectId }));
    },
    setTodo(todo: Todo): void {
      patchState(store, setEntity(todo, { selectId }));
    },
    completeAllTodos(): void {
      patchState(
        store,
        updateAllEntities({ completed: true }, { selectId })
      );
    },
    removeTodo(key: number): void {
      patchState(store, removeEntity(key));
    },
  }))
);
```

</ngrx-code-example>

أما updaters الحذف `remove*` فتختار المعرّف الصحيح تلقائيًا، ولذلك لا حاجة إلى تمرير ID selector مخصص.

## الـ entity collections المسمّاة {#named-entity-collections}

يتيح الـ feature المسمّى `withEntities` تحديد بادئة مخصصة لخصائص (properties) الـ entities، وذلك بتمرير اسم الـ collection وسيطًا (argument) للإدخال.

<ngrx-code-example header="todos-store.ts">

```ts
import { signalStore, type } from '@ngrx/signals';
import { withEntities } from '@ngrx/signals/entities';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export const TodosStore = signalStore(
  // 💡 Entity type is specified using the `type` function.
  withEntities({ entity: type<Todo>(), collection: 'todo' })
);
```

</ngrx-code-example>

تتغيّر أسماء الخصائص في `TodosStore` من `ids` و`entityMap` و`entities` إلى `todoIds` و`todoEntityMap` و`todoEntities`.

وتتطلب جميع الـ updaters التي تعمل على entity collections مسمّاة اسمًا للـ collection.

<ngrx-code-example header="todos-store.ts">

```ts
import {
  patchState,
  signalStore,
  type,
  withMethods,
} from '@ngrx/signals';
import {
  addEntity,
  removeEntity,
  withEntities,
} from '@ngrx/signals/entities';

type Todo = {
  /* ... */
};

export const TodosStore = signalStore(
  withEntities({ entity: type<Todo>(), collection: 'todo' }),
  withMethods((store) => ({
    addTodo(todo: Todo): void {
      patchState(store, addEntity(todo, { collection: 'todo' }));
    },
    removeTodo(id: number): void {
      patchState(store, removeEntity(id, { collection: 'todo' }));
    },
  }))
);
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

تتيح الـ entity collections المسمّاة إدارة عدة collections في store واحد، باستخدام الـ feature المسمّى `withEntities` أكثر من مرة.

```ts
export const LibraryStore = signalStore(
  withEntities({ entity: type<Book>(), collection: 'book' }),
  withEntities({ entity: type<Author>(), collection: 'author' }),
  withEntities({ entity: type<Category>(), collection: 'category' }),
  withMethods((store) => ({
    addBook(book: Book): void {
      patchState(store, addEntity(book, { collection: 'book' }));
    },
    addAuthor(author: Author): void {
      patchState(store, addEntity(author, { collection: 'author' }));
    },
    addCategory(category: Category): void {
      patchState(
        store,
        addEntity(category, { collection: 'category' })
      );
    },
  }))
);
```

ومع أن إدارة عدة collections في store واحد ممكنة، فيُوصى في أغلب الحالات بتخصيص store مستقل لكل نوع (type) من الـ entities.

</ngrx-docs-alert>

## الدالة `entityConfig` {#entityconfig}

تقلّل الدالة `entityConfig` الشيفرة المتكررة عند تعريف إعدادات entity مخصصة، وتضمن قوة الأنواع (strong typing).
وهي تقبل كائنًا (object) للإعدادات، نوع (type) الـ entity فيه مطلوب، أما اسم الـ collection والـ ID selector المخصص فاختياريان.

<ngrx-code-example header="todos-store.ts">

```ts
import {
  patchState,
  signalStore,
  type,
  withMethods,
} from '@ngrx/signals';
import {
  addEntity,
  entityConfig,
  removeEntity,
  withEntities,
} from '@ngrx/signals/entities';

type Todo = {
  key: number;
  text: string;
  completed: boolean;
};

const todoConfig = entityConfig({
  entity: type<Todo>(),
  collection: 'todo',
  selectId: (todo) => todo.key,
});

export const TodosStore = signalStore(
  withEntities(todoConfig),
  withMethods((store) => ({
    addTodo(todo: Todo): void {
      patchState(store, addEntity(todo, todoConfig));
    },
    removeTodo(todo: Todo): void {
      patchState(store, removeEntity(todo, todoConfig));
    },
  }))
);
```

</ngrx-code-example>

## الـ entity collections الخاصة {#private-entity-collections}

تُعرَّف الـ entity collections الخاصة باستخدام البادئة `_` في اسم الـ collection.

<ngrx-code-example>

```ts
const todoConfig = entityConfig({
  entity: type<Todo>(),
  // 👇 private collection
  collection: '_todo',
});

const TodosStore = signalStore(
  withEntities(todoConfig),
  withComputed(({ _todoEntities }) => ({
    // 👇 exposing entity array publicly
    todos: _todoEntities,
  }))
);

@Component({
  /* ... */
  template: `
    <h1>Todos</h1>
    <ngrx-todo-list [todos]="store.todos()" />
  `,
  providers: [TodosStore],
})
class Todos {
  readonly store = inject(TodosStore);
}
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

للمزيد عن أعضاء الـ store الخاصة، انظر دليل [أعضاء الـ store الخاصة](/guide/signals/signal-store/private-store-members).

</ngrx-docs-alert>
