const t=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entity-actions" data-id="entity-actions">الـ Entity Actions</h1>
<p>يعمل <a href="guide/data/entity-services" dir="ltr"><code>EntityCollectionService</code></a> dispatch لـ <code>EntityAction</code> إلى الـ <em>NgRx store</em> عندما تستدعي أحد أوامره لاستعلام الـ entities أو تحديثها في collection مخزَّن مؤقتًا.</p><h2 id="action-and-entityaction" data-id="action-and-entityaction">الـ <em>Action</em> والـ <em>EntityAction</em></h2>
<p>الـ <a href="guide/store/actions" dir="ltr"><em>NgRx <code>Action</code></em></a> العادي هو رسالة.
تصف هذه الرسالة عملية يمكن أن تغيّر الحالة (state) في الـ <em>store</em>.</p><p>يحدد <code>type</code> في الـ <em>action</em> العملية.
وتحمل الخاصية (property) الاختيارية <code>payload</code> بيانات الرسالة اللازمة لتنفيذ العملية.</p><p>الـ <code>EntityAction</code> توسعة لـ <em>NgRx <code>Action</code></em>،
فله خصائص إضافية توجّه طريقة تعامل NgRx Data مع الـ action. وهذه هي الواجهة (interface) الكاملة.</p><ngrx-code-example header="EntityAction">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">P</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> any</span><span style="color:#ABB2BF;--shiki-light:#383A42">> </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#ABB2BF;--shiki-light:#383A42"> Action {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> type</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> payload</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityActionPayload</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">P</span><span style="color:#ABB2BF;--shiki-light:#383A42">>;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="EntityActionPayload">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityActionPayload</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">P</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> any</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#ABB2BF;--shiki-light:#383A42"> EntityActionOptions {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> entityName</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> entityOp</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityOp</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> data</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> P</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // EntityActionOptions (also an interface)</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> correlationId</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> any</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> isOptimistic</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> boolean</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> mergeStrategy</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MergeStrategy</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#ABB2BF;--shiki-light:#383A42"> tag</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  error</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Error</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  skip</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> boolean</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<ul>
<li><code>type</code> - اسم الـ action، ويُولَّد عادةً من <code>tag</code> و<code>entityOp</code>.</li>
<li><code>entityName</code> - اسم نوع الـ entity.</li>
<li><code>entityOp</code> - اسم عملية على الـ entity.</li>
<li><code>data?</code> - بيانات الرسالة الخاصة بالـ action.</li>
<li><code>correlationId?</code> - كائن (object) serializable، وهو في العادة سلسلة نصية (string)، لربط الـ actions المترابطة.</li>
<li><code>isOptimistic?</code> - تكون true إذا كان يجب تنفيذ الـ action بتفاؤل (قبل أن يستجيب الخادم).</li>
<li><code>mergeStrategy</code> - كيفية دمج الـ entity في الـ cache. انظر <a href="guide/data/entity-change-tracker">تتبّع التغييرات</a>.</li>
<li><code>tag?</code> - الوسم الذي يُستخدم داخل الـ <code>type</code> المُولَّد. إن لم يُحدَّد فالوسم هو <code>entityName</code>.</li>
<li><code>error?</code> - خطأ غير متوقع أثناء معالجة الـ action.</li>
<li><code>skip?</code> - تكون true إذا كان على المستهلكين اللاحقين تخطي معالجة الـ action.</li>
</ul>
<p>الخاصية <code>type</code> هي الوحيدة التي يطلبها <em>NgRx</em>. وهي سلسلة نصية تحدد الـ action تحديدًا فريدًا بين جميع أنواع الـ actions التي يمكن عمل dispatch لها إلى الـ store.</p><p>أما NgRx Data فلا يهتم بـ <code>type</code>، وإنما ينتبه إلى الخاصيتين <code>entityName</code> و<code>entityOp</code>.</p><p>الخاصية <code>entityName</code> هي اسم نوع الـ entity.
وهي تحدد الـ <em>entity collection</em> في الـ cache الخاص بـ NgRx Data التي ينطبق عليها هذا الـ action.
ويقابل هذا الاسم <a href="guide/data/entity-metadata">الـ <em>metadata</em> الخاصة بـ NgRx Data</a> لتلك الـ collection.
ومن الأمثلة المعتادة على <code>entityName</code> اسم واجهة أو صنف (class) خاص بالـ entity، مثل <code>'Hero'</code>.</p><p>تحدد الخاصية <code>entityOp</code> العملية التي ستُنفَّذ على الـ <em>entity collection</em>،
وهي أحد عناصر التعداد <code>EntityOp</code>، وكل منها يقابل واحدة من
نحو <em>ستين</em> عملية مختلفة يستطيع NgRx Data تنفيذها على collection.</p><p>أما <code>data</code> فهي من حيث المفهوم متن الرسالة.
ويجب أن يناسب نوعها ومحتواها متطلبات العملية التي ستُنفَّذ.</p><p>الخاصية الاختيارية <code>correlationId?</code> كائن serializable اختياري (يكون عادةً GUID) يربط بين عدة actions، مثل الـ action الذي يبدأ عملية على الخادم ("جلب كل الـ heroes") والـ actions اللاحقة التي تأتي بعد اكتمال تلك العملية ("جُلبت الـ heroes بنجاح" أو "وقع خطأ أثناء جلب الـ heroes").</p><p>تخبر الخاصية الاختيارية <code>mergeStrategy</code> NgRx Data بكيفية "دمج" نتيجة الـ action في الـ cache.
وهي في الغالب تعليمات موجهة إلى النظام الفرعي <a href="guide/data/entity-change-tracker">تتبّع التغييرات</a>.</p><p>تظهر الخاصية الاختيارية <code>tag</code> في نص <code>type</code> المُولَّد عندما ينشئ <code>EntityActionFactory</code> هذا الـ <code>EntityAction</code>.</p><p>الخاصية <code>entityName</code> هي الوسم الافتراضي الذي يظهر بين قوسين في <code>type</code> المنسَّق،
مثل <code>'[Hero] NgRx Data/query-all'</code>.
ويمكنك ضبط هذا الوسم ليبيّن الغرض من العملية و&quot;مَن&quot; عمل لها dispatch.
وسيضع NgRx Data وسمك بين القوسين في <code>type</code> المنسَّق.</p><p>تشير الخاصية <code>error</code> إلى أن خطأ ما حدث أثناء معالجة الـ action. <a href="#action-error">انظر المزيد أدناه</a>.</p><p>تخبر الخاصية <code>skip</code> الجهات التي تستقبل الـ action لاحقًا بأن عليها تخطي المعالجة المعتادة له.
وتكون هذه الخاصية غير موجودة في العادة، وقيمتها false ضمنًا.
<a href="#action-skip">انظر المزيد أدناه</a>.</p><h2 id="entityaction-consumers" data-id="entityaction-consumers">مستهلكو الـ <em>EntityAction</em></h2>
<p>تتجاهل مكتبة NgRx Data القيمة <code>Action.type</code>.
وتتحدد كل سلوكيات المكتبة بالخاصيتين <code>entityName</code> و<code>entityOp</code> وحدهما.</p><p>يوجّه <code>EntityReducer</code> في NgRx Data الـ action إلى <code>EntityCollectionReducer</code> بحسب <code>entityName</code>،
ثم يعالج ذلك الـ reducer الـ action بحسب <code>entityOp</code>.</p><p>ويعترض <code>EntityEffects</code> الـ action إذا كان <code>entityOp</code> فيه ضمن المجموعة الصغيرة من أسماء <code>EntityAction.entityOp</code> الخاصة بالحفظ (persistence).
ثم يختار الـ effect الـ <em>data service</em> المناسب لـ <code>entityName</code> في ذلك الـ action، ويطلب منه إرسال طلب (request) HTTP المناسب ومعالجة الاستجابة (response).</p><h2 id="creating-an-entityaction" data-id="creating-an-entityaction">إنشاء <em>EntityAction</em></h2>
<p>يمكنك إنشاء <code>EntityAction</code> يدويًا إن شئت.
فمكتبة NgRx Data تعدّ <em>أي action</em> يحمل الخاصيتين <code>entityName</code> و<code>entityOp</code> من نوع <code>EntityAction</code>.</p><p>تساعدك الدالة <code>EntityActionFactory.create()</code> على إنشاء نسخة <code>EntityAction</code> سليمة البنية باتساق،
يكون <code>type</code> فيها سلسلة نصية مكوّنة من <code>tag</code> (وهو <code>entityName</code> افتراضيًا) و<code>entityOp</code>.</p><p>فمثلًا، قيمة <code>Action.type</code> المُولَّدة افتراضيًا للعملية التي تستعلم من الخادم عن كل الـ heroes هي <code>'[Hero] NgRx Data/query-all'</code>.</p><ngrx-docs-alert type="help">

<p>تستدعي الدالة <code>EntityActionFactory.create()</code> الدالة <code>formatActionType()</code> التابعة للـ factory
لتنتج السلسلة النصية <code>Action.type</code>.</p><p>ولأن NgRx Data يتجاهل <code>type</code>، يمكنك استبدال <code>formatActionType()</code> بدالتك الخاصة إن فضّلت صيغة مختلفة،
أو توفير <code>EntityActionFactory</code> خاص بك وحقنه.</p></ngrx-docs-alert>

<p>لاحظ أن <strong>لكل نوع entity <code>Action</code> <em>فريدًا</em> خاصًا به لكل عملية</strong>، كما لو أنك أنشأتها واحدًا واحدًا يدويًا.</p><h2 id="tagging-the-entityaction" data-id="tagging-the-entityaction">وسم الـ EntityAction</h2>
<p>يستطيع الـ <code>type</code> السليم للـ action أن يخبر القارئ بما تغيّر
وبمن غيّره.</p><p>لا تنظر مكتبة NgRx Data إلى نوع <code>EntityAction</code>،
وإنما إلى <code>entityName</code> و<code>entityOp</code> فقط.
لذلك يمكنك الحصول على السلوك نفسه من عدة actions،
لكل منها <code>type</code> مفيد خاص به، ما دامت لها
<code>entityName</code> و<code>entityOp</code> نفسيهما.</p><p>يسهّل المعامل (parameter) الاختياري <code>tag</code> في الدالة <code>EntityActionFactory.create()</code>
إنتاج <em>EntityActions</em> ذات معنى.</p><p>ليس عليك تحديد وسم. فالوسم الافتراضي هو <code>entityName</code>، ويظهر بين قوسين في <code>type</code> المنسَّق،
مثل <code>'[Hero] NgRx Data/query-all'</code>.</p><p>وهذا مثال يستخدم <code>EntityActionFactory</code> الـ injectable لبناء الـ action الافتراضي "استعلم عن كل الـ heroes".</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> action</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.entityActionFactory.</span><span style="color:#E06C75;--shiki-light:#8A5C00">create</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  EntityOp.</span><span style="color:#FFB871;--shiki-light:#986801">QUERY_ALL</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<p>بفضل الـ <em>Effects</em> في NgRx Data، ينتج عن هذا <em>اثنان</em> من الـ actions في السجل: الأول يبدأ الطلب، والثاني يحمل الاستجابة الناجحة:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">] </span><span style="color:#FFB871;--shiki-light:#986801">ngrx</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">data</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#FFACE6;--shiki-light:#A626A4">-</span><span style="color:#FFB871;--shiki-light:#986801">all</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">] </span><span style="color:#FFB871;--shiki-light:#986801">ngrx</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">data</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#FFACE6;--shiki-light:#A626A4">-</span><span style="color:#FFB871;--shiki-light:#986801">all</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">success</span></span></code></pre>
<p>يحدد الوسم الافتراضي <code>entityName</code> الـ entity collection المستهدفة بالـ action.
لكنك لا تستطيع فهم <em>سياق</em> الـ action من إدخالات السجل هذه، فلا تعرف مَن عمل dispatch للـ action ولا لماذا.
فالـ <code>type</code> للـ action عام أكثر من اللازم.</p><p>يمكنك إنشاء action أكثر فائدة بتحديد وسم
يصف ما يحدث بصورة أفضل، وبهذا يسهل أيضًا العثور على
المكان الذي تعمل فيه شيفرتك dispatch لذلك الـ action.</p><p>مثال على ذلك:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> action</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.entityActionFactory.</span><span style="color:#E06C75;--shiki-light:#8A5C00">create</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  EntityOp.</span><span style="color:#FFB871;--shiki-light:#986801">QUERY_ALL</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#56B6C2;--shiki-light:#0997B3">  null</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  { tag: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Load Heroes On Start'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<p>ويبدو سجل الـ actions الآن هكذا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">Load</span><span style="color:#FFB871;--shiki-light:#986801"> Heroes</span><span style="color:#FFB871;--shiki-light:#986801"> On</span><span style="color:#FFB871;--shiki-light:#986801"> Start</span><span style="color:#ABB2BF;--shiki-light:#383A42">] </span><span style="color:#FFB871;--shiki-light:#986801">ngrx</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">data</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#FFACE6;--shiki-light:#A626A4">-</span><span style="color:#FFB871;--shiki-light:#986801">all</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">Load</span><span style="color:#FFB871;--shiki-light:#986801"> Heroes</span><span style="color:#FFB871;--shiki-light:#986801"> On</span><span style="color:#FFB871;--shiki-light:#986801"> Start</span><span style="color:#ABB2BF;--shiki-light:#383A42">] </span><span style="color:#FFB871;--shiki-light:#986801">ngrx</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">data</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#FFACE6;--shiki-light:#A626A4">-</span><span style="color:#FFB871;--shiki-light:#986801">all</span><span style="color:#FFACE6;--shiki-light:#A626A4">/</span><span style="color:#FFB871;--shiki-light:#986801">success</span></span></code></pre>
<h3 id="handcrafted-entityaction" data-id="handcrafted-entityaction"><em>EntityAction</em> مكتوب يدويًا</h3>
<p>لا يلزمك إنشاء الـ entity actions بواسطة <code>EntityActionFactory</code>.
فأي كائن (object) action له الخاصيتان <code>entityName</code> و<code>entityOp</code> هو
entity action، كما هو موضح <a href="#where-are-the-entityactions?">أدناه</a>.</p><p>ينشئ المثال التالي الـ action الذي يبدأ عملية "استعلم عن كل الـ heroes" يدويًا.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> action</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'some/arbitrary/action/type'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entityName: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entityOp: EntityOp.</span><span style="color:#FFB871;--shiki-light:#986801">QUERY_ALL</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<p>وهو يطلق طلب HTTP عبر <em>NgRx Data effects</em>، كما في الأمثلة السابقة.</p><p>لكن انتبه إلى أن <em>NgRx Data effects</em> تستخدم <code>EntityActionFactory</code> لإنشاء الـ Action الثاني، أي action النجاح.
وبدون الخاصية <code>tag</code> ينتج action نجاح عام.</p><p>سيبدو سجل نوعَي الـ action هكذا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">some/arbitrary/action/type</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">[Hero] NgRx Data/query-all-success</span></span></code></pre>
<h2 id="where-are-the-entityactions?" data-id="where-are-the-entityactions?">أين الـ <em>EntityActions</em>؟</h2>
<p>في تطبيق NgRx Data تنشئ مكتبة NgRx Data الـ <em>EntityActions</em> وتعمل لها dispatch نيابة عنك.</p><p>والـ <em>EntityActions</em> غير ظاهرة في الغالب عندما تستخدم الـ API الخاص بـ <a href="guide/data/entity-services" dir="ltr"><code>EntityCollectionService</code></a>.
ويمكنك رؤيتها أثناء العمل عبر
<a href="guide/store-devtools">الـ devtools الخاصة بـ NgRx store</a>.</p><h2 id="why-this-matters" data-id="why-this-matters">لماذا هذا مهم</h2>
<p>في تطبيق <em>NgRx</em> عادي، تكتب يدويًا كل <code>Action</code> لكل حالة (state) في الـ store،
وكذلك <a href="guide/store/reducers">الـ reducers</a>
التي تعالج تلك الـ <em>actions</em>.</p><p>ويلزمك كثير من الـ <em>actions</em>، وreducer معقد، ومساعدة <a href="guide/effects" dir="ltr">Effect</a> في NgRx لإدارة عمليات الاستعلام والحفظ لنوع entity <em>واحد</em>.</p><p>وتجعل مكتبة <a href="guide/entity" dir="ltr">Entity</a> في NgRx هذه المهمة أسهل بكثير.</p><ngrx-docs-alert type="help">

<p>تفوّض مكتبة NgRx Data داخليًا جزءًا كبيرًا من العمل الشاق إلى <em>Entity</em> في NgRx.</p></ngrx-docs-alert>

<p>لكن يبقى عليك كتابة كثير من الشيفرة لكل نوع entity.
فالمتوقع منك أن تنشئ <em>ثمانية actions</em> لكل نوع entity،
وتكتب <em>reducer</em> يستجيب لهذه الـ actions الثمانية باستدعاء ثماني دوال (functions) من <a href="guide/entity/adapter#adapter-collection-methods" dir="ltr"><em>EntityAdapter</em></a> في NgRx.</p><p>وهذه العناصر تتناول الـ entity collection <em>المخزَّنة مؤقتًا</em> فقط.</p><p>وقد تكتب ما يصل إلى <em>ثمانية عشر action إضافيًا</em> لدعم المجموعة المعتادة من عمليات CRUD غير المتزامنة (asynchronous): الإنشاء (Create) والجلب (Retrieve) والتحديث (Update) والحذف (Delete). وعليك أن تعمل لها dispatch إلى الـ store، حيث تعالجها بدوال reducer إضافية وبـ <em>effects</em> يجب أن تكتبها يدويًا أيضًا.</p><p>ومع <em>NgRx</em> العادي ستكرر هذا العمل لـ <em>كل نوع entity</em>.
وهذا كثير من الشيفرة التي عليك كتابتها واختبارها وصيانتها.</p><p>أما بمساعدة NgRx Data فلا تكتب منها شيئًا.
إذ ينشئ NgRx Data الـ <em>actions</em> والـ <em>dispatchers</em> والـ <em>reducers</em> والـ <em>effects</em> التي تستجيب لتلك الـ actions.</p><p><a id="action-error"></a></p><h2 id="entityaction.error" data-id="entityaction.error"><em>EntityAction.error</em></h2>
<p>وجود الخاصية <code>EntityAction.error</code> يدل على أن أمرًا سيئًا وقع أثناء معالجة الـ action.</p><p>يجب أن يكون <code>EntityAction</code> كائنًا (object) immutable. والخاصية <code>EntityAction.error</code> هي الاستثناء <em>الوحيد</em>، وهي خاصية (property) داخلية بحتة في نظام NgRx Data.
وينبغي ألا تضبطها بنفسك إلا نادرًا جدًا، إن فعلت ذلك أصلًا.</p><p>الاستخدام الأساسي لـ <code>error</code> هو التقاط الاستثناءات (exceptions) في الـ reducers.
إذ يتوقف <em>NgRx</em> عن عمل subscribe في الـ reducers إذا رمى أحدها استثناءً.
والتقاط استثناءات الـ reducers يسمح للتطبيق بمواصلة العمل.</p><p>يلتقط NgRx Data الخطأ الذي يرميه <code>EntityCollectionReducer</code> ويضبط الخاصية <code>EntityAction.error</code> على كائن الخطأ الملتقَط.</p><p>وتكتسب الخاصية <code>error</code> أهمية حين يكون الـ action المعيب <em>action حفظ</em> (مثل <code>SAVE_ADD_ONE</code>).
ففي هذه الحالة يرى <code>EntityEffects</code> أن هذا الـ action فيه خطأ، فيُرجع فورًا action الفشل المقابل له (<code>SAVE_ADD_ONE_ERROR</code>) دون محاولة إرسال طلب HTTP.</p><ngrx-docs-alert type="inform">

<p>هذه هي الطريقة الوحيدة التي وجدناها لمنع action معيب من المرور عبر الـ effect وإطلاق طلب HTTP.</p></ngrx-docs-alert>

<p><a id="action-skip"></a></p><h2 id="entityaction.skip" data-id="entityaction.skip"><em>EntityAction.skip</em></h2>
<p>تخبر الخاصية <code>skip</code> الجهات التي تستقبل الـ action لاحقًا بأن عليها تخطي المعالجة المعتادة له.
وتكون هذه الخاصية (property) غير موجودة في العادة، وقيمتها false ضمنًا.</p><p>يضبط NgRx Data القيمة <code>skip=true</code> عندما تحاول حذف entity جديد لم يُحفظ.
وعندما ترى الدالة <code>EntityEffects.persist$</code> أن هذه الخاصية مضبوطة على true في غلاف <code>EntityAction</code>،
تتخطى طلب HTTP وتعمل dispatch لـ action <code>_SUCCESS</code> المناسب مع
الـ payload الأصلي للطلب.</p><p>وتتيح هذه الميزة لـ NgRx Data تجنّب إرسال طلب DELETE عندما تحاول حذف entity
أُضيف إلى الـ collection ولم يُحفظ.
فمثل هذا الطلب كان سيفشل على الخادم لأنه لا يوجد entity بهذا الوصف ليُحذف.</p><p>انظر صفحة <a href="guide/data/entity-change-tracker" dir="ltr"><code>EntityChangeTracker</code></a> للمزيد عن تتبّع التغييرات.</p><p><a id="entity-cache-actions"></a></p><h2 id="entitycache-level-actions" data-id="entitycache-level-actions">الـ actions على مستوى EntityCache</h2>
<p>تستهدف بعض الـ actions الـ entity cache ككل.</p><p>يستبدل <code>SET_ENTITY_CACHE</code> الـ cache كله بالكائن (object) الموجود في الـ payload الخاص بالـ action،
فيعيد تهيئة الـ entity cache فعليًا إلى حالة (state) معروفة.</p><p>ويستبدل <code>MERGE_ENTITY_CACHE</code> الـ entity collections المحددة في الـ entity cache الحالي
بتلك الموجودة في الـ payload الخاص بالـ action،
ويترك بقية الـ collections الحالية كما هي.</p><p>تعرّف عليها في وثيقة &quot;<a href="guide/data/entity-reducer#entity-cache-actions" dir="ltr">EntityReducer</a>&quot;.</p>`;export{t as default};
