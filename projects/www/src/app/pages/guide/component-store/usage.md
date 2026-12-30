<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة (state) المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# الاستخدام {#usage}

## أنواع الحالة {#types-of-state}

توجد في التطبيق أنواع متعددة من الحالة (state)، وتساعد مكتبات إدارة الحالة على إدارتها ومزامنتها وتحديثها. أما اختيار المناسب منها، أي ComponentStore أو الـ store العام، أو استخدام الاثنين معًا، فموضحٌ في قسم [مقارنة بين ComponentStore وStore](guide/component-store/comparison).

أنواع الحالة التي يتعامل معها المطوّرون عادةً في التطبيقات هي:

- **حالة الخادم أو الـ backend**. وهي المصدر النهائي الموثوق لكل البيانات.
- **الحالة المحفوظة (Persisted State)**. هي "لقطات" (snapshots) من بيانات الـ backend تنتقل _إلى_ التطبيق و_منه_. مثل بيانات الأفلام التي تصل على هيئة استجابة (response) JSON، أو تقييم المستخدم لفيلم معين الذي يُرسَل في طلب (request) تحديث.
- **حالة الـ URL**. وهي حالة الـ URL نفسه. بحسب الـ URL الذي ينتقل إليه المستخدم، يفتح التطبيق صفحات معينة، وقد يطلب لذلك _الحالة المحفوظة_.
- **حالة العميل (Client State)**. وهي الحالة داخل التطبيق التي لا تُحفظ في الـ backend. مثل المعلومة عن أي تبويب مفتوح في التطبيق.
- **حالة واجهة المستخدم المحلية (Local UI State)**. وهي الحالة داخل الـ component نفسه. مثل حالة التبديل `isEnabled` في Toggle Component.

<figure>
  <img src="images/guide/component-store/types-of-state.png" alt="أنواع الحالة في تطبيق SPA نموذجي" width="100%" height="100%" />
</figure>

هناك أنواع أخرى من الحالة، لكن هذه هي الأهم في سياق إدارة الحالة.

<ngrx-docs-alert type="inform">

مزامنة هذه الحالات من أعقد المهام التي يحتاج المطوّرون إلى حلها.

</ngrx-docs-alert>

وهذا مثال صغير يبيّن كيف قد تشمل مهمة بسيطة هذه الأنواع كلها:

1. يفتح المستخدم الصفحة على URL محدد، "https://www.TheBestMoviesOfAllTimeEver.com/favorites". وهذا يغيّر **_حالة الـ URL_**.
1. يحتوي الـ URL على مسار لتبويب معين، "favorites". ويصبح هذا الاختيار جزءًا من **_حالة العميل_**.
1. ينتج عن ذلك استدعاءات API إلى الـ backend لجلب بيانات الأفلام التي وضع لها المستخدم علامة "favorites". فنستقبل لقطة من **_الحالة المحفوظة_**.
1. يُفعَّل الـ Toggle Component الموجود بجانب النص _"is favorite"_. وتُشتق حالة "ON" من البيانات التي استقبلها التطبيق ومرّرها إلى الـ Toggle Component عبر `@Input() isEnabled: boolean`. والـ component نفسه لا يعرف شيئًا عن _الحالة المحفوظة_، ولا عن معنى أن يكون في حالة ON ضمن بقية التطبيق. كل ما يعرفه أن عليه أن يظهر بصريًا في حالة ON. وحالة `isEnabled` هي **_حالة واجهة المستخدم المحلية_**.
1. قد يقرر المستخدم أن هذا الفيلم لم يعد من مفضلاته، فينقر زر الـ Toggle لإيقافه. عندها تتغير _حالة واجهة المستخدم المحلية_ للـ component، ويُطلَق الحدث `@Output() changed` ويلتقطه container component يستدعي بدوره الـ backend لتحديث _الحالة المحفوظة_.

كان هذا مثالًا بسيطًا جدًا. وعادةً ما يواجه المطوّرون مشكلات كثيرة أشد ترابطًا. ماذا لو لم يكن المستخدم مسجّل الدخول؟ وهل ننتظر حتى تُحفظ حالة المفضلة الجديدة في الـ backend ثم نعرض الحالة المعطّلة، أم نفعل ذلك بتفاؤل (optimistically)؟ وهكذا.

<ngrx-docs-alert type="help">

يساعدنا فهم هذه الأنواع من الحالة على تحديد كيفية استخدام ComponentStore.

</ngrx-docs-alert>

## حالة الاستخدام 1: حالة واجهة المستخدم المحلية {#use-case-1-local-ui-state}

### المثال 1: ComponentStore كجزء من الـ component {#example-1-componentstore-as-part-of-the-component}

أبسط مثال على استخدام `ComponentStore` هو **حالة واجهة المستخدم المحلية (_Local UI State_) التفاعلية (reactive)**.

<div class="callout is-helpful">
<header>ملاحظة حول تفاعلية الـ component</header>

من طرق تحسين أداء التطبيق استخدام استراتيجية change detection المسمّاة `OnPush`. لكن خلافًا للاعتقاد الشائع، لسنا مضطرين دائمًا إلى أن نطلب من change detection في Angular استدعاء `markForCheck()` أو `detectChanges()` (أو بدائل Angular Ivy). وكما يوضح [هذا المقال عن change detection](https://indepth.dev/the-last-guide-for-angular-change-detection-youll-ever-need/)، إذا نشأ الحدث (event) من الـ component نفسه فسيُفحص الـ component بحثًا عن التغييرات.
وهذا يعني أن الـ components العرضية الشائعة (presentational، وتسمى أيضًا dumb) التي تتفاعل مع بقية التطبيق عبر Input(s)/Output(s) لا يلزم تعقيدها بحالة تفاعلية، رغم أننا فعلنا ذلك مع الـ Toggle Component المذكور أعلاه.

</div>

ومع ذلك، تكون الفائدة في معظم الحالات من جعل _حالة واجهة المستخدم المحلية_ **تفاعلية**:

- في التطبيقات الـ Zoneless، يمكن بسهولة استبدال الـ `async` pipe ببديل Zoneless مثل [الـ `ngrxPush` pipe](guide/component/push)
- في الـ components ذات منطق الأعمال غير البسيط، يمكن للتفاعلية أن تنظّم الحالة بصورة أفضل بالفصل الواضح بين الحالة الفعلية والقيم المشتقة، وبتحديد الـ side effects.

<ngrx-docs-alert type="help">

ليس ComponentStore الوحيد الذي يحمل حالة واجهة المستخدم المحلية التفاعلية، ففي بعض الأحيان تكفي `FormControl`s. فهي تحتوي الحالة ولها APIs تفاعلية.

</ngrx-docs-alert>

وهذا مثال `SlideToggleComponent` المبسّط الذي يستخدم `ComponentStore` لحالة واجهة المستخدم المحلية. في هذا المثال يوفّر الـ component نفسه الـ `ComponentStore` مباشرةً، وقد لا يكون هذا أفضل خيار لمعظم حالات استخدام `ComponentStore`. والأفضل بدلًا من ذلك استخدام service يرث من `ComponentStore` (`extends ComponentStore`).

<ngrx-docs-alert type="help">

يمكنك الاطلاع على المثال الكامل في StackBlitz: <ngrx-docs-stackblitz name="component-store-slide-toggle"></ngrx-docs-stackblitz>

</ngrx-docs-alert>

<ngrx-code-tabs>
  <ngrx-code-example header="slide-toggle.component.ts" path="component-store-slide-toggle/src/app/slide-toggle.component.ts">
  </ngrx-code-example>

  <ngrx-code-example header="slide-toggle.component.html" path="component-store-slide-toggle/src/app/slide-toggle.html">
  </ngrx-code-example>
</ngrx-code-tabs>

فيما يلي خطوات دمج `ComponentStore` في الـ component.

#### الخطوة 1. الإعداد {#step-1.-setting-up}

أولًا، يجب تحديد الحالة (state) التي يحتاجها الـ component. في `SlideToggleComponent` لا تُخزَّن إلا حالة كون الـ toggle في وضع ON أو OFF.

<ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="state">

</ngrx-code-example>

ثم نحتاج إلى توفير `ComponentStore` في providers الخاصة بالـ component، حتى تكون لكل نسخة جديدة من `SlideToggleComponent` نسخة `ComponentStore` خاصة بها. كما يجب حقنه في الـ constructor.

<ngrx-docs-alert type="inform">

في هذا المثال يُوفَّر `ComponentStore` مباشرةً في الـ component. ويصلح هذا للحالات البسيطة، أما في التطبيقات الحقيقية فيُنصح بإنشاء service منفصل، مثل `SlideToggleStore`، يرث من `ComponentStore` ويحتوي على كل منطق الأعمال. ثم يُوفَّر هذا الـ service الجديد في الـ component. انظر الأمثلة أدناه.

</ngrx-docs-alert>

<ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="providers">

</ngrx-code-example>

بعد ذلك يجب ضبط الحالة الافتراضية للـ component. ويمكن فعل ذلك بشكل lazy، لكن يجب أن يتم قبل تنفيذ أي `updater`، لأنها تعتمد على وجود الحالة، وسترمي خطأً إذا لم تكن الحالة مهيّأة وقت استدعائها.

تُهيَّأ الحالة باستدعاء `setState` وتمرير كائن (object) يطابق واجهة (interface) `SlideToggleState`.

<ngrx-docs-alert type="inform">

يمكن استدعاء `setState` بكائن أو بـ callback.

عند استدعائها بكائن، تُهيَّأ الحالة أو تُضبط من جديد على ذلك الكائن.

وعند استدعائها بـ callback، تُحدَّث الحالة.

</ngrx-docs-alert>

<ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="init">

</ngrx-code-example>

#### الخطوة 2. تحديث الحالة {#step-2.-updating-state}

في مثال slide-toggle تُحدَّث الحالة (state) إما عبر `@Input` وإما بتفاعل المستخدم، الذي ينتج عنه استدعاء `onChangeEvent($event)` في الـ template. وكلاهما يغيّر جزءًا واحدًا من الحالة هو `checked: boolean`، ولذلك لدينا الـ updater المسمّى `setChecked` الذي يُعاد استخدامه في موضعين. ويصف هذا الـ updater **كيف** تتغير الحالة: فهو يأخذ الحالة الحالية وقيمة ويُرجع الحالة الجديدة.

والـ `@Input` هنا دالة (function) setter تمرّر القيمة إلى الـ updater المسمّى `setChecked`.

وعندما ينقر المستخدم الـ toggle (فيُطلَق حدث (event) 'change')، لا نستدعي الـ updater نفسه مباشرةً، بل يُستدعى الـ effect المسمّى `onChangeEvent`. والسبب أننا نحتاج أيضًا إلى الـ side effect المتمثل في `event.source.stopPropagation` لمنع هذا الحدث من الصعود إلى الأعلى (bubbling)، إذ إن حدث الإخراج في slide-toggle اسمه 'change' أيضًا، وبعد ذلك فقط يُستدعى الـ updater المسمّى `setChecked` بقيمة عنصر الإدخال.

<ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="updater">

</ngrx-code-example>

#### الخطوة 3. قراءة الحالة {#step-3.-reading-the-state}

وأخيرًا، تُجمَّع الحالة (state) بواسطة الـ selectors في خاصيتين (properties):

- الخاصية `vm$` تجمع كل البيانات التي يحتاجها الـ template، وهي الـ _view model_ الخاص بـ `SlideToggleComponent`.
- `change` هي الـ `@Output` الخاص بـ `SlideToggleComponent`. وبدلًا من إنشاء `EventEmitter`، يُربط الـ output هنا مباشرةً بمصدر Observable.

<ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="selector">

</ngrx-code-example>

ليس في هذا المثال كثير من منطق الأعمال، لكنه مع ذلك تفاعلي بالكامل.

### المثال 2: service يرث من ComponentStore {#example-2-service-extending-componentstore}

يُعد `SlideToggleComponent` component بسيطًا نسبيًا، ووجود `ComponentStore` داخله لا يزال أمرًا يمكن التعامل معه. لكن حين يأخذ الـ component مزيدًا من الـ Inputs و/أو يحتوي الـ template على أحداث (events) أكثر، يكبر ويصعب قراءته وصيانته.

كما أن نقل منطق الأعمال الخاص بالـ component إلى service منفصل يقلل العبء الذهني عند قراءة شيفرة الـ component.

<ngrx-docs-alert type="inform">

الـ service الذي يرث من ComponentStore ويحتوي على منطق الأعمال الخاص بالـ component له مزايا كثيرة. **وهذا هو الاستخدام الموصى به لـ ComponentStore أيضًا**.

</ngrx-docs-alert>

صُمم `ComponentStore` مع وضع هذا الأسلوب في الحسبان. فالـ APIs الرئيسية في `ComponentStore` (`updater` و`select` و`effect`) غايتها تغليف **كيفية** تغيير الحالة (state) أو استخراجها أو تنفيذ تأثيراتها، ثم استدعاؤها بوسائط (arguments).

فيما يلي مثالان على إعادة تنفيذ [Paginator component](https://material.angular.io/components/paginator/overview) من Angular Material (مكتبة components لواجهة المستخدم). وهما بديلان قريبان جدًا من الأصل في وظائفهما.

وهذه هي الشيفرة المصدرية لملف [paginator.ts في Material](https://github.com/angular/components/blob/23d3c216c65b327e0acfb48b53302b8fda326e7f/src/material/paginator/paginator.ts#L112) للرجوع إليها.

نلاحظ أن مثال _"PaginatorComponent providing ComponentStore"_ يجعل الـ component أصغر بكثير وتفاعليًا، ويزيل `this._changeDetectorRef.markForCheck()`، وينظّمه في مجموعات "read" و"write" و"effect" واضحة، لكن قراءته قد تظل صعبة. أما مثال _"PaginatorComponent with PaginatorStore"_ فيضيف قابلية للقراءة ويحسّن أكثر إمكانية اختبار السلوكيات ومنطق الأعمال.

<ngrx-docs-alert type="help">

يمكنك الاطلاع على الأمثلة في StackBlitz:

- "PaginatorComponent providing ComponentStore" <ngrx-docs-stackblitz name="component-store-paginator" noDownload></ngrx-docs-stackblitz>
- "PaginatorComponent with PaginatorStore Service" <ngrx-docs-stackblitz name="component-store-paginator-service" noDownload></ngrx-docs-stackblitz>

</ngrx-docs-alert>

<ngrx-code-tabs>
  <ngrx-code-example
    header="PaginatorComponent with PaginatorStore Service"
    path="component-store-paginator-service/src/app/paginator.component.ts">
  </ngrx-code-example>
  <ngrx-code-example
    header="PaginatorComponent providing ComponentStore"
    path="component-store-paginator/src/app/paginator.component.ts">
  </ngrx-code-example>
  <ngrx-code-example
    header="paginator.store.ts"
    path="component-store-paginator-service/src/app/paginator.store.ts">
  </ngrx-code-example>
</ngrx-code-tabs>

#### تحديث الحالة {#updating-the-state}

بعد نقل `ComponentStore` إلى `PaginatorStore`، يستخدم المطوّر الآن الـ updaters والـ effects لتحديث الحالة (state). وتُمرَّر قيم `@Input` مباشرةً إلى الـ `updater`s كوسائط (arguments) لها.

<ngrx-code-example
  header="paginator.store.ts"
  path="component-store-paginator-service/src/app/paginator.component.ts"
  region="inputs">

</ngrx-code-example>

ليس من الضروري استدعاء كل `updater` من داخل `@Input`. فمثلًا يُستدعى `changePageSize` من الـ template.

وتُستخدم الـ effects لإجراء تحقق إضافي ولجلب معلومات إضافية من مصادر ذات بيانات مشتقة (أي الـ selectors).

<ngrx-code-example
  header="paginator.store.ts"
  path="component-store-paginator-service/src/app/paginator.component.ts"
  region="updating-state">

</ngrx-code-example>

#### قراءة الحالة {#reading-the-state}

يكشف `PaginatorStore` خاصيتين (properties): `vm$` لـ _view model_ مجمَّع يُستخدم في الـ template، و`page$` الذي يُصدر قيمة كلما تغيّرت البيانات المجمَّعة من `PageEvent`.

<ngrx-code-tabs>
  <ngrx-code-example
    header="paginator.component.ts"
    path="component-store-paginator-service/src/app/paginator.component.ts"
    region="selectors"
    >
  </ngrx-code-example>
  <ngrx-code-example
    header="paginator.store.ts"
    path="component-store-paginator-service/src/app/paginator.store.ts"
    region="selectors">
  </ngrx-code-example>
</ngrx-code-tabs>

<ngrx-docs-alert type="help">

يُصدر `page$` قيمة `PageEvent` عندما يتغير حجم الصفحة أو فهرسها، لكن في بعض الحالات يحدّث الـ updater الخاصيتين معًا في الوقت نفسه. ولتجنب القيم "الوسيطة" المُصدَرة، يستخدم الـ selector المسمّى `page$` الإعداد **`{debounce: true}`**. ويمكنك قراءة المزيد عن الـ debounce في [قسم الـ selectors](guide/component-store/read#debounce-selectors).

</ngrx-docs-alert>

### أنماط حالة واجهة المستخدم المحلية {#local-ui-state-patterns}

الـ components التي تستخدم `ComponentStore` لإدارة **حالة (state) واجهة المستخدم المحلية** كثيرًا ما تستدعي الـ `updater` مباشرةً.

ويمكن استخدام الـ effects أيضًا في الحالات التالية:

- عند الحاجة إلى side effects (مثل `event.stopPropagation()`)
- عند الحاجة إلى بيانات مشتقة (من الـ selectors) للتأثير في الحالة الجديدة
- عندما تنسّق عددًا من الـ updaters المحددة بوضوح

ويمكن أحيانًا إعادة هيكلة النقطة الأخيرة إلى `updater` آخر. فاستخدم تقديرك.

أما `@Output()` والبيانات المشتقة فهي **تتفاعل** مع تغييرات الحالة هذه، وتُنشأ باستخدام الـ `selector`s.

كما يُركَّب الـ _view model_ الخاص بالـ component من الـ `selector`s.
