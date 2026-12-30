# الـ feature {#feature}

---

## نظرة عامة {#overview}

تنشئ مجموعة feature تضم ملفات `actions` و`effects` و`reducer` و`selectors`. استخدمها لبناء منطقة feature جديدة توفّر جزءًا جديدًا من الحالة (state).

## الأمر {#command}

```sh
ng generate feature FeatureName [options]
```

##### أو {#or}

```sh
ng generate f FeatureName [options]
```

## الخيارات {#options}

حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ feature.

- `--project`
  - الاختصار: `-p`
  - النوع: `string`

ضع ملفات الـ feature داخل مجلد مبني على `name` الخاص بالـ feature.

- `--flat`
  - النوع: `boolean`
  - الافتراضي: `true`

اجمع ملفات الـ feature داخل مجلداتها الخاصة بها.

- `--group`
  - الاختصار: `-g`
  - النوع: `boolean`
  - الافتراضي: `false`

حدّد مسار ملف يحتوي على `Angular Module` وسيُضاف الـ reducer الخاص بالـ feature إلى المصفوفة (array) `imports` فيه باستخدام `StoreModule.forFeature`.

- `--module`
  - الاختصار: `-m`
  - النوع: `string`

حدّد مسار ملف `reducers` يحتوي على واجهة (interface) للحالة (state) وخريطة كائنات (object map) من الـ reducers الخاصة بالـ actions. ستُستورد واجهة الـ feature المنشأة وتُضاف إلى أول واجهة معرَّفة في الملف، وسيُستورد الـ reducer الخاص بالـ feature ويُضاف إلى أول كائن معرَّف بنوع `ActionReducerMap`.

- `--reducers`
  - الاختصار: `-r`
  - النوع: `string`

يحدد ما إذا كانت ستُنشأ `actions` و`reducer` و`effects` الخاصة بنجاح استجابات الـ API وفشلها ضمن هذا الـ feature.

- `--api`
  - الاختصار: `-a`
  - النوع: `boolean`
  - الافتراضي: `false`

أنشئ ملفات spec مرتبطة بملفات الـ feature.

- `--skip-tests`
  - النوع: `boolean`
  - الافتراضي: `false`

## أمثلة {#examples}

أنشئ مجموعة feature باسم `User` وسجّلها داخل `Angular Module`.

```sh
ng generate feature User -m app.module.ts
```

أنشئ مجموعة feature باسم `User` وأضفها إلى مجموعة reducers معرَّفة.

```sh
ng generate feature User --group --reducers reducers/index.ts
```

أنشئ مجموعة feature باسم `User` داخل مجلد `user` وسجّلها في الملف `user.module.ts` الموجود في المجلد `user` نفسه.

```sh
ng generate module User --flat false
ng generate feature user/User -m user.module.ts --group
```

أنشئ مجموعة feature باسم `User` بملفات `actions` و`effects` و`reducer` و`selectors` موضوعة داخل مجلداتها الخاصة بها.

```sh
ng generate feature User --group
```
