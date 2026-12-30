# avoid-combining-selectors {#avoid-combining-selectors}

يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

الـ selector دالة نقية (pure function) تُستخدم لاشتقاق الحالة (state).
ولأن الـ selector دالة نقية ومتزامنة (synchronous)، فاختباره أسهل.

ولهذا يُنصح ببناء الـ view model بتركيب عدة selectors في selector واحد، بدلًا من استهلاك عدة observable streams للـ selectors لإنشاء الـ view model داخل الـ component.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

### إثراء الحالة بحالة أخرى في الـ component {#enrich-state-with-other-state-in-component}

<ngrx-code-example>

```ts
export class Component {
  vm$ = combineLatest(
    this.store.select(selectCustomers),
    this.store.select(selectOrders)
  ).pipe(
    map(([customers, orders]) => {
      return customers.map((c) => {
        return {
          customerId: c.id,
          name: c.name,
          orders: orders.filter((o) => o.customerId === c.id),
        };
      });
    })
  );
}
```

</ngrx-code-example>

### تصفية الحالة في الـ component {#filter-state-in-component}

```ts
export class Component {
  customer$ = this.store
    .select(selectCustomers)
    .pipe(withLatestFrom(this.store.select(selectActiveCustomerId)))
    .pipe(
      map(([customers, customerId]) => {
        return customers[customerId];
      })
    );
}
```

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

### إثراء الحالة بحالة أخرى في الـ selector {#enrich-state-with-other-state-in-selector}

```ts
export selectCustomersAndOrders = createSelector(
  selectCustomers,
  selectOrders,
  (customers, orders) => {
    return {
      customerId: c.id,
      name: c.name,
      orders: orders.filter((o) => o.customerId === c.id),
    }
  }
)

export class Component {
  vm$ = this.store.select(selectCustomersAndOrders);
}
```

### تصفية الحالة في الـ selector {#filter-state-in-selector}

<ngrx-code-example>

```ts
export selectActiveCustomer = createSelector(
  selectCustomers,
  selectActiveCustomerId,
  ([customers, customerId]) => {
    return customers[customerId];
  }
)

export class Component {
  customer$ = this.store.select(selectActiveCustomer);
}
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [تعظيم عروض الـ component وتبسيطها باستخدام NgRx Selectors - بقلم Brandon Roberts](https://brandonroberts.dev/blog/posts/2020-12-14-maximizing-simplifying-component-views-ngrx-selectors/#building-view-models)
