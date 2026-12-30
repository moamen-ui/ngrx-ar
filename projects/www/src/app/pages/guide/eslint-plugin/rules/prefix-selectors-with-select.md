# prefix-selectors-with-select {#prefix-selectors-with-select}

يجب أن يبدأ اسم الـ selector بالكلمة "select"، مثل "selectEntity".

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

يُنصح بأن تبدأ أسماء دوال (functions) الـ selectors بالكلمة "select" متبوعة بوصف للقيمة المختارة.

## تفاصيل القاعدة {#rule-details}

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
// ⚠ Usage of a selector without any prefix
export const feature = createSelector(
  (state: AppState) => state.feature
);

// ⚠ Usage of a selector without any description
export const select = (id: string) =>
  createSelector((state: AppState) => state.feature);

// ⚠ Usage of a selector with a `get` prefix
export const getFeature: MemoizedSelector<any, any> = (
  state: AppState
) => state.feature;

// ⚠ Usage of a selector with improper casing
const selectfeature = createFeatureSelector<AppState, FeatureState>(
  featureKey
);

// ⚠ Usage of a `createSelectorFactory` without `select` prefix
const createSelector = createSelectorFactory((projectionFun) =>
  defaultMemoize(
    projectionFun,
    orderDoesNotMatterComparer,
    orderDoesNotMatterComparer
  )
);
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const selectFeature = createSelector(
  (state: AppState) => state.feature
);

export const selectFeature: MemoizedSelector<any, any> = (
  state: AppState
) => state.feature;

const selectFeature = createFeatureSelector<FeatureState>(featureKey);

export const selectThing = (id: string) =>
  createSelector(selectThings, (things) => things[id]);
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [دليل أسلوب Redux](https://redux.js.org/style-guide/style-guide#name-selector-functions-as-selectthing)
