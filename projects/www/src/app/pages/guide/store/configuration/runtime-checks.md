# Runtime checks {#runtime-checks}

وُجدت الـ runtime checks لتوجيه المطورين إلى اتباع المفاهيم الأساسية وأفضل الممارسات في NgRx وRedux. وهي تختصر دورة التغذية الراجعة للأخطاء التي يسهل الوقوع فيها عند بدء استخدام NgRx، وقد يقع فيها حتى المطور المتمرس. أثناء التطوير، عند مخالفة قاعدة، يُرمى خطأ يخبرك بما حدث وبمكان الخلل.

يأتي `@ngrx/store` بست (6) runtime checks مدمجة:

- مفعّلة افتراضيًا:
  - [`strictStateImmutability`](#strictstateimmutability): تتحقق من أن قيمة الحالة (state) نفسها لا تُعدَّل (mutate).
  - [`strictActionImmutability`](#strictactionimmutability): تتحقق من أن قيمة الـ actions نفسها لا تُعدَّل
- معطّلة افتراضيًا:
  - [`strictStateSerializability`](#strictstateserializability): تتحقق من أن الحالة serializable
  - [`strictActionSerializability`](#strictactionserializability): تتحقق من أن الـ actions serializable
  - [`strictActionWithinNgZone`](#strictactionwithinngzone): تتحقق من أن الـ actions يُعمل لها dispatch داخل NgZone
  - [`strictActionTypeUniqueness`](#strictactiontypeuniqueness): تتحقق من أن أنواع الـ actions المسجّلة فريدة

تُعطَّل كل هذه الفحوص تلقائيًا في نسخ بيئة الإنتاج.

## ضبط الـ runtime checks {#configuring-runtime-checks}

يمكنك تجاوز الإعدادات الافتراضية للـ runtime checks. ولفعل ذلك استخدم الخاصية (property) `runtimeChecks` في كائن (object) الإعدادات الخاص بالـ root store. ويمكنك تبديل كل فحص بقيمة `boolean`: القيمة `true` لتفعيل الفحص، والقيمة `false` لتعطيله.

<ngrx-code-example>

```ts
@NgModule({
  imports: [
    StoreModule.forRoot(reducers, {
      runtimeChecks: {
        strictStateImmutability: true,
        strictActionImmutability: true,
        strictStateSerializability: true,
        strictActionSerializability: true,
        strictActionWithinNgZone: true,
        strictActionTypeUniqueness: true,
      },
    }),
  ],
})
export class AppModule {}
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

لا يمكن تفعيل فحوص الـ serializability إذا كنت تستخدم `@ngrx/router-store` مع `FullRouterStateSerializer`. فالـ [serializer الكامل](guide/router-store/configuration) ينتج حالة (state) للـ router غير serializable، وينتج actions غير serializable. لاستخدام فحوص الـ serializability استخدم `MinimalRouterStateSerializer`، أو نفّذ serializer مخصصًا لحالة الـ router.

</ngrx-docs-alert>

### strictStateImmutability {#strictstateimmutability}

القاعدة الأولى في NgRx هي الـ immutability. يتحقق الفحص `strictStateImmutability` مما إذا كان المطور يحاول تعديل كائن (object) الحالة (state). وهذا الفحص مهم لنتمكن من التعامل مع الحالة بطريقة يمكن التنبؤ بها، فيجب أن يظل ممكنًا دائمًا إعادة بناء الحالة.

مثال على مخالفة القاعدة:

```ts
export const reducer = createReducer(
  initialState,
  on(addTodo, (state, { todo }) => {
    // Violation 1: we assign a new value to `todoInput` directly
    ((state.todoInput = ''),
      // Violation 2: `push` modifies the array
      state.todos.push(todo));
  })
);
```

ولإصلاح المخالفة السابقة، يجب إنشاء مرجع جديد للحالة:

```ts
export const reducer = createReducer(
  initialState,
  on(addTodo, (state, { todo }) => ({
    ...state,
    todoInput: '',
    todos: [...state.todos, todo],
  }))
);
```

### strictActionImmutability {#strictactionimmutability}

يستخدم الفحص نفسه الذي يستخدمه `strictStateImmutability`، لكن للـ actions. فلا ينبغي تعديل الـ action.

مثال على مخالفة القاعدة:

```ts
export const reducer = createReducer(
  initialState,
  on(addTodo, (state, { todo }) => {
    // Violation, it's not allowed to modify an action
    todo.id = generateUniqueId();
    return {
      ...state,
      todos: [...state.todos, todo],
    };
  })
);
```

ولإصلاح المخالفة السابقة، يجب تعيين id المهمة (todo) داخل الـ action creator، أو تعيينه بطريقة immutable. وبذلك يمكننا ببساطة إضافة المهمة إلى `todos` الحالية:

```ts
export const addTodo = createAction(
  '[Todo List] Add Todo',
  (description: string) => ({ id: generateUniqueId(), description })
);
export const reducer = createReducer(
  initialState,
  on(addTodo, (state, { todo }) => ({
    ...state,
    todos: [...state.todos, todo],
  }))
);
```

### strictStateSerializability {#strictstateserializability}

يتحقق هذا الفحص مما إذا كانت الحالة (state) serializable. والحالة التي تكون serializable مهمة لنتمكن من حفظ الحالة الحالية وإعادة تحميلها (rehydrate) مستقبلًا.

مثال على مخالفة القاعدة:

```ts
export const reducer = createReducer(
  initialState,
  on(completeTodo, (state, { id }) => ({
    ...state,
    todos: {
      ...state.todos,
      [id]: {
        ...state.todos[id],
        // Violation, Date is not serializable
        completedOn: new Date(),
      },
    },
  }))
);
```

ولإصلاح المخالفة السابقة يجب جعل الكائن `Date` serializable:

```ts
export const reducer = createReducer(
  initialState,
  on(completeTodo, (state, { id }) => ({
    ...state,
    todos: {
      ...state.todos,
      [id]: {
        ...state.todos[id],
        completedOn: new Date().toJSON(),
      },
    },
  }))
);
```

### strictActionSerializability {#strictactionserializability}

يشبه الفحص `strictActionSerializability` الفحص `strictStateSerializability`، لكنه كما يدل اسمه يتحقق مما إذا كان الـ action serializable. فيجب أن يكون الـ action serializable لكي يمكن إعادة تشغيله (replay)، وهذا قد يفيد أثناء التطوير عند استخدام Redux DevTools، وفي بيئة الإنتاج لتصحيح الأخطاء.

مثال على مخالفة القاعدة:

```ts
const createTodo = createAction(
  '[Todo List] Add new todo',
  (todo) => ({
    todo,
    // Violation, a function is not serializable
    logTodo: () => {
      console.log(todo);
    },
  })
);
```

ولإصلاح هذه المخالفة لا تضف دوال (functions) إلى الـ actions، وبدلًا من ذلك يمكن إنشاء دالة:

```ts
const createTodo = createAction(
  '[Todo List] Add new todo',
  props<{ todo: Todo }>()
);

function logTodo(todo: Todo) {
  console.log(todo);
}
```

<ngrx-docs-alert type="inform">

لاحظ أنك قد لا تحتاج إلى ضبط `strictActionSerializability` على `true` ما لم تكن تخزّن الـ actions أو تعيد تشغيلها باستخدام موارد خارجية، مثل `localStorage`.

</ngrx-docs-alert>

### strictActionWithinNgZone {#strictactionwithinngzone}

يتحقق الفحص `strictActionWithinNgZone` من أن الـ actions يُعمل لها dispatch بواسطة مهام غير متزامنة (asynchronous) تعمل داخل `NgZone`. فالـ actions التي يُعمل لها dispatch بواسطة مهام تعمل خارج `NgZone` لن تُطلق change detection عند اكتمالها، وقد ينتج عن ذلك عرض قديم (stale view).

مثال على مخالفة القاعدة:

```ts
// Callback running outside of NgZone
function callbackOutsideNgZone() {
  this.store.dispatch(clearTodos());
}
```

للإصلاح، تأكد من أن الـ actions تعمل داخل `NgZone`. حدّد مصدر الحدث (event)، ثم تحقق مما إذا كان يمكن تحديث الشيفرة لاستخدام ميزة تدعم `NgZone`. وإن لم يكن ذلك ممكنًا فاستخدم `NgZone.run` لتشغيل المهمة غير المتزامنة داخل NgZone صراحةً.

```ts
import { NgZone } from '@angular/core';

constructor(private ngZone: NgZone){}

// Callback running outside of NgZone brought back in NgZone.
function callbackOutsideNgZone(){
  this.ngZone.run(() => {
    this.store.dispatch(clearTodos());
  }
}
```

### strictActionTypeUniqueness {#strictactiontypeuniqueness}

يحميك الفحص `strictActionTypeUniqueness` من تسجيل نوع الـ action نفسه أكثر من مرة.

مثال على مخالفة القاعدة:

```ts
export const customerPageLoaded = createAction(
  '[Customers Page] Loaded'
);
export const customerPageRefreshed = createAction(
  '[Customers Page] Loaded'
);
```

وإصلاح المخالفة هو إنشاء أنواع فريدة للـ actions:

<ngrx-code-example>

```ts
export const customerPageLoaded = createAction(
  '[Customers Page] Loaded'
);
export const customerPageRefreshed = createAction(
  '[Customers Page] Refreshed'
);
```

</ngrx-code-example>
