# Router selectors {#router-selectors}

توفّر الدالة `getRouterSelectors` في `@ngrx/router-store` دوال (functions) لاختيار المعلومات الشائعة من حالة (state) الـ router.

السلوك الافتراضي للدالة `getRouterSelectors` أنها تختار حالة الـ router من مفتاح الحالة `router`.
وإذا استُبدل إعداد حالة الـ router الافتراضي بمفتاح آخر، فإن `getRouterSelectors` تأخذ دالة selector لاختيار الجزء من الحالة الذي تُحفظ فيه حالة الـ router.
يوضح المثال أدناه كيفية توفير selector للمفتاح `router` في المستوى الأعلى من كائن (object) الحالة.

**ملاحظة:** تعمل الدالة `getRouterSelectors` مع الـ `routerReducer` الذي يوفّره `@ngrx/router-store`. وإذا كنت تستخدم serializer مخصصًا (انظر [تخصيص الـ serializer لحالة الـ router](guide/router-store/configuration#custom-router-state-serializer))، فعليك توفير الـ selectors الخاصة بك.

الاستخدام:

<ngrx-docs-alert type="help">

يمكنك رؤية المثال الكامل على StackBlitz: <ngrx-docs-stackblitz name="router-store-selectors"></ngrx-docs-stackblitz>

</ngrx-docs-alert>

## إنشاء selector لـ entity واحد يأتي الـ id الخاص به من معامل في الـ route {#creating-a-selector-for-a-single-entity-with-id-as-route-param}

<ngrx-code-example header="router.selectors.ts" path="router-store-selectors/src/app/router.selectors.ts" region="routerSelectors">

</ngrx-code-example>

<ngrx-code-example header="car.reducer.ts" path="router-store-selectors/src/app/car/car.reducer.ts" region="carReducer">

</ngrx-code-example>

<ngrx-code-example header="car.selectors.ts" path="router-store-selectors/src/app/car/car.selectors.ts" region="carSelectors">

</ngrx-code-example>

<ngrx-code-example header="car.component.ts" path="router-store-selectors/src/app/car/car.component.ts" region="carComponent">

</ngrx-code-example>

## استخراج كل المعاملات في الـ route الحالي {#extracting-all-params-in-the-current-route}

يستخرج الـ selector `selectRouteParam{s}` المعاملات (parameters) من جزء الـ route الذي هو **آخر ابن (leaf child)** فقط.

ويعني ذلك أنه عند استخدام routes متداخلة (nested) مع Angular router (باستخدام الخاصية `children`)، لا تُستخرج إلا معاملات الورقة (leaf) الأخيرة في شجرة الـ URL المطابقة.

إذا عُرّفت الـ routes هكذا:

```typescript
[
  {
    path: 'my/:urlPath',
    component: /* ... */,
    children: [
      {
        path: 'is/:matched',
        component: /* ... */,
      },
    ],
  },
]
```

فإن استخدام `selectRouteParam{s}` سيجلب المعامل `matched` لكنه لن يجلب المعامل `urlPath`، لأنه غير موجود في ورقة من شجرة الـ URL.

وإذا لزم استخراج كل المعاملات في شجرة الـ URL (أي `urlPath` و`matched` معًا)، فيمكن استخدام الـ selector المخصص التالي. وهو يجمع معاملات كل الأجزاء في الـ route المطابق:

<ngrx-code-example>

```ts
import { Params } from '@angular/router';
import { createSelector } from '@ngrx/store';

export const selectRouteNestedParams = createSelector(
  selectRouter,
  (router) => {
    let currentRoute = router?.state?.root;
    let params: Params = {};
    while (currentRoute?.firstChild) {
      currentRoute = currentRoute.firstChild;
      params = {
        ...params,
        ...currentRoute.params,
      };
    }
    return params;
  }
);

export const selectRouteNestedParam = (param: string) =>
  createSelector(
    selectRouteNestedParams,
    (params) => params && params[param]
  );
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

احذر من استخدام أسلوب التجميع هذا عندما يوجد معاملان بالاسم نفسه في الـ route (مثل `my/:route/:id/with/another/:id`). لا يمكن الوصول إلا إلى القيمة الموجودة في أقصى اليمين، لأن القيم الموجودة إلى يسارها تُستبدل بها أثناء اجتياز الشجرة.

</ngrx-docs-alert>
