# استخدام Store في AngularJS {#using-store-in-angularjs}

إذا كنت تعمل على تحويل تطبيق من AngularJS إلى Angular، يمكنك استخدام
`@ngrx/store` لتوفير الحالة (state) العامة لتطبيقك الهجين (hybrid).

## تخفيض الـ service الخاص بـ Store {#downgrading-store-service}

إذا أردت عمل **dispatch** لـ action أو **select** لجزء من حالة (state)
الـ store، فعليك تخفيض (downgrade) الـ service الخاص بـ Store لاستخدامه في أجزاء
AngularJS من تطبيقك.

<ngrx-code-example header="app.module.js">

```ts
import { Store } from '@ngrx/store';
import { downgradeInjectable } from '@angular/upgrade/static';
import { module as ngModule } from 'angular';
// app
import { MyActionClass } from 'path/to.my/file.action';
import { mySelectorFunction } from 'path/to.my/file.selector';

// Using the `downgradeInjectable` to create the `ngrxStoreService` factory in AngularJS
ngModule('appName').factory(
  'ngrxStoreService',
  downgradeInjectable(Store)
);

// AngularJS controller
export default ngModule('appName').controller('AngularJSController', [
  '$scope',
  '$controller',
  'ngrxStoreService',
  function ($scope, $controller, ngrxStoreService) {
    // ...
    ngrxStoreService.dispatch(new MyActionClass(myPayload));
    ngrxStoreService.select(mySelectorFunction).subscribe(/*...*/);
    // ...
  },
]);
```

</ngrx-code-example>
