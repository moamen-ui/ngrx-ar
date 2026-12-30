# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك تثبيت Store في مشروعك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/store@latest
```

### خيارات `ng add` الإضافية {#optional-ng-add-flags}

| الخيار             | الوصف                                                                                                                                                                                | نوع القيمة | القيمة الافتراضية |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- | ----------------- |
| `--path`           | مسار الـ module الذي تريد إضافة استيراد `StoreModule` إليه.                                                                                                                         | `string`   |
| `--project`        | اسم المشروع المعرَّف في `angular.json`، لمساعدة الأمر على تحديد موقع الـ module الذي سيُضاف إليه `StoreModule`.                                                                      | `string`   |
| `--module`         | اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد `StoreModule` إليه. ويمكن أن يتضمن المسار النسبي للملف. مثال: `src/app/app.module.ts`.                                     | `string`   | `app`             |
| `--minimal`        | خيار لتوفير الإعداد الأدنى فقط لإدارة حالة الـ root. يسجّل `StoreModule.forRoot()` فقط في الـ `module` المحدد مع كائن فارغ، ومع الـ runtime checks الافتراضية.                        | `boolean`  | `true`            |
| `--statePath`      | مسار الملف الذي تُنشأ فيه الحالة.                                                                                                                                                    | `string`   | `reducers`        |
| `--stateInterface` | الـ type literal للواجهة المعرَّفة للحالة.                                                                                                                                           | `string`   | `State`           |

سيؤتمت هذا الأمر الخطوات التالية:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/store`.
2. تشغيل `npm install` لتثبيت هذه الـ dependencies.
3. تحديث المصفوفة `imports` في `src/app/app.module.ts` بإضافة `StoreModule.forRoot({})`
4. إذا كان المشروع يستخدم `standalone bootstrap` فيضيف `provideStore()` إلى إعدادات التطبيق.

```sh
ng add @ngrx/store@latest --no-minimal
```

سيؤتمت هذا الأمر الخطوات التالية:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/store`.
2. تشغيل `npm install` لتثبيت هذه الـ dependencies.
3. إنشاء مجلد `src/app/reducers`، إلا إذا أُعطي خيار سطر الأوامر (flag) `statePath`، فيُنشأ المجلد بحسب قيمته.
4. إنشاء ملف `src/app/reducers/index.ts` يحتوي على واجهة `State` فارغة، وخريطة `reducers` فارغة، ومصفوفة `metaReducers` فارغة. وقد يُنشأ في مجلد آخر إذا أُعطي الخيار `statePath`.
5. تحديث المصفوفة `imports` في `src/app/app.module.ts` بإضافة `StoreModule.forRoot(reducers, { metaReducers })`. وإذا أعطيت خيارات فسيحاول الأمر تحديد موقع الـ module الذي تشير إليه الخيارات وتحديثه.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/store` يدويًا بأحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/store"></ngrx-docs-install>
