# Meta-reducers {#meta-reducers}

يجمع `@ngrx/store` خريطة الـ reducers لديك في reducer واحد.

يمكن للمطورين أن يتصوروا الـ meta-reducers كـ hooks في مسار action->reducer. وتتيح لهم الـ meta-reducers معالجة الـ actions مسبقًا قبل استدعاء الـ reducers _العادية_.

استخدم خيار الإعدادات `metaReducers` لتوفير مصفوفة (array) من الـ meta-reducers، وتُركَّب من اليمين إلى اليسار.

**ملاحظة:** الـ meta-reducers في NgRx تشبه الـ middleware المستخدمة في Redux.

### استخدام meta-reducer لتسجيل كل الـ actions {#using-a-meta-reducer-to-log-all-actions}

<ngrx-code-example header="app.module.ts">

```ts
import { StoreModule, ActionReducer, MetaReducer } from '@ngrx/store';
import { reducers } from './reducers';

// console.log all actions
export function debug(
  reducer: ActionReducer<any>
): ActionReducer<any> {
  return function (state, action) {
    console.log('state', state);
    console.log('action', action);

    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<any>[] = [debug];

@NgModule({
  imports: [StoreModule.forRoot(reducers, { metaReducers })],
})
export class AppModule {}
```

</ngrx-code-example>
