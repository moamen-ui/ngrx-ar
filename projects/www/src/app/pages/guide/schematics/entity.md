# الـ entity {#entity}

---

## نظرة عامة {#overview}

تنشئ مجموعة من ملفات الـ entity لإدارة مجموعة (collection) باستخدام `@ngrx/entity`، تشمل مجموعة من `actions` الجاهزة، و`model` للمجموعة، و`reducer` مع selectors للحالة (state).

## الأمر {#command}

```sh
ng generate entity EntityName [options]
```

##### أو {#or}

```sh
ng generate en EntityName [options]
```

## الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ entity.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

ضع ملف الـ effects داخل مجلد مبني على `name` الخاص بالـ entity.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

حدّد مسار ملف يحتوي على `Angular Module` وسيُضاف الـ reducer الخاص بالـ entity إلى المصفوفة (array) `imports` فيه باستخدام `StoreModule.forFeature`.

- `--module`
  - الاختصار: `-m`
  - النوع: `string`

حدّد مسار ملف `reducers` يحتوي على واجهة (interface) للحالة (state) وخريطة كائنات (object map) من الـ reducers الخاصة بالـ actions. ستُستورد واجهة الـ entity المنشأة وتُضاف إلى أول واجهة معرَّفة في الملف، وسيُستورد الـ reducer الخاص بالـ entity ويُضاف إلى أول كائن معرَّف بنوع `ActionReducerMap`.

- `--reducers`
  - الاختصار: `-r`
  - النوع: `string`

أنشئ ملفات spec مرتبطة بملفات الـ entity.

- `--skip-tests`
  - النوع: `boolean`
  - الافتراضي: `false`

## أمثلة {#examples}

أنشئ مجموعة ملفات entity باسم `User` وأضفها إلى خريطة الـ reducers المعرَّفة التي أُنشئت من [feature state](guide/schematics/store#examples).

```sh
ng generate entity User --reducers reducers/index.ts
```

أنشئ مجموعة ملفات entity باسم `User` داخل مجلد متداخل.

```sh
ng generate entity User --flat false
```

أنشئ مجموعة ملفات entity باسم `User` وسجّلها داخل `Angular Module` في الملف `app.module.ts` كـ feature state.

```sh
ng generate entity User -m app.module.ts
```
