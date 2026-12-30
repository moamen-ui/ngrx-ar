# on-function-explicit-return-type {#on-function-explicit-return-type}

يجب أن يكون للدالة `on` نوع إرجاع (return type) صريح.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

عندما نستخدم الدالة `on` لإنشاء الـ reducers، فإننا عادةً ننسخ الحالة (state) إلى كائن (object) جديد، ثم نضيف بعد ذلك الخصائص (properties) التي تتغير عقب الـ action المعيّن. وقد يؤدي هذا إلى مشكلات غير متوقعة في الأنواع، إذ يمكننا إضافة خصائص جديدة إلى الحالة لم تكن موجودة من قبل. ولا يعدّ TypeScript هذا مشكلة، وقد يغيّر واجهة (interface) الحالة. والحل هو تحديد نوع إرجاع صريح للـ callback الخاص بالدالة `on`.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export interface AppState {
  username: string;
}

const reducer = createReducer<AppState>(
  { username: '' },
  on(setUsername, (state, action) => ({
    ...state,
    username: action.payload,
    newProperty: 1, // we added a property that does not exist on `AppState`, and TS won't catch this problem
  }))
);
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export interface AppState {
  username: string;
}

const reducer = createReducer<AppState>(
  { username: '' },
  on(
    setUsername,
    (state, action): AppState => ({
      ...state,
      username: action.payload,
      // adding new properties that do not exist on `AppState` is impossible, as the function return type is explicitly stated
    })
  )
);
```

</ngrx-code-example>
