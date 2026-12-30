# الـ effect {#effect}

---

## نظرة عامة {#overview}

تنشئ ملف effects خاصًا بـ `@ngrx/effects`.

## الأمر {#command}

```sh
ng generate effect EffectName [options]
```

##### أو {#or}

```sh
ng generate ef EffectName [options]
```

## الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ effects.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

ضع ملف الـ effects داخل مجلد مبني على `name` الخاص بالـ effect.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

اجمع ملف الـ effects داخل مجلد `effects`.

- `--group`
  - الاختصار: `-g`
  - النوع: `boolean`
  - الافتراضي: `false`

حدّد مسار ملف يحتوي على `Angular Module` وسيُضاف الـ effect إلى المصفوفة (array) `imports` فيه. وإذا لم يُضمَّن الخيار `--root`، فسيُسجَّل الـ effect باستخدام `EffectsModule.forFeature`.

- `--module`
  - الاختصار: `-m`
  - النوع: `string`

عند استخدامه مع الخيار `--module`، يسجّل الـ effect داخل `Angular Module` باستخدام `EffectsModule.forRoot`.

- `--root`
  - النوع: `boolean`
  - الافتراضي: `false`

يوفّر الحد الأدنى فقط من الإعداد للـ root effects. ولا يسجّل سوى `EffectsModule.forRoot()` في الـ module المحدد مع مصفوفة فارغة.

- `--minimal`
  - النوع: `boolean`
  - الافتراضي: `false`

يحدد ما إذا كان الـ effect مربوطًا بـ actions نجاح استجابات الـ API وفشلها.

- `--api`
  - الاختصار: `-a`
  - النوع: `boolean`
  - الافتراضي: `false`

أنشئ ملف spec إلى جانب ملف الـ effects.

- `--skip-tests`
  - النوع: `boolean`
  - الافتراضي: `false`

## أمثلة {#examples}

أنشئ ملف `UserEffects` وسجّله داخل الـ Angular module الرئيسي ضمن الـ root effects.

```sh
ng generate effect User --root -m app.module.ts
```

أنشئ ملف `UserEffects` داخل مجلد `user` وسجّله في الملف `user.module.ts` الموجود في المجلد نفسه.

```sh
ng generate module User --flat false
ng generate effect user/User -m user.module.ts
```

أنشئ ملف `UserEffects` داخل مجلد `effects` متداخل

```sh
ng generate effect User --group
```
