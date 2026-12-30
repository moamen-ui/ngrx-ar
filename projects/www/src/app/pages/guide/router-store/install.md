# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك تثبيت Router Store في مشروعك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/router-store@latest
```

### خيارات `ng add` الإضافية {#optional-ng-add-flags}

| الخيار      | الوصف                                                                                                                                                                                  | نوع القيمة | القيمة الافتراضية |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------- |
| `--path`    | مسار الـ module الذي تريد إضافة استيراد `StoreRouterConnectingModule` إليه.                                                                                                            | `string`   |
| `--project` | اسم المشروع المعرّف في ملف `angular.json`، لمساعدة الأمر على إيجاد الـ module الذي سيُضاف إليه `StoreRouterConnectingModule`.                                                            | `string`   |
| `--module`  | اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد `StoreRouterConnectingModule` إليه. ويمكن أن يتضمن أيضًا المسار النسبي إلى الملف، مثل `src/app/app.module.ts`.                | `string`   | `app`             |

سينفّذ هذا الأمر الخطوات التالية تلقائيًا:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/router-store`.
2. تشغيل `npm install` لتثبيت هذه الـ dependencies.
3. إضافة `provideRouterStore()` افتراضيًا إلى `ApplicationConfig` في الملف `app.config.ts`. وإذا مرّرت خيارات، فسيحاول الأمر إيجاد الإعدادات المقابلة التي تحددها الخيارات وتحديثها.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/router-store` يدويًا بأحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/router-store"></ngrx-docs-install>
