# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك تثبيت Effects في مشروعك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/effects@latest
```

### خيارات `ng add` الإضافية {#optional-ng-add-flags}

| الخيار        | الوصف                                                                                                                                                                               | نوع القيمة | القيمة الافتراضية |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------- |
| `--path`      | مسار الـ module الذي تريد إضافة استيراد `EffectsModule` إليه.                                                                                                                       | `string`   |
| `--flat`      | يحدد ما إذا كان سيُنشأ مجلد لحفظ ملف الـ effects.                                                                                                                                   | `boolean`  | `true`        |
| `--skipTests` | عند ضبطه على `true` لا تُنشأ ملفات الاختبار.                                                                                                                                        | `boolean`  | `false`       |
| `--project`   | اسم المشروع المعرّف في ملف `angular.json`، لمساعدة الأمر على إيجاد الـ module الذي سيُضاف إليه `EffectsModule`.                                                                                | `string`   |
| `--module`    | اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد `EffectsModule` إليه. ويمكن أن يتضمن أيضًا المسار النسبي إلى الملف، مثل `src/app/app.module.ts`                           | `string`   | `app`         |
| `--minimal`   | عند ضبطه على `true` يوفّر الإعداد الأدنى فقط لـ root effects، إذ يسجّل `EffectsModule.forRoot()` في الـ `module` المحدد بمصفوفة فارغة.                                                | `boolean`  | `true`        |
| `--group`     | يجمّع ملف الـ effects داخل مجلد `effects`.                                                                                                                                          | `boolean`  | `false`       |

يؤتمت هذا الأمر الخطوات التالية:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/effects`.
2. تشغيل `npm install` لتثبيت هذه الـ dependencies.
3. تحديث المصفوفة `imports` في `src/app/app.module.ts` بإضافة `EffectsModule.forRoot([AppEffects])`. وإذا مرّرت خيارات فسيحاول الأمر تحديد الـ module الذي تشير إليه الخيارات وتحديثه.
4. إذا كان المشروع يستخدم `standalone bootstrap`، فيضيف `provideEffects()` إلى إعدادات التطبيق.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/effects` يدويًا بأحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/effects"></ngrx-docs-install>
