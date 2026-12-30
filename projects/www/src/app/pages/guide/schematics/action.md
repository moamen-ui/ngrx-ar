# الـ action {#action}

---

## نظرة عامة {#overview}

تنشئ ملف actions يحتوي على action تجريبي، معرَّف بالدالة (function) `createActionGroup`.

## الأمر {#command}

```sh
ng generate action ActionName [options]
```

##### أو {#or}

```sh
ng generate a ActionName [options]
```

### الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ actions.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

حدّد المسار الذي سيُنشأ فيه ملف الـ actions.

- `--path`
  - النوع: `string`
  - الصيغة: `path`
  - ظاهر: `false`
  - الافتراضي: `working directory`

ضع ملف الـ actions داخل مجلد مبني على `name` الخاص بالـ action.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

اجمع ملف الـ actions داخل مجلد `actions`.

- `--group`
  - الاختصار: `-g`
  - النوع: `boolean`
  - الافتراضي: `false`

يحدد ما إذا كانت ستُنشأ الـ actions الخاصة بنجاح استجابات الـ API وفشلها.

- `--api`
  - الاختصار: `-a`
  - النوع: `boolean`
  - الافتراضي: `false`

حدّد البادئة (prefix) الخاصة بالـ actions.

- `--prefix`
  - النوع: `string`
  - الافتراضي: `load`

## أمثلة {#examples}

أنشئ ملف actions باسم `User` مع ملف spec مرتبط به.

```sh
ng generate action User
```

أنشئ ملف actions باسم `User` داخل مجلد متداخل

```sh
ng generate action User --flat false
```

أنشئ ملف actions باسم `User` داخل مجلد `actions` متداخل

```sh
ng generate action User --group
```
