<ngrx-docs-alert type="error">

الـ package `@ngrx/component` في <a href="https://github.com/ngrx/platform/issues/4872" target="_blank">وضع الصيانة</a>.
تقتصر التغييرات عليه على إصلاح الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ Let Directive {#let-directive}

يوفّر الـ directive `*ngrxLet` طريقة مريحة لربط الـ observables بسياق العرض
(نطاق عنصر الـ DOM)، ويتولى كذلك عدة عمليات معالجة داخلية خلف الكواليس.

## الاستخدام {#usage}

الـ directive `*ngrxLet` من نوع standalone.
لاستخدامه، أضف `LetDirective` إلى `imports` في الـ component الـ standalone أو الـ NgModule:

<ngrx-code-example>

```ts
import { Component } from '@angular/core';
import { LetDirective } from '@ngrx/component';

@Component({
  // ... other metadata
  imports: [
    // ... other imports
    LetDirective,
  ],
})
export class MyStandaloneComponent {}
```

</ngrx-code-example>

## المقارنة مع `*ngIf` و`async` {#comparison-with-*ngif-and-async}

تبدو الطريقة الحالية لربط observable بالعرض هكذا:

```html
<ng-container *ngIf="number$ | async as n">
  <app-number [number]="n"></app-number>

  <app-number-special [number]="n"></app-number-special>
</ng-container>
```

المشكلة أن `*ngIf` يتدخل في عملية العرض.
فعندما تكون القيمة `0` (قيمة falsy)، سيُخفى الـ component.

يتولى الـ directive `*ngrxLet` عدة أمور، ويجعل العمل مع الـ streams في الـ template
أكثر راحة وأمانًا:

```html
<ng-container *ngrxLet="number$ as n">
  <app-number [number]="n"></app-number>
</ng-container>

<ng-container *ngrxLet="number$; let n">
  <app-number [number]="n"></app-number>
</ng-container>
```

## تتبّع أحداث الـ observable المختلفة {#tracking-different-observable-events}

يوفّر الـ directive أيضًا معلومات من سياق الـ observable كاملًا.
فيمكننا تتبّع أحداث (events) next وerror وcomplete:

```html
<ng-container *ngrxLet="number$ as n; error as e; complete as c">
  <app-number [number]="n" *ngIf="!e && !c"> </app-number>

  <p *ngIf="e">There is an error: {{ e }}</p>
  <p *ngIf="c">Observable is completed.</p>
</ng-container>
```

## دمج عدة observables {#combining-multiple-observables}

يمكن استخدام الـ directive `*ngrxLet` أيضًا مع قاموس من الـ observables.
وتتيح هذه الميزة إنشاء كائن (object) view model داخل الـ template:

```html
<ng-container *ngrxLet="{ users: users$, query: query$ } as vm">
  <app-search-bar [query]="vm.query"></app-search-bar>
  <app-user-list [users]="vm.users"></app-user-list>
</ng-container>
```

## استخدام الـ suspense template {#using-suspense-template}

يمكنك تمرير suspense template ليُعرض
عندما يكون الـ observable في حالة (state) suspense:

```html
<ng-container *ngrxLet="number$ as n; suspenseTpl: loading">
  <app-number [number]="n"></app-number>
</ng-container>

<ng-template #loading>
  <p>Loading...</p>
</ng-template>
```

<ngrx-docs-alert type="help">

يبقى الـ observable في حالة suspense إلى أن يُصدر أول حدث (event)، وهو next أو error أو complete.

</ngrx-docs-alert>

وإذا مُرِّر observable جديد إلى الـ directive `*ngrxLet` وقت التشغيل (runtime)،
فسيُعرض الـ suspense template مرة أخرى إلى أن يُصدر الـ observable الجديد أول حدث.

## استخدام الأسماء البديلة للقيم غير الـ observable {#using-aliases-for-non-observable-values}

يقبل الـ directive `*ngrxLet` أيضًا قيمًا ثابتة (غير observable) كوسيط (argument) إدخال.
وتتيح هذه الميزة كتابة templates مقروءة باستخدام أسماء بديلة (aliases) للخصائص (properties) المتداخلة (nested) بعمق:

```html
<ng-container *ngrxLet="userForm.controls.email as email">
  <input type="text" [formControl]="email" />

  <ng-container
    *ngIf="email.errors && (email.touched || email.dirty)"
  >
    <p *ngIf="email.errors.required">This field is required.</p>
    <p *ngIf="email.errors.email">This field must be an email.</p>
  </ng-container>
</ng-container>
```

## الميزات المتضمنة {#included-features}

- يعمل الربط حتى مع القيم الـ falsy.
  (انظر قسم ["المقارنة مع `*ngIf` و`async`"](#comparison-with-*ngif-and-async))
- يغنيك عن تكرار استخدام الـ pipe `async` أو `ngrxPush`.
- يتيح عرض محتوى مختلف بحسب الحالة (state) الحالية للـ observable.
- يتيح دمج عدة observables في الـ template.
- يوفّر طريقة موحدة ومنظمة للتعامل مع `null` و`undefined`.
- يتيح كتابة templates مقروءة باستخدام أسماء بديلة للخصائص (properties) المتداخلة (nested).
- يُشغّل change detection عبر `RenderScheduler`، الذي يختلف سلوكه بين الوضع مع zone والوضع بلا zone.
- يتجاهل القيم المتطابقة المتتالية لتحسين الأداء.
