# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك تثبيت Store Devtools في مشروعك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/store-devtools@latest
```

### خيارات `ng add` الإضافية {#optional-ng-add-flags}

| الخيار      | الوصف                                                                                                                                                                                                      | نوع القيمة | القيمة الافتراضية |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------- |
| `--path`    | مسار الـ module الذي تريد إضافة استيراد `StoreDevtoolsModule` إليه.                                                                                                                                        | `string`   |
| `--project` | اسم المشروع المعرّف في ملف `angular.json`، لمساعدة الأمر على إيجاد الـ module الذي سيُضاف إليه `StoreDevtoolsModule`.                                                                                        | `string`   |
| `--module`  | اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد `StoreDevtoolsModule` إليه. ويمكن أن يتضمن أيضًا المسار النسبي إلى الملف، مثل `src/app/app.module.ts`.                                           | `string`   | `app`             |
| `--maxAge`  | أقصى عدد من الـ actions يُسمح بحفظه في شجرة السجل. تُحذف أقدم الـ actions عند الوصول إلى maxAge. وهذا الخيار مهم جدًا للأداء. القيمة 0 تعني بلا حد. يجب أن تكون أكبر من 1 أو تساوي 0.                      | `number`   | `25`              |

سينفّذ هذا الأمر الخطوات التالية تلقائيًا:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/store-devtools`.
2. تشغيل `npm install` لتثبيت هذه الـ dependencies.
3. إضافة الـ devtools إلى providers الخاصة بإعدادات التطبيق (application config) باستخدام `provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })`. وتُضبط الخاصية (property) `maxAge` على قيمة الخيار `maxAge` إن وُجد.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/store-devtools` يدويًا بأحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/store-devtools"></ngrx-docs-install>
