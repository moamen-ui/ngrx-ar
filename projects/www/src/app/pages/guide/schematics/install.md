# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك جعل `@ngrx/schematics` الـ collection الافتراضي لتطبيقك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/schematics@latest
```

ينفّذ هذا الأمر الخطوات التالية تلقائيًا:

1. يضيف `@ngrx/schematics` إلى `angular.json` > `cli > schematicCollections`. وإذا لم يكن `schematicCollections` موجودًا، فسيُنشأ.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/schematics` يدويًا باستخدام أحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/schematics" npm-flags="--save-dev" yarn-flags="--dev"></ngrx-docs-install>
