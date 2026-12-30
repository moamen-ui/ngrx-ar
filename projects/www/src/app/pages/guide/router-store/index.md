# @ngrx/router-store {#ngrx-router-store}

ربط (bindings) لتوصيل Angular Router بـ [Store](guide/store). وفي كل دورة تنقل للـ router يُعمل dispatch لعدة [actions](guide/router-store/actions) تتيح لك الاستماع إلى التغيّرات في حالة (state) الـ router. ويمكنك بعد ذلك اختيار بيانات من حالة الـ router لتوفير معلومات إضافية لتطبيقك.

## التثبيت {#installation}

تجد تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/router-store/install).

## الإعداد {#setup}

<ngrx-code-example header="app.config.ts">

```ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import {
  provideRouterStore,
  routerReducer,
} from '@ngrx/router-store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      // routes
    ]),
    provideStore({
      router: routerReducer,
    }),
    provideRouterStore(),
  ],
};
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

يتوفر مثال على إعداد `@ngrx/router-store` في التطبيقات القائمة على الـ modules عبر [الرابط التالي](https://v17.ngrx.io/guide/router-store#setup).

</ngrx-docs-alert>
