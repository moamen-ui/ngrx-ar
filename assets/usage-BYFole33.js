const e=`---
undefined
---

<ngrx-docs-alert type="help">

<p><strong><a href="guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.</strong></p><p>يوصي فريق NgRx باستخدام مكتبة <code>@ngrx/signals</code> لإدارة الحالة (state) المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام <code>@ngrx/signals</code> في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.</p></ngrx-docs-alert>

<h1 id="usage" data-id="usage">الاستخدام</h1>
<h2 id="types-of-state" data-id="types-of-state">أنواع الحالة</h2>
<p>توجد في التطبيق أنواع متعددة من الحالة (state)، وتساعد مكتبات إدارة الحالة على إدارتها ومزامنتها وتحديثها. أما اختيار المناسب منها، أي ComponentStore أو الـ store العام، أو استخدام الاثنين معًا، فموضحٌ في قسم <a href="guide/component-store/comparison">مقارنة بين ComponentStore وStore</a>.</p><p>أنواع الحالة التي يتعامل معها المطوّرون عادةً في التطبيقات هي:</p><ul>
<li><strong>حالة الخادم أو الـ backend</strong>. وهي المصدر النهائي الموثوق لكل البيانات.</li>
<li><strong>الحالة المحفوظة (Persisted State)</strong>. هي "لقطات" (snapshots) من بيانات الـ backend تنتقل <em>إلى</em> التطبيق و_منه_. مثل بيانات الأفلام التي تصل على هيئة استجابة (response) JSON، أو تقييم المستخدم لفيلم معين الذي يُرسَل في طلب (request) تحديث.</li>
<li><strong>حالة الـ URL</strong>. وهي حالة الـ URL نفسه. بحسب الـ URL الذي ينتقل إليه المستخدم، يفتح التطبيق صفحات معينة، وقد يطلب لذلك <em>الحالة المحفوظة</em>.</li>
<li><strong>حالة العميل (Client State)</strong>. وهي الحالة داخل التطبيق التي لا تُحفظ في الـ backend. مثل المعلومة عن أي تبويب مفتوح في التطبيق.</li>
<li><strong>حالة واجهة المستخدم المحلية (Local UI State)</strong>. وهي الحالة داخل الـ component نفسه. مثل حالة التبديل <code>isEnabled</code> في Toggle Component.</li>
</ul>
<figure>
  <img src="images/guide/component-store/types-of-state.png" alt="أنواع الحالة في تطبيق SPA نموذجي" width="100%" height="100%" />
</figure>

<p>هناك أنواع أخرى من الحالة، لكن هذه هي الأهم في سياق إدارة الحالة.</p><ngrx-docs-alert type="inform">

<p>مزامنة هذه الحالات من أعقد المهام التي يحتاج المطوّرون إلى حلها.</p></ngrx-docs-alert>

<p>وهذا مثال صغير يبيّن كيف قد تشمل مهمة بسيطة هذه الأنواع كلها:</p><ol>
<li>يفتح المستخدم الصفحة على URL محدد، &quot;<a href="https://www.TheBestMoviesOfAllTimeEver.com/favorites" dir="ltr">https://www.TheBestMoviesOfAllTimeEver.com/favorites</a>&quot;. وهذا يغيّر <strong><em>حالة الـ URL</em></strong>.</li>
<li>يحتوي الـ URL على مسار لتبويب معين، "favorites". ويصبح هذا الاختيار جزءًا من <strong><em>حالة العميل</em></strong>.</li>
<li>ينتج عن ذلك استدعاءات API إلى الـ backend لجلب بيانات الأفلام التي وضع لها المستخدم علامة "favorites". فنستقبل لقطة من <strong><em>الحالة المحفوظة</em></strong>.</li>
<li>يُفعَّل الـ Toggle Component الموجود بجانب النص <em>&quot;is favorite&quot;</em>. وتُشتق حالة "ON" من البيانات التي استقبلها التطبيق ومرّرها إلى الـ Toggle Component عبر <code>@Input() isEnabled: boolean</code>. والـ component نفسه لا يعرف شيئًا عن <em>الحالة المحفوظة</em>، ولا عن معنى أن يكون في حالة ON ضمن بقية التطبيق. كل ما يعرفه أن عليه أن يظهر بصريًا في حالة ON. وحالة <code>isEnabled</code> هي <strong><em>حالة واجهة المستخدم المحلية</em></strong>.</li>
<li>قد يقرر المستخدم أن هذا الفيلم لم يعد من مفضلاته، فينقر زر الـ Toggle لإيقافه. عندها تتغير <em>حالة واجهة المستخدم المحلية</em> للـ component، ويُطلَق الحدث <code>@Output() changed</code> ويلتقطه container component يستدعي بدوره الـ backend لتحديث <em>الحالة المحفوظة</em>.</li>
</ol>
<p>كان هذا مثالًا بسيطًا جدًا. وعادةً ما يواجه المطوّرون مشكلات كثيرة أشد ترابطًا. ماذا لو لم يكن المستخدم مسجّل الدخول؟ وهل ننتظر حتى تُحفظ حالة المفضلة الجديدة في الـ backend ثم نعرض الحالة المعطّلة، أم نفعل ذلك بتفاؤل (optimistically)؟ وهكذا.</p><ngrx-docs-alert type="help">

<p>يساعدنا فهم هذه الأنواع من الحالة على تحديد كيفية استخدام ComponentStore.</p></ngrx-docs-alert>

<h2 id="use-case-1-local-ui-state" data-id="use-case-1-local-ui-state">حالة الاستخدام 1: حالة واجهة المستخدم المحلية</h2>
<h3 id="example-1-componentstore-as-part-of-the-component" data-id="example-1-componentstore-as-part-of-the-component">المثال 1: ComponentStore كجزء من الـ component</h3>
<p>أبسط مثال على استخدام <code>ComponentStore</code> هو <strong>حالة واجهة المستخدم المحلية (<em>Local UI State</em>) التفاعلية (reactive)</strong>.</p><div class="callout is-helpful">
<header>ملاحظة حول تفاعلية الـ component</header>

<p>من طرق تحسين أداء التطبيق استخدام استراتيجية change detection المسمّاة <code>OnPush</code>. لكن خلافًا للاعتقاد الشائع، لسنا مضطرين دائمًا إلى أن نطلب من change detection في Angular استدعاء <code>markForCheck()</code> أو <code>detectChanges()</code> (أو بدائل Angular Ivy). وكما يوضح <a href="https://indepth.dev/the-last-guide-for-angular-change-detection-youll-ever-need/">هذا المقال عن change detection</a>، إذا نشأ الحدث (event) من الـ component نفسه فسيُفحص الـ component بحثًا عن التغييرات.
وهذا يعني أن الـ components العرضية الشائعة (presentational، وتسمى أيضًا dumb) التي تتفاعل مع بقية التطبيق عبر Input(s)/Output(s) لا يلزم تعقيدها بحالة تفاعلية، رغم أننا فعلنا ذلك مع الـ Toggle Component المذكور أعلاه.</p></div>

<p>ومع ذلك، تكون الفائدة في معظم الحالات من جعل <em>حالة واجهة المستخدم المحلية</em> <strong>تفاعلية</strong>:</p><ul>
<li>في التطبيقات الـ Zoneless، يمكن بسهولة استبدال الـ <code>async</code> pipe ببديل Zoneless مثل <a href="guide/component/push">الـ <code>ngrxPush</code> pipe</a></li>
<li>في الـ components ذات منطق الأعمال غير البسيط، يمكن للتفاعلية أن تنظّم الحالة بصورة أفضل بالفصل الواضح بين الحالة الفعلية والقيم المشتقة، وبتحديد الـ side effects.</li>
</ul>
<ngrx-docs-alert type="help">

<p>ليس ComponentStore الوحيد الذي يحمل حالة واجهة المستخدم المحلية التفاعلية، ففي بعض الأحيان تكفي <code>FormControl</code>s. فهي تحتوي الحالة ولها APIs تفاعلية.</p></ngrx-docs-alert>

<p>وهذا مثال <code>SlideToggleComponent</code> المبسّط الذي يستخدم <code>ComponentStore</code> لحالة واجهة المستخدم المحلية. في هذا المثال يوفّر الـ component نفسه الـ <code>ComponentStore</code> مباشرةً، وقد لا يكون هذا أفضل خيار لمعظم حالات استخدام <code>ComponentStore</code>. والأفضل بدلًا من ذلك استخدام service يرث من <code>ComponentStore</code> (<code>extends ComponentStore</code>).</p><ngrx-docs-alert type="help">

<p>يمكنك الاطلاع على المثال الكامل في StackBlitz: <ngrx-docs-stackblitz name="component-store-slide-toggle"></ngrx-docs-stackblitz></p></ngrx-docs-alert>

<ngrx-code-tabs>
  <ngrx-code-example header="slide-toggle.component.ts" path="component-store-slide-toggle/src/app/slide-toggle.component.ts">
  </ngrx-code-example>

  <ngrx-code-example header="slide-toggle.component.html" path="component-store-slide-toggle/src/app/slide-toggle.html">
  </ngrx-code-example>
</ngrx-code-tabs>

<p>فيما يلي خطوات دمج <code>ComponentStore</code> في الـ component.</p><h4 id="step-1.-setting-up" data-id="step-1.-setting-up">الخطوة 1. الإعداد</h4>
<p>أولًا، يجب تحديد الحالة (state) التي يحتاجها الـ component. في <code>SlideToggleComponent</code> لا تُخزَّن إلا حالة كون الـ toggle في وضع ON أو OFF.</p><p><ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="state"></p></ngrx-code-example>

<p>ثم نحتاج إلى توفير <code>ComponentStore</code> في providers الخاصة بالـ component، حتى تكون لكل نسخة جديدة من <code>SlideToggleComponent</code> نسخة <code>ComponentStore</code> خاصة بها. كما يجب حقنه في الـ constructor.</p><ngrx-docs-alert type="inform">

<p>في هذا المثال يُوفَّر <code>ComponentStore</code> مباشرةً في الـ component. ويصلح هذا للحالات البسيطة، أما في التطبيقات الحقيقية فيُنصح بإنشاء service منفصل، مثل <code>SlideToggleStore</code>، يرث من <code>ComponentStore</code> ويحتوي على كل منطق الأعمال. ثم يُوفَّر هذا الـ service الجديد في الـ component. انظر الأمثلة أدناه.</p></ngrx-docs-alert>

<p><ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="providers"></p></ngrx-code-example>

<p>بعد ذلك يجب ضبط الحالة الافتراضية للـ component. ويمكن فعل ذلك بشكل lazy، لكن يجب أن يتم قبل تنفيذ أي <code>updater</code>، لأنها تعتمد على وجود الحالة، وسترمي خطأً إذا لم تكن الحالة مهيّأة وقت استدعائها.</p><p>تُهيَّأ الحالة باستدعاء <code>setState</code> وتمرير كائن (object) يطابق واجهة (interface) <code>SlideToggleState</code>.</p><ngrx-docs-alert type="inform">

<p>يمكن استدعاء <code>setState</code> بكائن أو بـ callback.</p><p>عند استدعائها بكائن، تُهيَّأ الحالة أو تُضبط من جديد على ذلك الكائن.</p><p>وعند استدعائها بـ callback، تُحدَّث الحالة.</p></ngrx-docs-alert>

<p><ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="init"></p></ngrx-code-example>

<h4 id="step-2.-updating-state" data-id="step-2.-updating-state">الخطوة 2. تحديث الحالة</h4>
<p>في مثال slide-toggle تُحدَّث الحالة (state) إما عبر <code>@Input</code> وإما بتفاعل المستخدم، الذي ينتج عنه استدعاء <code>onChangeEvent($event)</code> في الـ template. وكلاهما يغيّر جزءًا واحدًا من الحالة هو <code>checked: boolean</code>، ولذلك لدينا الـ updater المسمّى <code>setChecked</code> الذي يُعاد استخدامه في موضعين. ويصف هذا الـ updater <strong>كيف</strong> تتغير الحالة: فهو يأخذ الحالة الحالية وقيمة ويُرجع الحالة الجديدة.</p><p>والـ <code>@Input</code> هنا دالة (function) setter تمرّر القيمة إلى الـ updater المسمّى <code>setChecked</code>.</p><p>وعندما ينقر المستخدم الـ toggle (فيُطلَق حدث (event) 'change')، لا نستدعي الـ updater نفسه مباشرةً، بل يُستدعى الـ effect المسمّى <code>onChangeEvent</code>. والسبب أننا نحتاج أيضًا إلى الـ side effect المتمثل في <code>event.source.stopPropagation</code> لمنع هذا الحدث من الصعود إلى الأعلى (bubbling)، إذ إن حدث الإخراج في slide-toggle اسمه 'change' أيضًا، وبعد ذلك فقط يُستدعى الـ updater المسمّى <code>setChecked</code> بقيمة عنصر الإدخال.</p><p><ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="updater"></p></ngrx-code-example>

<h4 id="step-3.-reading-the-state" data-id="step-3.-reading-the-state">الخطوة 3. قراءة الحالة</h4>
<p>وأخيرًا، تُجمَّع الحالة (state) بواسطة الـ selectors في خاصيتين (properties):</p><ul>
<li>الخاصية <code>vm$</code> تجمع كل البيانات التي يحتاجها الـ template، وهي الـ <em>view model</em> الخاص بـ <code>SlideToggleComponent</code>.</li>
<li><code>change</code> هي الـ <code>@Output</code> الخاص بـ <code>SlideToggleComponent</code>. وبدلًا من إنشاء <code>EventEmitter</code>، يُربط الـ output هنا مباشرةً بمصدر Observable.</li>
</ul>
<p><ngrx-code-example
  header="slide-toggle.component.ts"
  path="component-store-slide-toggle/src/app/slide-toggle.component.ts"
  region="selector"></p></ngrx-code-example>

<p>ليس في هذا المثال كثير من منطق الأعمال، لكنه مع ذلك تفاعلي بالكامل.</p><h3 id="example-2-service-extending-componentstore" data-id="example-2-service-extending-componentstore">المثال 2: service يرث من ComponentStore</h3>
<p>يُعد <code>SlideToggleComponent</code> component بسيطًا نسبيًا، ووجود <code>ComponentStore</code> داخله لا يزال أمرًا يمكن التعامل معه. لكن حين يأخذ الـ component مزيدًا من الـ Inputs و/أو يحتوي الـ template على أحداث (events) أكثر، يكبر ويصعب قراءته وصيانته.</p><p>كما أن نقل منطق الأعمال الخاص بالـ component إلى service منفصل يقلل العبء الذهني عند قراءة شيفرة الـ component.</p><ngrx-docs-alert type="inform">

<p>الـ service الذي يرث من ComponentStore ويحتوي على منطق الأعمال الخاص بالـ component له مزايا كثيرة. <strong>وهذا هو الاستخدام الموصى به لـ ComponentStore أيضًا</strong>.</p></ngrx-docs-alert>

<p>صُمم <code>ComponentStore</code> مع وضع هذا الأسلوب في الحسبان. فالـ APIs الرئيسية في <code>ComponentStore</code> (<code>updater</code> و<code>select</code> و<code>effect</code>) غايتها تغليف <strong>كيفية</strong> تغيير الحالة (state) أو استخراجها أو تنفيذ تأثيراتها، ثم استدعاؤها بوسائط (arguments).</p><p>فيما يلي مثالان على إعادة تنفيذ <a href="https://material.angular.io/components/paginator/overview" dir="ltr">Paginator component</a> من Angular Material (مكتبة components لواجهة المستخدم). وهما بديلان قريبان جدًا من الأصل في وظائفهما.</p><p>وهذه هي الشيفرة المصدرية لملف <a href="https://github.com/angular/components/blob/23d3c216c65b327e0acfb48b53302b8fda326e7f/src/material/paginator/paginator.ts#L112">paginator.ts في Material</a> للرجوع إليها.</p><p>نلاحظ أن مثال <em>&quot;PaginatorComponent providing ComponentStore&quot;</em> يجعل الـ component أصغر بكثير وتفاعليًا، ويزيل <code>this._changeDetectorRef.markForCheck()</code>، وينظّمه في مجموعات &quot;read&quot; و&quot;write&quot; و&quot;effect&quot; واضحة، لكن قراءته قد تظل صعبة. أما مثال <em>&quot;PaginatorComponent with PaginatorStore&quot;</em> فيضيف قابلية للقراءة ويحسّن أكثر إمكانية اختبار السلوكيات ومنطق الأعمال.</p><ngrx-docs-alert type="help">

<p>يمكنك الاطلاع على الأمثلة في StackBlitz:</p><ul>
<li>&quot;PaginatorComponent providing ComponentStore&quot; <ngrx-docs-stackblitz name="component-store-paginator" noDownload></ngrx-docs-stackblitz></li>
<li>&quot;PaginatorComponent with PaginatorStore Service&quot; <ngrx-docs-stackblitz name="component-store-paginator-service" noDownload></ngrx-docs-stackblitz></li>
</ul>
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

<h4 id="updating-the-state" data-id="updating-the-state">تحديث الحالة</h4>
<p>بعد نقل <code>ComponentStore</code> إلى <code>PaginatorStore</code>، يستخدم المطوّر الآن الـ updaters والـ effects لتحديث الحالة (state). وتُمرَّر قيم <code>@Input</code> مباشرةً إلى الـ <code>updater</code>s كوسائط (arguments) لها.</p><p><ngrx-code-example
  header="paginator.store.ts"
  path="component-store-paginator-service/src/app/paginator.component.ts"
  region="inputs"></p></ngrx-code-example>

<p>ليس من الضروري استدعاء كل <code>updater</code> من داخل <code>@Input</code>. فمثلًا يُستدعى <code>changePageSize</code> من الـ template.</p><p>وتُستخدم الـ effects لإجراء تحقق إضافي ولجلب معلومات إضافية من مصادر ذات بيانات مشتقة (أي الـ selectors).</p><p><ngrx-code-example
  header="paginator.store.ts"
  path="component-store-paginator-service/src/app/paginator.component.ts"
  region="updating-state"></p></ngrx-code-example>

<h4 id="reading-the-state" data-id="reading-the-state">قراءة الحالة</h4>
<p>يكشف <code>PaginatorStore</code> خاصيتين (properties): <code>vm$</code> لـ <em>view model</em> مجمَّع يُستخدم في الـ template، و<code>page$</code> الذي يُصدر قيمة كلما تغيّرت البيانات المجمَّعة من <code>PageEvent</code>.</p><ngrx-code-tabs>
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

<p>يُصدر <code>page$</code> قيمة <code>PageEvent</code> عندما يتغير حجم الصفحة أو فهرسها، لكن في بعض الحالات يحدّث الـ updater الخاصيتين معًا في الوقت نفسه. ولتجنب القيم "الوسيطة" المُصدَرة، يستخدم الـ selector المسمّى <code>page$</code> الإعداد <strong><code>{debounce: true}</code></strong>. ويمكنك قراءة المزيد عن الـ debounce في <a href="guide/component-store/read#debounce-selectors">قسم الـ selectors</a>.</p></ngrx-docs-alert>

<h3 id="local-ui-state-patterns" data-id="local-ui-state-patterns">أنماط حالة واجهة المستخدم المحلية</h3>
<p>الـ components التي تستخدم <code>ComponentStore</code> لإدارة <strong>حالة (state) واجهة المستخدم المحلية</strong> كثيرًا ما تستدعي الـ <code>updater</code> مباشرةً.</p><p>ويمكن استخدام الـ effects أيضًا في الحالات التالية:</p><ul>
<li>عند الحاجة إلى side effects (مثل <code>event.stopPropagation()</code>)</li>
<li>عند الحاجة إلى بيانات مشتقة (من الـ selectors) للتأثير في الحالة الجديدة</li>
<li>عندما تنسّق عددًا من الـ updaters المحددة بوضوح</li>
</ul>
<p>ويمكن أحيانًا إعادة هيكلة النقطة الأخيرة إلى <code>updater</code> آخر. فاستخدم تقديرك.</p><p>أما <code>@Output()</code> والبيانات المشتقة فهي <strong>تتفاعل</strong> مع تغييرات الحالة هذه، وتُنشأ باستخدام الـ <code>selector</code>s.</p><p>كما يُركَّب الـ <em>view model</em> الخاص بالـ component من الـ <code>selector</code>s.</p>`;export{e as default};
