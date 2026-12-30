# @ngrx/schematics {#ngrx-schematics}

مكتبة scaffolding لتطبيقات Angular التي تستخدم مكتبات NgRx.

يوفّر Schematics أوامر في Angular CLI لإنشاء الملفات عند بناء مناطق feature جديدة في NgRx أو توسيع الموجود منها. وهذه الأداة مبنية على [`Schematics`](https://angular.dev/tools/cli/schematics)، وتتكامل مع [`Angular CLI`](https://angular.dev/tools/cli).

## التثبيت {#installation}

تجد تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/schematics/install).

## الـ dependencies {#dependencies}

بعد تثبيت `@ngrx/schematics`، ثبّت الـ dependencies الخاصة بـ NgRx.

```sh
npm install @ngrx/{store,effects,entity,store-devtools} --save
```

```sh
yarn add @ngrx/{store,effects,entity,store-devtools}
```

## إعداد الحالة الابتدائية {#initial-state-setup}

أنشئ إعداد إدارة الحالة (state) الابتدائي وسجّله داخل `app.module.ts`

```sh
ng generate @ngrx/schematics:store State --root --module app.module.ts
```

<ngrx-docs-alert type="inform">

لا حاجة إلى البادئة @ngrx/schematics في الأمر إلا إذا لم يُضبط collection افتراضي.

</ngrx-docs-alert>

## إعداد الـ effects الابتدائي {#initial-effects-setup}

أنشئ الـ root effects وسجّلها داخل `app.module.ts`

```sh
ng generate @ngrx/schematics:effect App --root --module app.module.ts
```

## إضافة schematics الخاصة بـ NgRx إلى schematicCollections {#adding-ngrx-schematics-to-schematiccollections}

لاستخدام `@ngrx/schematics` في مشروع Angular CLI، أضفه يدويًا إلى ملف `angular.json` أو استخدم الأمر التالي:

```sh
ng config cli.schematicCollections "[\"@ngrx/schematics\"]"
```

ستحصل على النتيجة التالية في ملف `angular.json`:

```json
{
  "cli": {
    "schematicCollections": ["@ngrx/schematics"]
  }
}
```

أو ستحصل على النتيجة التالية عند تسجيل Angular schematic أيضًا:

```json
{
  "cli": {
    "schematicCollections": [
      "@schematics/angular",
      "@ngrx/schematics"
    ]
  }
}
```

ويحتوي [collection schema](https://github.com/ngrx/platform/tree/main/modules/schematics/collection.json) أيضًا على أسماء مستعارة (aliases) لأكثر الـ schematics استخدامًا في إنشاء الملفات.
