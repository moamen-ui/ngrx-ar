# @ngrx/store-devtools {#ngrx-store-devtools}

يوفّر Store Devtools أدوات للمطوّرين والـ instrumentation الخاصة بـ [Store](guide/store).

## التثبيت {#installation}

تجد تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/store-devtools/install).

## الإعداد {#setup}

الـ instrumentation مع إضافة Chrome / Firefox

1.  نزّل [إضافة Redux Devtools](https://github.com/reduxjs/redux-devtools/)

2.  مرّر `provideStoreDevtools` إلى إعدادات التطبيق (application config):

<ngrx-code-example header="main.ts">

```ts
import { isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { AppComponent } from './app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(),
    provideStoreDevtools({
      maxAge: 25, // Retains last 25 states
      logOnly: !isDevMode(), // Restrict extension to log-only mode
      autoPause: true, // Pauses recording actions and state changes when the extension window is not open
      trace: false, //  If set to true, will include stack trace for every dispatched action, so you can see it in trace tab jumping directly to that part of code
      traceLimit: 75, // maximum stack trace frames to be stored (in case trace option was provided as true)
      connectInZone: true, // If set to true, the connection is established within the Angular zone
    }),
  ],
});
```

</ngrx-code-example>

> لمزيد من خيارات الإضافة وشرحها، راجع [توثيق Redux Devtools](https://github.com/reduxjs/redux-devtools#documentation)
