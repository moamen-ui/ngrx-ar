# نظرة عامة {#overview}

يساعد [ESLint](https://eslint.org/) على فرض أفضل الممارسات وتجنّب المزالق الشائعة في التطبيقات.

ولا يختلف الـ plugin الخاص بـ NgRx عن ذلك، فهو يعزّز المفاهيم الأساسية لإنشاء مشاريع قابلة للصيانة.
ويتكوّن من [القواعد](#rules) المجمّعة في [الإعدادات](#configurations) الجاهزة لكل package من NgRx، لتوفير نقطة بداية سريعة.

افتراضيًا، تضبط كل القواعد مستوى الخطورة على `error`.
وتتضمن بعض القواعد أيضًا توصية أو إصلاحًا تلقائيًا باستخدام `ng lint --fix`.

## الإعداد والاستخدام {#configuration-and-usage}

### ESLint Flat Config {#eslint-flat-config}

يدعم الـ plugin الخاص بـ NgRx الإصدار 9 من ESLint وما بعده عبر ملفات flat config، مثل `eslint.config.js`.
ويمكن إضافة [الإعدادات](#configurations) الجاهزة إلى المصفوفة (array) `extends`، ويمكن تجاوز القواعد عبر الخاصية (property) `rules`.

<ngrx-code-example>

```ts
const tseslint = require('typescript-eslint');
const ngrx = require('@ngrx/eslint-plugin');

module.exports = tseslint.config({
  files: ['**/*.ts'],
  extends: [
    // Use all rules at once.
    ...ngrx.configs.all,
    // Or only import the rules for a specific package.
    ...ngrx.configs.store,
    ...ngrx.configs.effects,
    ...ngrx.configs.componentStore,
    ...ngrx.configs.operators,
    ...ngrx.configs.signals,
    // Include rules that require type information.
    ...ngrx.configs.allTypeChecked,
    ...ngrx.configs.effectsTypeChecked,
    ...ngrx.configs.signalsTypeChecked,
  ],
  rules: {
    // Configure specific rules.
    '@ngrx/with-state-no-arrays-at-root-level': 'warn',
  },
});
```

</ngrx-code-example>

القواعد التي تتطلب معلومات الأنواع تحتاج إلى ضبط `parserOptions`. للمزيد، انظر [توثيق TypeScript ESLint](https://typescript-eslint.io/getting-started/typed-linting/).

```ts
const tseslint = require('typescript-eslint');
const ngrx = require('@ngrx/eslint-plugin');

module.exports = tseslint.config({
  files: ['**/*.ts'],
  extends: [
    // Rules that require type information.
    ...ngrx.configs.allTypeChecked,
    ...ngrx.configs.effectsTypeChecked,
    ...ngrx.configs.signalsTypeChecked,
  ],
  languageOptions: {
    parserOptions: {
      projectService: true,
    },
  },
});
```

## القواعد {#rules}

<!-- DO NOT EDIT, this table is automatically generated-->
<!-- RULES-CONFIG:START -->

### component-store {#component-store}

| الاسم                                                                                                                    | الوصف                                                                                   | الفئة      | قابلة للإصلاح التلقائي | تقدّم اقتراحات | قابلة للضبط | تتطلب معلومات الأنواع |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------- | ------- | --------------- | ------------ | ------------------------- |
| [@ngrx/avoid-combining-component-store-selectors](/guide/eslint-plugin/rules/avoid-combining-component-store-selectors) | يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.                                       | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/avoid-mapping-component-store-selectors](/guide/eslint-plugin/rules/avoid-mapping-component-store-selectors)     | تجنّب منطق التحويل (mapping) خارج مستوى الـ selector.                                   | مشكلة      | لا      | لا              | لا           | لا                        |
| [@ngrx/require-super-ondestroy](/guide/eslint-plugin/rules/require-super-ondestroy)                                     | عند تجاوز `ngOnDestroy()` في ComponentStore، استدعِ `super.ngOnDestroy()`.            | مشكلة      | لا      | لا              | لا           | لا                        |
| [@ngrx/updater-explicit-return-type](/guide/eslint-plugin/rules/updater-explicit-return-type)                           | يجب أن يكون للـ `Updater` نوع إرجاع صريح.                                                | مشكلة      | لا      | لا              | لا           | لا                        |

### effects {#effects}

| الاسم                                                                                                                    | الوصف                                                                                           | الفئة      | قابلة للإصلاح التلقائي | تقدّم اقتراحات | قابلة للضبط | تتطلب معلومات الأنواع |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------- | ------- | --------------- | ------------ | ------------------------- |
| [@ngrx/avoid-cyclic-effects](/guide/eslint-plugin/rules/avoid-cyclic-effects)                                           | تجنّب الـ `Effect` الذي يُعيد إصدار الـ actions التي صفّاها.                                         | مشكلة      | لا      | لا              | لا           | نعم                       |
| [@ngrx/no-dispatch-in-effects](/guide/eslint-plugin/rules/no-dispatch-in-effects)                                       | يجب ألا يستدعي الـ `Effect` الدالة `store.dispatch`.                                            | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/no-effects-in-providers](/guide/eslint-plugin/rules/no-effects-in-providers)                                     | يجب ألا يُدرج الـ `Effect` ضمن الـ providers إذا كان مضافًا إلى `EffectsModule`.                           | مشكلة      | نعم     | لا              | لا           | لا                        |
| [@ngrx/no-multiple-actions-in-effects](/guide/eslint-plugin/rules/no-multiple-actions-in-effects)                       | يجب ألا يُرجع الـ `Effect` عدة actions.                                                         | مشكلة      | لا      | لا              | لا           | نعم                       |
| [@ngrx/prefer-action-creator-in-of-type](/guide/eslint-plugin/rules/prefer-action-creator-in-of-type)                   | استخدام `action creator` داخل `ofType` أفضل من استخدام `string`.                                      | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/prefer-effect-callback-in-block-statement](/guide/eslint-plugin/rules/prefer-effect-callback-in-block-statement) | الـ block statement أسهل في تشخيص المشكلات.                                                      | اقتراح     | نعم     | لا              | لا           | لا                        |
| [@ngrx/use-effects-lifecycle-interface](/guide/eslint-plugin/rules/use-effects-lifecycle-interface)                     | تضمن أن تطبّق الأصناف واجهات دورة الحياة المقابلة لدوال دورة الحياة المصرّح عنها.               | اقتراح     | نعم     | لا              | لا           | لا                        |

### operators {#operators}

| الاسم                                                                                   | الوصف                                                                                                                            | الفئة    | قابلة للإصلاح التلقائي | تقدّم اقتراحات | قابلة للضبط | تتطلب معلومات الأنواع |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------- | ------- | --------------- | ------------ | ------------------------- |
| [@ngrx/prefer-concat-latest-from](/guide/eslint-plugin/rules/prefer-concat-latest-from) | استخدم `concatLatestFrom` بدلًا من `withLatestFrom` لمنع تنفيذ الـ selector حتى عمل dispatch للـ `Action` الصحيح. | مشكلة    | نعم     | لا              | نعم          | لا                        |

### signals {#signals}

| الاسم                                                                                                                         | الوصف                                                                             | الفئة      | قابلة للإصلاح التلقائي | تقدّم اقتراحات | قابلة للضبط | تتطلب معلومات الأنواع |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------- | ------- | --------------- | ------------ | ------------------------- |
| [@ngrx/enforce-type-call](/guide/eslint-plugin/rules/enforce-type-call)                                                       | يجب استدعاء الدالة `type`.                                                        | مشكلة      | نعم     | لا              | لا           | لا                        |
| [@ngrx/prefer-protected-state](/guide/eslint-plugin/rules/prefer-protected-state)                                             | يُفضَّل أن تكون حالة (state) SignalStore محمية (protected).                                      | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/signal-state-no-arrays-at-root-level](/guide/eslint-plugin/rules/signal-state-no-arrays-at-root-level)                 | يجب أن تقبل الدالة signalState سجلًا (record) أو قاموسًا (dictionary) كوسيط (argument) إدخال.         | مشكلة      | لا      | لا              | لا           | نعم                       |
| [@ngrx/signal-store-feature-should-use-generic-type](/guide/eslint-plugin/rules/signal-store-feature-should-use-generic-type) | يجب أن يعرّف الـ feature المخصص في SignalStore الذي يقبل مدخلًا نوعًا generic.     | مشكلة      | نعم     | لا              | لا           | لا                        |
| [@ngrx/with-state-no-arrays-at-root-level](/guide/eslint-plugin/rules/with-state-no-arrays-at-root-level)                     | يجب أن تقبل الدالة withState سجلًا أو قاموسًا كوسيط إدخال.           | مشكلة      | لا      | لا              | لا           | نعم                       |

### store {#store}

| الاسم                                                                                                                                   | الوصف                                                                            | الفئة      | قابلة للإصلاح التلقائي | تقدّم اقتراحات | قابلة للضبط | تتطلب معلومات الأنواع |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------- | ------- | --------------- | ------------ | ------------------------- |
| [@ngrx/avoid-combining-selectors](/guide/eslint-plugin/rules/avoid-combining-selectors)                                                 | يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.                                | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/avoid-dispatching-multiple-actions-sequentially](/guide/eslint-plugin/rules/avoid-dispatching-multiple-actions-sequentially)     | يُنصح بعمل dispatch لـ `Action` واحد فقط في كل مرة.                              | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/avoid-duplicate-actions-in-reducer](/guide/eslint-plugin/rules/avoid-duplicate-actions-in-reducer)                               | يجب أن يعالج الـ `Reducer` الـ `Action` مرة واحدة.                               | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/avoid-mapping-selectors](/guide/eslint-plugin/rules/avoid-mapping-selectors)                                                     | تجنّب منطق التحويل (mapping) خارج مستوى الـ selector.                            | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/good-action-hygiene](/guide/eslint-plugin/rules/good-action-hygiene)                                                             | تضمن اتباع ممارسات جيدة لنظافة الـ actions (action hygiene).                                                  | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/no-multiple-global-stores](/guide/eslint-plugin/rules/no-multiple-global-stores)                                                 | يجب حقن store عام واحد فقط.                                                      | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/no-reducer-in-key-names](/guide/eslint-plugin/rules/no-reducer-in-key-names)                                                     | تجنّب كلمة "reducer" في أسماء المفاتيح.                                          | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/no-store-subscription](/guide/eslint-plugin/rules/no-store-subscription)                                                         | يُفضَّل استخدام الـ pipe `async` على عمل subscribe في الـ `store`.                | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/no-typed-global-store](/guide/eslint-plugin/rules/no-typed-global-store)                                                         | لا ينبغي تحديد نوع الـ store العام.                                             | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/on-function-explicit-return-type](/guide/eslint-plugin/rules/on-function-explicit-return-type)                                   | يجب أن يكون للدالة `On` نوع إرجاع صريح.                                          | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/prefer-action-creator-in-dispatch](/guide/eslint-plugin/rules/prefer-action-creator-in-dispatch)                                 | استخدام `action creator` داخل `dispatch` أفضل من استخدام `object` أو `Action` القديم.  | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/prefer-action-creator](/guide/eslint-plugin/rules/prefer-action-creator)                                                         | استخدام `action creator` أفضل من استخدام `Action class`.                            | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/prefer-inline-action-props](/guide/eslint-plugin/rules/prefer-inline-action-props)                                               | يُفضَّل استخدام الأنواع المضمّنة (inline) بدلًا من الواجهات (interfaces) أو الأنواع (types) أو الأصناف (classes). | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/prefer-one-generic-in-create-for-feature-selector](/guide/eslint-plugin/rules/prefer-one-generic-in-create-for-feature-selector) | يُفضَّل استخدام generic واحد لتعريف الـ feature state.                            | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/prefer-selector-in-select](/guide/eslint-plugin/rules/prefer-selector-in-select)                                                 | استخدام selector داخل `select` أفضل من استخدام `string` أو `props drilling`.           | اقتراح     | لا      | لا              | لا           | لا                        |
| [@ngrx/prefix-selectors-with-select](/guide/eslint-plugin/rules/prefix-selectors-with-select)                                           | يجب أن يبدأ اسم الـ selector بالكلمة "select"، مثل "selectEntity".               | اقتراح     | لا      | نعم             | لا           | لا                        |
| [@ngrx/select-style](/guide/eslint-plugin/rules/select-style)                                                                           | يمكن استخدام الـ selector إما مع `select` بوصفها pipeable operator، أو باستدعائها مباشرة على الـ store.        | اقتراح     | نعم     | لا              | نعم          | لا                        |
| [@ngrx/use-consistent-global-store-name](/guide/eslint-plugin/rules/use-consistent-global-store-name)                                   | استخدم اسمًا متسقًا للـ store العام.                                             | اقتراح     | لا      | نعم             | نعم          | لا                        |

<!-- RULES-CONFIG:END -->

## الإعدادات {#configurations}

<!-- DO NOT EDIT, this table is automatically generated-->
<!-- CONFIGURATIONS-CONFIG:START -->

| الاسم                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------- |
| [all-type-checked](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/all-type-checked.ts)         |
| [all](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/all.ts)                                   |
| [component-store](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/component-store.ts)           |
| [effects-type-checked](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/effects-type-checked.ts) |
| [effects](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/effects.ts)                           |
| [operators](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/operators.ts)                       |
| [signals-type-checked](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/signals-type-checked.ts) |
| [signals](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/signals.ts)                           |
| [store](https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/store.ts)                               |

<!-- CONFIGURATIONS-CONFIG:END -->
