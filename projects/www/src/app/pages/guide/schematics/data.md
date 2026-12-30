# الـ data {#data}

---

## نظرة عامة {#overview}

تنشئ نموذج (model) الـ data entity والـ service الخاص به.

## الأمر {#command}

```sh
ng generate data EntityName [options]
```

##### أو {#or}

```sh
ng generate dt EntityName [options]
```

### الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ entity.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

ضع ملفات الـ data entity داخل مجلد مبني على `data`.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

اجمع ملفات الـ data entity داخل مجلد `data`.

- `--group`
  - الاختصار: `-g`
  - النوع: `boolean`
  - الافتراضي: `false`

أنشئ ملف spec إلى جانب ملفات الـ data entity.

- `--skip-tests`
  - النوع: `boolean`
  - الافتراضي: `false`

#### أمثلة {#examples}

أنشئ ملفات data entity باسم `User` مع ملف spec مرتبط بها.

```sh
ng generate data User
```

أنشئ ملفات data entity باسم `User` داخل مجلد متداخل

```sh
ng generate data User --flat false
```

أنشئ ملف data entity باسم `User` داخل مجلد `data` متداخل

```sh
ng generate data User --group
```
