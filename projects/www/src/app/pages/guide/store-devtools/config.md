# خيارات الـ instrumentation {#instrumentation-options}

عند استدعاء الـ instrumentation، يمكنك تمرير كائن (object) إعدادات اختياري. وكما ذُكر، فإن كل خاصية (property) في الكائن الذي تمرره اختيارية.

## خصائص كائن الإعدادات {#configuration-object-properties}

### `maxAge` {#maxage}

عدد (>1) | `false`: أقصى عدد من الـ actions يُسمح بحفظه في شجرة السجل. تُحذف أقدم الـ actions عند الوصول إلى `maxAge`. وهذا الخيار مهم جدًا للأداء. القيمة الافتراضية `false` (بلا حد).

### `logOnly` {#logonly}

قيمة منطقية: تتصل بإضافة الـ Devtools في وضع التسجيل فقط. القيمة الافتراضية `false`، وهي تفعّل كل [ميزات](https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#features) الإضافة.

### `autoPause` {#autopause}

قيمة منطقية: توقف تسجيل الـ actions وتغيّرات الحالة (state) عندما تكون نافذة الإضافة غير مفتوحة. القيمة الافتراضية `false`.

### `name` {#name}

سلسلة نصية (string): اسم النسخة الذي يظهر في صفحة الـ monitor. القيمة الافتراضية NgRx Store DevTools.

### `monitor` {#monitor}

دالة (function): إعداد دالة الـ monitor التي تريد ربطها.

### `actionSanitizer` {#actionsanitizer}

دالة (function): تأخذ كائن `action` ورقم المعرّف (id) وسيطين (arguments)، ويجب أن تُرجع كائن `action`.

### `stateSanitizer` {#statesanitizer}

دالة (function): تأخذ كائن `state` والفهرس (index) وسيطين (arguments)، ويجب أن تُرجع كائن `state`.

### `serialize` {#serialize}

- الخيارات
  - `undefined`: يُستخدم `JSON.stringify` المعتاد لإرسال البيانات
  - `false`: تُعالَج أيضًا المراجع الدائرية (circular references)
  - `true`: تُعالَج أيضًا التواريخ والتعابير النمطية (regex) و`undefined` والأنواع الأولية (primitives) وكائنات (objects) الأخطاء والـ symbols والـ maps والـ sets والدوال (functions)
  - كائن: يحتوي على المفاتيح `date` و`regex` و`undefined` و`NaN` و`infinity` و`Error` و`Symbol` و`Map` و`Set` و`function`. يمكنك تحديد ما يجب تضمينه منها بضبطه على `true`. وفي مفتاح `function` يمكنك أيضًا تحديد دالة مخصصة تتولى الـ serialization.

لمزيد من التفاصيل، انظر [Redux DevTools Serialize](https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#serialize)

### `actionsSafelist` / `actionsBlocklist` {#actionssafelist---actionsblocklist}

مصفوفة (array) من السلاسل النصية (strings) بصيغة regex: أنواع الـ actions التي تُخفى أو تُعرض في الـ monitors، [مزيد من المعلومات هنا](https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#actionsblacklist--actionswhitelist).

### `predicate` {#predicate}

دالة (function): تُستدعى لكل action قبل الإرسال، وتأخذ الحالة (state) وكائن (object) الـ action، وتُرجع `true` إذا سمحت بإرسال البيانات الحالية إلى الـ monitor، [مزيد من المعلومات هنا](https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#predicate).

### `actionCreators` {#actioncreators}

مصفوفة (array) أو كائن (object) من الـ action creators تُتاح في الـ dispatcher الخاص بالإضافة، فيمكن عمل dispatch للـ actions يدويًا من الإضافة، [مزيد من المعلومات هنا](https://github.com/reduxjs/redux-devtools/blob/main/extension/docs/API/Arguments.md#actioncreators).

عند تمرير مصفوفة، تُدرج الـ creators في الـ dispatcher تحت نوع الـ action الخاص بها. وعند تمرير كائن (مثل action group أُنشئ بالدالة `createActionGroup`)، تُدرج الـ creators تحت مفاتيحها.

```typescript
const bookRented = createAction(
  '[Books] Rent',
  props<{ id: number }>()
);
const bookReturned = createAction(
  '[Books] Return',
  props<{ id: number }>()
);

provideStoreDevtools({
  // listed as '[Books] Rent' and '[Books] Return'
  actionCreators: [bookRented, bookReturned],
});

provideStoreDevtools({
  // listed as 'rentBook' and 'returnBook'
  actionCreators: { rentBook: bookRented, returnBook: bookReturned },
});
```

### `connectInZone` {#connectinzone}

قيمة منطقية: تحدد هذه الخاصية (property) ما إذا كان الاتصال بالإضافة يُنشأ داخل الـ zone الخاص بـ Angular أم لا. عندما تكون `false` يُنشأ الاتصال خارج الـ zone الخاص بـ Angular لتجنب دورات change detection غير الضرورية. القيمة الافتراضية `false`.

### `features` {#features}

كائن إعدادات (object): يحتوي على خصائص (properties) للميزات التي يمكن تفعيلها أو تعطيلها في إضافة المتصفح Redux DevTools. تُمرَّر هذه الخيارات إلى إضافة المتصفح كما هي حرفيًا. وبشكل افتراضي تكون كل الميزات مفعّلة. لمزيد من المعلومات زر [توثيق Redux DevTools](https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#features)

```typescript
features: {
  pause: true, // start/pause recording of dispatched actions
  lock: true, // lock/unlock dispatching actions and side effects
  persist: true, // persist states on page reloading
  export: true, // export history of actions in a file
  import: 'custom', // import history of actions from a file
  jump: true, // jump back and forth (time travelling)
  skip: true, // skip (cancel) actions
  reorder: true, // drag and drop actions in the history list
  dispatch: true, // dispatch custom actions or action creators
  test: true // generate tests for the selected actions
},
```

## مثال على الكائن عند تمريره في imports الخاصة بالـ module {#example-object-as-provided-in-module-imports}

<ngrx-code-example header="app.config.ts">

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
      autoPause: true,
      features: {
        pause: false,
        lock: true,
        persist: true,
      },
    }),
  ],
};
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

يتوفر مثال على إعداد `@ngrx/store-devtools` في التطبيقات القائمة على الـ modules عبر [الرابط التالي](https://v17.ngrx.io/guide/store-devtools).

</ngrx-docs-alert>
