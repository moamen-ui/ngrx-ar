<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة المحلية في Angular.
ومع أن الـ ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# التثبيت {#installation}

## التثبيت بالأمر `ng add` {#installing-with-ng-add}

يمكنك تثبيت الـ ComponentStore في مشروعك بالأمر `ng add` التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:

```sh
ng add @ngrx/component-store@latest
```

يؤتمت هذا الأمر الخطوات التالية:

1. تحديث `package.json` > `dependencies` بإضافة `@ngrx/component-store`.
2. تشغيل الـ package manager لتثبيت الـ dependency المضاف.

## التثبيت اليدوي {#manual-installation}

يمكنك أيضًا تثبيت `@ngrx/component-store` يدويًا بأحد الأوامر التالية:

<ngrx-docs-install package-name="@ngrx/component-store"></ngrx-docs-install>
