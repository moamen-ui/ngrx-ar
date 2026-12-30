<ngrx-docs-alert type="error">

الـ package `@ngrx/component` في <a href="https://github.com/ngrx/platform/issues/4872" target="_blank">وضع الصيانة</a>.
والتغييرات على هذا الـ package مقتصرة على إصلاح الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ Push Pipe {#push-pipe}

يُعدّ الـ pipe `ngrxPush` بديلًا مباشرًا للـ pipe `async`.
وهو يتعامل مع الـ change detection بذكاء، فيمكننا من العمل في وضع zone-full وفي وضع zone-less دون أي تغيير في الشيفرة.

## الاستخدام {#usage}

الـ pipe `ngrxPush` هو pipe من نوع standalone.
لاستخدامه، أضف `PushPipe` إلى `imports` في الـ component من نوع standalone أو في الـ NgModule:

<ngrx-code-example>

```ts
import { Component } from '@angular/core';
import { PushPipe } from '@ngrx/component';

@Component({
  // ... other metadata
  imports: [
    // ... other imports
    PushPipe,
  ],
})
export class MyStandaloneComponent {}
```

</ngrx-code-example>

## المقارنة مع الـ pipe `async` {#comparison-with-async-pipe}

الطريقة الحالية لربط الـ observable بالواجهة (view) هي:

```html
<p>{{ number$ | async }}</p>

<ng-container *ngIf="number$ | async as n">{{ n }}</ng-container>

<app-number [number]="number$ | async"></app-number>
```

يُعلّم الـ pipe `async` الـ component وجميع الـ components الأعلى منه بأنها dirty، لكنه لا يُطلق آلية الـ change detection.
ويحتاج إلى أن يفرغ الـ microtask queue الخاص بـ `zone.js` إلى أن يُستدعى `ApplicationRef.tick` ليعرض جميع الـ components المعلَّمة بأنها dirty.
ولاستخدام الـ pipe `async` في وضع zone-less، علينا إطلاق الـ change detection يدويًا في كل مرة يُصدر فيها الـ observable قيمة جديدة.

لحسن الحظ، يحل الـ pipe `ngrxPush` هذه المشكلة بجدولة دورة change detection جديدة في وضع zone-less كلما أصدر الـ observable قيمة جديدة. ويمكن استخدامه على النحو التالي:

```html
<p>{{ number$ | ngrxPush }}</p>

<ng-container *ngIf="number$ | ngrxPush as n">{{ n }}</ng-container>

<app-number [number]="number$ | ngrxPush"></app-number>
```

## دمج عدة observables {#combining-multiple-observables}

يمكن أيضًا استخدام الـ pipe `ngrxPush` مع قاموس من الـ observables بالطريقة التالية:

```html
<code>
  {{ { users: users$, query: query$ } | ngrxPush | json }}
</code>
```

## الميزات المضمّنة {#included-features}

- يأخذ observables أو promises، ويستخرج قيمها، ويمرّرها إلى الـ template.
- يتيح دمج عدة observables داخل الـ template.
- يتعامل مع القيمتين `null` و`undefined` بطريقة موحّدة ومنظّمة.
- يُطلق الـ change detection باستخدام `RenderScheduler`، الذي يتصرف بطريقة مختلفة في وضع zone-full ووضع zone-less.
- يتجاهل القيم المتطابقة المتتالية لتحسين الأداء.
