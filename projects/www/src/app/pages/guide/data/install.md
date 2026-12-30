<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك تثبيت مكتبة Data في مشروعك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/data@latest
```

### خيارات `ng add` الإضافية {#optional-ng-add-flags}

| الخيار              | الوصف                                                                                                                                                                                   | نوع القيمة | القيمة الافتراضية |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------- |
| `--project`         | اسم المشروع المعرَّف في `angular.json`، ويساعد في تحديد الـ module الذي ستُضاف إليه `EntityDataModule`.                                                                                   | `string`   |
| `--module`          | اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد `EntityDataModule` إليه. يمكن أن يتضمن أيضًا المسار النسبي للملف، مثل `src/app/app.module.ts`.                                  | `string`   | `app`         |
| `--effects`         | إذا كانت القيمة `false` فسيُستخدم الـ module المسمّى `EntityDataModuleWithoutEffects` بدلًا من `EntityDataModule` الافتراضي.                                                              | `boolean`  | `true`        |
| `--migrateNgRxData` | إذا كانت القيمة `true` فسيُستبدل الـ module المسمّى `ngrx-data` بالـ module المسمّى `@ngrx/data`.                                                                                          | `boolean`  | `false`       |
| `--entityConfig`    | إذا كانت القيمة `false` فلن يُنشأ ملف `entity-metadata` ولن يُصرَّح عنه.                                                                                                                  | `boolean`  | `true`        |

يؤتمت هذا الأمر الخطوات التالية:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/data`.
2. تنفيذ `npm install` لتثبيت هذه الـ dependencies.
3. تحديث المصفوفة (array) `imports` في `src/app/app.module.ts` بإضافة `EntityDataModule` أو `EntityDataModuleWithoutEffects`، بحسب قيمة الخيار `effects`.

وعند استخدام الخيار `migrateNgRxData` تُنفَّذ الخطوتان التاليتان أيضًا:

1. حذف `ngrx-data` من `package.json` > `dependencies`.
2. إعادة تسمية أنواع (types) `ngrx-data` إلى الأنواع المطابقة لها في `@ngrx/data`.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/data` يدويًا بأحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/data"></ngrx-docs-install>
