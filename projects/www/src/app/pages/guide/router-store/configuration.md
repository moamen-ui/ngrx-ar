# خيارات الإعدادات {#configuration-options}

<ngrx-code-example header="RouterStore Config">

```ts
interface StoreRouterConfig {
  stateKey?: string | Selector<any, RouterReducerState<T>>;
  serializer?: new (...args: any[]) => RouterStateSerializer;
  navigationActionTiming?: NavigationActionTiming;
  routerState?: RouterState;
}
```

</ngrx-code-example>

- `stateKey`: اسم مفتاح (key) الـ reducer، وقيمته الافتراضية `router`. ويمكن أيضًا تمرير دالة (function) selector.
- `serializer`: طريقة عمل serialization للقطة (snapshot) الـ router. القيمة الافتراضية `MinimalRouterStateSerializer`. انظر [تخصيص الـ serializer لحالة الـ router](#custom-router-state-serializer) لمزيد من المعلومات.
- `navigationActionTiming`: وقت عمل dispatch للـ `ROUTER_NAVIGATION`. القيمة الافتراضية `NavigationActionTiming.PreActivation`. انظر [توقيت الـ action الخاص بالتنقل](#navigation-action-timing) لمزيد من المعلومات.
- `routerState`: اضبط هذه الخاصية (property) لتحديد الـ serializer الذي يُستخدم عند عدم تمرير واحد، ولتحديد الـ metadata الموجودة في الـ action الذي يُعمل له dispatch.

## تخصيص الـ serializer لحالة الـ router {#custom-router-state-serializer}

في كل دورة تنقل، يُعمل dispatch لـ `RouterNavigationAction` ومعه لقطة (snapshot) من الحالة (state) في الـ payload الخاص به، وهي `RouterStateSnapshot`. و`RouterStateSnapshot` بنية كبيرة ومعقدة، تحتوي على معلومات كثيرة عن الحالة الحالية وعمّا يعرضه الـ router. وقد يسبب ذلك مشكلات في الأداء عند استخدامها مع Store Devtools. وفي معظم الحالات قد تحتاج إلى جزء واحد فقط من المعلومات الموجودة في `RouterStateSnapshot`. ولتقليص `RouterStateSnapshot` الذي يُمرَّر أثناء التنقل، توفّر serializer مخصصًا للقطة بحيث يُرجع فقط ما تحتاجه ليُضاف إلى الـ payload وإلى الـ store.

يجب أن ينفّذ الـ serializer المخصص الصنف المجرد (abstract class) `RouterStateSerializer`، وأن يُرجع لقطة لها واجهة (interface) تمتد من `BaseRouterStoreState`.

بعد ذلك توفّر الـ serializer عبر الإعدادات.

**في ملف ts الخاص بالـ serializer المخصص**

<ngrx-code-example header="custom-route-serializer.ts">

```ts
import { Params, RouterStateSnapshot } from '@angular/router';
import { RouterStateSerializer } from '@ngrx/router-store';

export interface RouterStateUrl {
  url: string;
  params: Params;
  queryParams: Params;
}

export class CustomSerializer
  implements RouterStateSerializer<RouterStateUrl>
{
  serialize(routerState: RouterStateSnapshot): RouterStateUrl {
    let route = routerState.root;

    while (route.firstChild) {
      route = route.firstChild;
    }

    const {
      url,
      root: { queryParams },
    } = routerState;
    const { params } = route;

    // Only return an object including the URL, params and query params
    // instead of the entire snapshot
    return { url, params, queryParams };
  }
}
```

</ngrx-code-example>

**في الـ root reducer**

<ngrx-code-example header="index.ts">

```ts
export interface State {
  router: RouterReducerState<any>;
}

export const reducers: ActionReducerMap<State> = {
  router: routerReducer,
};
```

</ngrx-code-example>

**في إعدادات التطبيق**

<ngrx-code-example header="app.config.ts">

```ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import {
  provideRouterStore,
  routerReducer,
} from '@ngrx/router-store';

import { AppComponent } from './app.component';
import { CustomSerializer } from './custom-serializer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      // routes
    ]),
    provideStore({
      router: routerReducer,
    }),
    provideRouterStore({
      serializer: CustomSerializer,
    }),
  ],
};
```

</ngrx-code-example>

## توقيت الـ action الخاص بالتنقل {#navigation-action-timing}

يُعمل dispatch للـ `ROUTER_NAVIGATION` افتراضيًا قبل تشغيل أي guards أو resolvers. وقد لا يكون ذلك مناسبًا دائمًا، مثلًا إذا كنت تعتمد على عمل dispatch للـ action بعد نجاح تشغيل الـ guards والـ resolvers، وعندما سيُفعَّل الـ route الجديد. ويمكنك تغيير توقيت الـ dispatch بتمرير الإعداد المناسب:

<ngrx-code-example header="app.config.ts">

```ts
provideRouterStore({
  navigationActionTiming: NavigationActionTiming.PostActivation,
});
```

</ngrx-code-example>

## لقطة حالة الـ router {#router-state-snapshot}

تحدد هذه الخاصية (property) الـ serializer الذي يُستخدم مع الـ router. وإذا وُفّر serializer مخصص فسيُستخدم هو. كما تحدد `routerState` الـ metadata في الـ action الصادر عن `@ngrx/router-store` عند عمل dispatch له.

### RouterState.Minimal {#routerstate.minimal}

يستخدم `RouterState.Minimal` الـ serializer المسمّى `MinimalRouterStateSerializer` لعمل serialization لـ `RouterState` و`RouterEvent` الخاصين بـ Angular Router.

الفرق بين `FullRouterStateSerializer` و`MinimalRouterStateSerializer` أن هذا الـ serializer serializable بالكامل. ولجعل الحالة (state) والـ actions serializable، تُتجاهل الخصائص `paramMap` و`queryParamMap` و`component`.

<ngrx-code-example header="app.config.ts">

```ts
provideRouterStore({
  routerState: RouterState.Minimal,
});
```

</ngrx-code-example>

### RouterState.Full {#routerstate.full}

عندما تُضبط هذه الخاصية (property) على `RouterState.Full`، يستخدم `@ngrx/router-store` الـ serializer المسمّى `FullRouterStateSerializer` لعمل serialization لحدث (event) الـ router في Angular.

تحتوي الـ metadata في الـ action على حدث الـ router في Angular، مثل `NavigationStart` و`RoutesRecognized`.

<ngrx-code-example header="app.config.ts">

```ts
provideRouterStore({
  routerState: RouterState.Full,
});
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

لا يمكن استخدام `FullRouterStateSerializer` عند تفعيل [فحوصات serializability في runtime checks](guide/store/configuration/runtime-checks).
وعند تفعيل هذه الفحوصات **يجب** استخدام `MinimalRouterStateSerializer`.

</ngrx-docs-alert>
