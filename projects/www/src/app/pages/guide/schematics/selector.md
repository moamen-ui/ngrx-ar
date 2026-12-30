# الـ selector {#selector}

---

## نظرة عامة {#overview}

تنشئ ملف selectors خاصًا بـ `@ngrx/store`.

## الأمر {#command}

```sh
ng generate selector selectorName [options]
```

##### أو {#or}

```sh
ng generate se selectorName [options]
```

## الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ selectors.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

ضع ملف الـ selectors داخل مجلد مبني على `name` الخاص بالـ selector.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

اجمع ملف الـ selectors داخل مجلد `selectors`.

- `--group`
  - الاختصار: `-g`
  - النوع: `boolean`
  - الافتراضي: `false`

أنشئ ملف spec إلى جانب ملف الـ selectors.

- `--skip-tests`
  - النوع: `boolean`
  - الافتراضي: `false`

## أمثلة {#examples}

أنشئ ملف selectors.

```sh
ng generate selector User
```

أنشئ ملف selectors داخل مجلد `selectors` متداخل

```sh
ng generate selector User --group
```
