# الـ reducer {#reducer}

---

## نظرة عامة {#overview}

تنشئ ملف reducer يحتوي على واجهة (interface) للحالة (state)،
وكائن (object) للحالة الابتدائية الخاصة بالـ reducer، ودالة (function) reducer.

## الأمر {#command}

```sh
ng generate reducer ReducerName [options]
```

##### أو {#or}

```sh
ng generate r ReducerName [options]
```

### الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ reducer.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

ضع ملف الـ reducer داخل مجلد مبني على `name` الخاص بالـ reducer.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

اجمع ملف الـ reducer داخل مجلد `reducers`.

- `--group`
  - الاختصار: `-g`
  - النوع: `boolean`
  - الافتراضي: `false`

حدّد مسار ملف يحتوي على `Angular Module` وسيُضاف الـ reducer الخاص بالـ entity إلى المصفوفة (array) `imports` فيه باستخدام `StoreModule.forFeature`.

- `--module`
  - الاختصار: `-m`
  - النوع: `string`

حدّد مسار ملف `reducers` يحتوي على واجهة (interface) للحالة (state) وخريطة كائنات (object map) من الـ reducers الخاصة بالـ actions. ستُستورد واجهة الـ reducer المنشأة وتُضاف إلى أول واجهة معرَّفة في الملف، وسيُستورد الـ reducer ويُضاف إلى أول كائن معرَّف بنوع `ActionReducerMap`.

- `--reducers`
  - الاختصار: `-r`
  - النوع: `string`

يحدد ما إذا كان يجب إضافة الـ actions الخاصة بنجاح استجابات الـ API وفشلها إلى الـ reducer.

- `--api`
  - الاختصار: `-a`
  - النوع: `boolean`
  - الافتراضي: `false`

أنشئ ملف spec إلى جانب ملف الـ reducer.

- `--skip-tests`
  - النوع: `boolean`
  - الافتراضي: `false`

## أمثلة {#examples}

أنشئ ملف reducer باسم `User` وأضفه إلى خريطة الـ reducers المعرَّفة التي أُنشئت من [feature state](guide/schematics/store#examples).

```sh
ng generate reducer User --reducers reducers/index.ts
```

أنشئ ملف reducer باسم `User` داخل مجلد متداخل مبني على اسم الـ reducer.

```sh
ng generate reducer User --flat false
```

أنشئ reducer باسم `User` وسجّله داخل `Angular Module` في الملف `app.module.ts`.

```sh
ng generate reducer User --module app.module.ts
```

أنشئ ملف reducer باسم `User` داخل مجلد `reducers` متداخل.

```sh
ng generate reducer User --group
```
