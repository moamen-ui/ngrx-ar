# الـ store {#store}

---

## نظرة عامة {#overview}

تنشئ الإعداد الابتدائي لإدارة الحالة (state) وتسجّل feature states جديدة. وتسجّل تكامل `@ngrx/store-devtools`، وتنشئ ملف إدارة الحالة الذي يحتوي على واجهة (interface) الحالة، وخريطة الكائنات (object map) من الـ reducers الخاصة بالـ actions، وأي meta-reducers مرتبطة بها.

## الأمر {#command}

```sh
ng generate store State [options]
```

##### أو {#or}

```sh
ng generate st State [options]
```

## الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الحالة (state).

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

حدّد مسار ملف يحتوي على `Angular Module` وسيُضاف الـ feature state إلى المصفوفة (array) `imports` فيه باستخدام `StoreModule.forFeature` أو `StoreModule.forRoot`.

- `--module`
  - الاختصار: `-m`
  - النوع: `string`

عند استخدامه مع الخيار `--module`، يسجّل الحالة داخل `Angular Module` باستخدام `StoreModule.forRoot`. ويجب ألا يُستخدم الخيار `--root` إلا لإعداد providers العامة الخاصة بـ `@ngrx/store`.

- `--root`
  - النوع: `boolean`
  - الافتراضي: `false`

يوفّر الحد الأدنى فقط من الإعداد لإدارة حالة الـ root. ولا يسجّل سوى `StoreModule.forRoot()` في الـ module المحدد مع كائن (object) فارغ، وفحوصات runtime الافتراضية.

- `--minimal`
  - النوع: `boolean`
  - الافتراضي: `false`

حدّد المجلد الذي ستُنشأ فيه ملفات الحالة.

- `--state-path`
  - النوع: `string`
  - الافتراضي: `reducers`

حدّد اسم الواجهة (interface) المُصدَّرة الخاصة بالحالة. وعند التعريف مع الخيار `--root`، يُستخدم اسم الـ store لتحديد اسم الواجهة.

- `--state-interface`
  - النوع: `string`
  - الافتراضي: `State`

## أمثلة {#examples}

أنشئ ملفات إدارة الحالة الابتدائية وسجّلها داخل `app.module.ts`.

```sh
ng generate store State --root --module app.module.ts
```

أنشئ feature state باسم `Admin` داخل المجلد `admin` وسجّله في الملف `admin.module.ts` الموجود في المجلد نفسه.

```sh
ng generate module admin --flat false
ng generate store admin/Admin -m admin.module.ts
```

أنشئ ملفات إدارة الحالة الابتدائية داخل مجلد `store` وسجّلها داخل `app.module.ts`.

```sh
ng generate store State --root --state-path store --module app.module.ts
```
