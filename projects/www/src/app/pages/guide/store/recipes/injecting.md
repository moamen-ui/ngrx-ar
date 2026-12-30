# استخدام الـ Dependency Injection {#using-dependency-injection}

## حقن الـ Reducers {#injecting-reducers}

لحقن الـ root reducers في تطبيقك، استخدم `InjectionToken` و`Provider` لتسجيل الـ reducers عبر الـ dependency injection.

<ngrx-code-example header="app.module.ts">

```ts
import { NgModule, inject, InjectionToken } from '@angular/core';
import { StoreModule, ActionReducerMap } from '@ngrx/store';

import { SomeService } from './some.service';
import * as fromRoot from './reducers';

export const REDUCER_TOKEN = new InjectionToken<
  ActionReducerMap<fromRoot.State>
>('Registered Reducers', {
  factory: () => {
    const serv = inject(SomeService);
    // return reducers synchronously
    return serv.getReducers();
  },
});

@NgModule({
  imports: [StoreModule.forRoot(REDUCER_TOKEN)],
})
export class AppModule {}
```

</ngrx-code-example>

وتُحقن الـ reducers أيضًا عند تركيب الحالة (state) عبر الـ feature modules.

<ngrx-code-example header="feature.module.ts">

```ts
import { NgModule, InjectionToken } from '@angular/core';
import { StoreModule, ActionReducerMap } from '@ngrx/store';

import * as fromFeature from './reducers';

export const FEATURE_REDUCER_TOKEN = new InjectionToken<
  ActionReducerMap<fromFeature.State>
>('Feature Reducers');

export function getReducers(): ActionReducerMap<fromFeature.State> {
  // map of reducers
  return {};
}

@NgModule({
  imports: [
    StoreModule.forFeature(
      fromFeature.featureKey,
      FEATURE_REDUCER_TOKEN
    ),
  ],
  providers: [
    {
      provide: FEATURE_REDUCER_TOKEN,
      useFactory: getReducers,
    },
  ],
})
export class FeatureModule {}
```

</ngrx-code-example>

## حقن الـ Meta-Reducers {#injecting-meta-reducers}

لحقن الـ meta reducers من نوع 'middleware'، استخدم الـ injection token المسمّى `META_REDUCERS` المُصدَّر في
الـ Store API و`Provider` لتسجيل الـ meta reducers عبر الـ dependency
injection.

<ngrx-code-example header="app.module.ts">

```ts
import {
  ActionReducer,
  MetaReducer,
  META_REDUCERS,
} from '@ngrx/store';
import { SomeService } from './some.service';
import * as fromRoot from './reducers';

export function metaReducerFactory(): MetaReducer<fromRoot.State> {
  return (reducer: ActionReducer<any>) => (state, action) => {
    console.log('state', state);
    console.log('action', action);
    return reducer(state, action);
  };
}

@NgModule({
  providers: [
    {
      provide: META_REDUCERS,
      deps: [SomeService],
      useFactory: metaReducerFactory,
      multi: true,
    },
  ],
})
export class AppModule {}
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

يجب الانتباه جيدًا إلى استخدام الخاصية (property) `multi`
في الـ provider هنا للـ `META_REDUCERS`. فبما أن هذا الـ injection token قد تستخدمه
مكتبات كثيرة في الوقت نفسه، فإن تحديد `multi: true` أمر حاسم لضمان تطبيق كل
الـ meta reducers الخاصة بالمكتبات على أي مشروع يستهلك عدة مكتبات من NgRx
لها meta reducers مسجّلة.

</ngrx-docs-alert>

## حقن إعدادات الـ Feature {#injecting-feature-config}

لحقن إعدادات الـ feature store في الـ module لديك، استخدم `InjectionToken` و`Provider` لتسجيل كائن (object) إعدادات الـ feature عبر الـ dependency injection.

<ngrx-code-example header="feature.module.ts">

```ts
import { NgModule, InjectionToken } from '@angular/core';
import { StoreModule, StoreConfig } from '@ngrx/store';
import { SomeService } from './some.service';

import * as fromFeature from './reducers';

export const FEATURE_CONFIG_TOKEN = new InjectionToken<
  StoreConfig<fromFeature.State>
>('Feature Config');

export function getConfig(
  someService: SomeService
): StoreConfig<fromFeature.State> {
  // return the config synchronously.
  return {
    initialState: someService.getInitialState(),

    metaReducers: [
      fromFeature.loggerFactory(someService.loggerConfig()),
    ],
  };
}

@NgModule({
  imports: [
    StoreModule.forFeature(
      fromFeature.featureKey,
      fromFeature.reducers,
      FEATURE_CONFIG_TOKEN
    ),
  ],
  providers: [
    {
      provide: FEATURE_CONFIG_TOKEN,
      deps: [SomeService],
      useFactory: getConfig,
    },
  ],
})
export class FeatureModule {}
```

</ngrx-code-example>
