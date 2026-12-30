# الـ container {#container}

---

## نظرة عامة {#overview}

تنشئ component يُحقن فيه `Store` عبر الـ constructor. ويمكنك اختياريًا تحديد مسار الـ reducers ومسار واجهة (interface) الحالة (state) الخاصة بك.

## الأمر {#command}

```sh
ng generate container ComponentName [options]
```

##### أو {#or}

```sh
ng generate co ComponentName [options]
```

### الخيارات العامة {#general-options}

[خيارات الـ component](https://github.com/angular/angular-cli/wiki/generate-component#options) في `Angular CLI`.

## خيارات الـ container {#container-options}

حدّد مسار الملف الذي يحتوي على واجهة (interface) الحالة (state) المُصدَّرة

- `--state`
  - النوع: `string`

حدّد اسم الواجهة المُصدَّرة الخاصة بالحالة

- `--state-interface`
  - النوع: `string`
  - الافتراضي: `State`

يحدد ما إذا كان سيُنشأ اختبار وحدة (unit test) أو اختبار تكامل (integration test)

- `--test-depth`
  - النوع: `string`
  - القيم: `unit|integration`
  - الافتراضي: `integration`

## أمثلة {#examples}

أنشئ container component باسم `UsersPage` مع استيراد الـ reducers الخاصة بك، وجعل نوع `Store` واجهة (interface) مخصصة اسمها `MyState`.

```sh
ng generate container UsersPage --state reducers/index.ts --state-interface MyState
```

إذا أردت إنشاء container مع ملف scss، فأضف `@ngrx/schematics:container` إلى `schematics` في ملف `angular.json`.

```json
"schematics": {
  "@ngrx/schematics:container": {
    "style": "scss"
  }
}
```
