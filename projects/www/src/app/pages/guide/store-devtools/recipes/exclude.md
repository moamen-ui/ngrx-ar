# استبعاد Store Devtools من بيئة الإنتاج {#excluding-store-devtools-in-production}

لمنع تضمين Store Devtools في الـ bundle الخاص بك، يمكنك استبعاده من عملية البناء.

## الخطوة 1: ضع Store Devtools في `environment.ts` {#step-1-put-store-devtools-in-environment.ts}

لاستبعاد الـ DevTools، ضع `@ngrx/store-devtools` في ملف `environment.ts`، الذي يُستبدل به الملف `environment.prod.ts`.

<ngrx-docs-alert type="help">

إذا لم تكن ملفات البيئة (environment) موجودة في مشروعك، فيمكنك إنشاؤها بالأمر `ng generate environments`.

</ngrx-docs-alert>

لنفترض المثال التالي:

<ngrx-code-example header="environments/environment.ts">

```ts
import { provideStoreDevtools } from '@ngrx/store-devtools';

export const environment = {
  production: false,
  providers: [provideStoreDevtools({ maxAge: 25 })],
};
```

</ngrx-code-example>

## الخطوة 2: استورد ملف البيئة {#step-2-import-environment-file}

عدّل الملف `app.config.ts`، الذي توجد فيه إعدادات التطبيق، لتحديد `environment.providers`:

<ngrx-code-example header="app.config.ts">

```ts
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [provideStore(), environment.providers],
};
```

</ngrx-code-example>
