# Action Groups {#action-groups}

<div class="video-container">
  <div class="video-responsive-wrapper">
    <iframe
      src="https://www.youtube.com/embed/rk83ZMqEDV4"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      frameborder="0"
    ></iframe>
  </div>
</div>

تنشئ الدالة (function) `createActionGroup` مجموعة من الـ action creators لها المصدر نفسه.
وتستقبل مصدر الـ action group وقاموسًا للأحداث (events) كوسائط (arguments) للإدخال، حيث الحدث زوج مفتاح وقيمة: اسم الحدث والـ props الخاصة به.

<ngrx-code-example header="products-page.actions.ts">

```ts
import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const ProductsPageActions = createActionGroup({
  source: 'Products Page',
  events: {
    // defining an event without payload using the `emptyProps` function
    Opened: emptyProps(),

    // defining an event with payload using the `props` function
    'Pagination Changed': props<{ page: number; offset: number }>(),

    // defining an event with payload using the props factory
    'Query Changed': (query: string) => ({ query }),
  },
});
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

تُستخدم الدالة `emptyProps` لتعريف action creator بلا payload داخل الـ action group.

</ngrx-docs-alert>

لو أنشأنا action creator جديدًا بالدالة `createAction` عن طريق نسخ السابق، ونسينا بالخطأ تغيير الـ type الخاص به، فسينجح التصريف (compilation).
أما مع الدالة `createActionGroup` فلن يحدث ذلك، لأننا سنحصل على خطأ في التصريف إذا تكرر الـ type نفسه في actions المجموعة الواحدة.

تُرجع الدالة `createActionGroup` قاموسًا من الـ action creators، يُكوَّن اسم كل منها بتحويل اسم الحدث إلى صيغة camel case، ويُكوَّن الـ type الخاص بالـ action بالنمط "[Source] Event Name".
كما لم تعد هناك حاجة إلى barrel files أو الاستيراد بأسماء محددة، لأن الـ action group يمكن استيراده مباشرة في ملف آخر.

<ngrx-code-example header="products.component.ts">

```ts
import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';

import { ProductsPageActions } from './products-page.actions';

@Component({
  /* ... */
})
export class ProductsComponent implements OnInit {
  private readonly store = inject(Store);

  ngOnInit(): void {
    // action type: [Products Page] Opened
    this.store.dispatch(ProductsPageActions.opened());
  }

  onPaginationChange(page: number, offset: number): void {
    // action type: [Products Page] Pagination Changed
    this.store.dispatch(
      ProductsPageActions.paginationChanged({ page, offset })
    );
  }

  onQueryChange(query: string): void {
    // action type: [Products Page] Query Changed
    this.store.dispatch(ProductsPageActions.queryChanged(query));
  }
}
```

</ngrx-code-example>

## طريقة بديلة لتعريف أسماء الأحداث {#alternative-way-of-defining-event-names}

في المثال السابق، عُرّفت أسماء الأحداث (events) بصيغة title case.
وفي هذه الحالة قد يصعب البحث عن الـ action creators غير المستخدمة، لأن أسماءها تُولَّد تلقائيًا بتحويل أسماء الأحداث إلى camel case.

تتيح الدالة `createActionGroup` تعريف أسماء الأحداث بصيغة camel case أيضًا، فتحمل الـ action creators الأسماء نفسها التي تحملها الأحداث.
وهذا يسهّل البحث عن مواضع استخدامها في الشيفرة.

<ngrx-code-example header="products-api.actions.ts">

```ts
import { createActionGroup, props } from '@ngrx/store';

import { Product } from './product.model';

export const ProductsApiActions = createActionGroup({
  source: 'Products API',
  events: {
    productsLoadedSuccess: props<{ products: Product[] }>(),
    productsLoadedFailure: props<{ errorMsg: string }>(),
  },
});

// generated action creators:
const {
  productsLoadedSuccess, // type: "[Products API] productsLoadedSuccess"
  productsLoadedFailure, // type: "[Products API] productsLoadedFailure"
} = ProductsApiActions;
```

</ngrx-code-example>

## القيود {#limitations}

يستخدم الـ action group أسماء الأحداث (events) لإنشاء خصائص (properties) داخل المجموعة تمثّل الـ action creators.
وأسماء الـ action creators مولَّدة، وهي صيغة camel case من أسماء الأحداث.
فمثلًا، إذا كان اسم الحدث `Query Changed` فسيكون اسم الـ action creator هو `queryChanged`.
ولذلك لا يمكن تعريف action creators تختلف أسماؤها عن أسماء أحداثها باستخدام الدالة `createActionGroup`.
