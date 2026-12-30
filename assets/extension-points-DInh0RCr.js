const s=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="extension-points" data-id="extension-points">نقاط الامتداد</h1>
<p><strong>قيد الإنجاز</strong></p><p>تسعى مكتبة <code>NgRx Data</code> إلى تجربة «<em>تعمل ببساطة</em>».
لكن التخصيص ضرورة لا مفرّ منها.</p><p>وتدعوك المكتبة إلى تخصيص سلوكها في مواضع كثيرة،
نذكر معظمها هنا.</p><h2 id="take-control-of-an-entity-type" data-id="take-control-of-an-entity-type">التحكم في نوع entity</h2>
<p>قد تقرر يومًا أن نوع entity معيّنًا يحتاج إلى معاملة خاصة.
وتريد أن تتولى إدارة هذا النوع كلها أو بعضها بنفسك.</p><p>يمكنك ذلك بسهولة دون التخلي عن NgRx Data في بقية نموذج الـ entities.</p><p>يمكنك تولّي النوع بالكامل بمجرد حذفه من الـ entity metadata.
أنشئ collection خاصًّا بك وأضفه إلى شجرة الحالة (state-tree) في الـ store كما تفعل في NgRx العادي. وأنشئ الـ actions والـ reducers والـ selectors والـ effects الخاصة بك.
وما دامت الـ actions لديك لا تحمل الخاصية <code>entityName</code> ولا الخاصية <code>entityOp</code>،
فإن NgRx Data سيتجاهلها.</p><p>أو يمكنك إبقاء نوع الـ entity داخل نظام NgRx Data وتولّي السلوكيات التي تهمك.</p><ul>
<li><p>أنشئ actions إضافية لهذا النوع. وامنحها أسماء <code>entityOp</code> مخصصة تناسب غرضك.</p></li>
<li><p>سجّل <code>EntityCollectionReducer</code> بديلًا لهذا النوع عبر <code>EntityCollectionReducerFactory</code>. يستطيع الـ reducer المخصص أن يستجيب لـ actions المخصصة، وأن ينفّذ العمليات القياسية بطريقته.</p></li>
<li><p>أنشئ service facade خاصًا بك بديلًا عن <code>EntityCollectionService</code>، يعمل dispatch للـ actions التي تهمك
وتكشف الـ selectors التي يحتاجها نوعك.</p></li>
<li><p>أضف خصائص (properties) إضافية إلى حالة الـ collection عبر الخاصية <code>EntityMetadata.additionalCollectionState</code>. وأدر هذه الخصائص بـ reducer actions وselectors مخصصة.</p></li>
<li><p>تجاوز <code>EntityEffects</code> تمامًا بألا تعمل dispatch أبدًا لـ action يحمل <code>entityOp</code> يعترضه هذا الـ effect.
وأنشئ <em>NgRx/effect</em> مخصصًا يعالج الـ actions الخاصة بالحفظ (persistence) لديك.</p></li>
</ul>
<h2 id="provide-alternative-service-implementations" data-id="provide-alternative-service-implementations">توفير تنفيذات بديلة للـ services</h2>
<p>تتكون مكتبة <code>NgRx Data</code> من services كثيرة تؤدي مهام صغيرة.</p><p>اطّلع على الـ providers العديدة في <code>NgRx Data.module.ts</code>.
وفّر نسختك الخاصة من أي service في <code>NgRx Data</code> ما دامت تلتزم بالـ API الخاص بالـ service وتنفّذ السلوك المتوقع.</p><p>احرص على اختبار بدائلك.</p><h2 id="custom-entitycollectionservice" data-id="custom-entitycollectionservice">الـ <em>EntityCollectionService</em> المخصص</h2>
<h2 id="extend-the-entitycollection" data-id="extend-the-entitycollection">توسيع الـ <em>EntityCollection</em></h2>
<h2 id="custom-entityactions" data-id="custom-entityactions">الـ <em>EntityActions</em> المخصصة</h2>
<h3 id="rename-the-generated-entity-action-type" data-id="rename-the-generated-entity-action-type">إعادة تسمية <em>type</em> الـ entity action المُنشأ</h3>
<p>تعتمد الدالة <code>EntityActionFactory.create()</code> على الدالة <code>formatActionType()</code> في
إنتاج السلسلة النصية (string) <code>Action.type</code>.</p><p>يربط التنفيذ الافتراضي اسم نوع الـ entity بـ <code>EntityOp</code>.
فمثلًا ينتج عن الاستعلام عن كل الأبطال (heroes) نوع الـ entity هذا: <code>[Hero] NgRx Data/query-all</code>.</p><p>وإن لم يعجبك هذا الأسلوب فيمكنك استبدال الدالة <code>formatActionType()</code> بمولّد ينتج أسماء أنواع actions أقرب إلى ذوقك.
ولا تتخذ مكتبة NgRx Data أي قرار بناءً على <code>Action.type</code>.</p><h2 id="custom-entitydispatcher" data-id="custom-entitydispatcher">الـ <em>EntityDispatcher</em> المخصص</h2>
<h3 id="change-the-default-save-strategy" data-id="change-the-default-save-strategy">تغيير استراتيجية الحفظ الافتراضية</h3>
<p>تعمل الدوال <code>add()</code> و<code>update()</code> و<code>delete()</code> في الـ dispatcher
على dispatch لـ actions حفظ <em>متفائلة (optimistic)</em> أو <em>متحفظة (pessimistic)</em> بحسب الإعدادات في <code>EntityDispatcherOptions</code>.</p><p>تأتي هذه الخيارات من <code>EntityDispatcherFactory</code> الذي ينشئ الـ dispatcher.
ويأخذ هذا الـ factory الخيارات من الـ metadata الخاصة بالـ entity.
لكن إذا خلت الـ metadata من الخيارات، فإن الـ factory يعتمد على <code>defaultDispatcherOptions</code>.</p><p>يمكنك ضبط هذه الخيارات الافتراضية مباشرةً بحقن <code>EntityDispatcherFactory</code>
وإعادة تعيين <code>defaultDispatcherOptions</code> <em>قبل</em> إنشاء الـ dispatchers
(أو إنشاء <code>EntityCollectionService</code> الذي ينشئ dispatcher).</p><h2 id="custom-effects" data-id="custom-effects">الـ <em>effects</em> المخصصة</h2>
<p>تحتوي مكتبة <code>NgRx Data</code> على <code>Effect</code> واحد من NgRx هو الصنف (class) <code>EntityEffects</code>.</p><p>يرصد هذا الصنف الـ actions الخاصة بحفظ الـ entities، وينفّذ عملية الحفظ باستدعاء
<code>EntityDataService</code>، ثم يمرّر استجابة (response) HTTP عبر
<code>PersistenceResultHandler</code> الذي ينتج observable لنتائج الحفظ
يعود إلى الـ store في NgRx.</p><p>يعترض الصنف <code>EntityEffects</code> الـ actions التي لها خاصية <code>entityOp</code> تكون
قيمتها إحدى قيم <code>persistOps</code>. أما بقية الـ actions فيتجاهلها هذا الـ effect.</p><p>وهو يحاول معالجة أي action له خاصية <code>entityOp</code> كهذه بالبحث عن</p><h3 id="choose-data-service-for-the-type" data-id="choose-data-service-for-the-type">اختيار الـ data service للنوع</h3>
<p>يصف <a href="guide/data/entity-dataservice"><em>الـ Entity DataService</em></a>
الـ service الافتراضي، وكيفية توفير data service لنوع entity محدد
أو استبدال الـ service الافتراضي بالكامل.</p><h3 id="replace-the-generic-type-effects" data-id="replace-the-generic-type-effects">استبدال الـ effects العامة (generic)</h3>
<h3 id="handle-effect-for-a-specific-type" data-id="handle-effect-for-a-specific-type">معالجة الـ effect لنوع محدد</h3>
<h3 id="replace-handling-of-the-results-of-a-data-service-call" data-id="replace-handling-of-the-results-of-a-data-service-call">استبدال معالجة نتائج استدعاء الـ data service</h3>
<h3 id="replace-the-entityeffects-entirely" data-id="replace-the-entityeffects-entirely">استبدال EntityEffects بالكامل</h3>
<h2 id="custom-reducers" data-id="custom-reducers">الـ <em>Reducers</em> المخصصة</h2>
<p>يشرح <a href="guide/data/entity-reducer#customizing">دليل <em>الـ Entity Reducer</em></a> كيفية
تخصيص الـ reducers الخاصة بالـ entities.</p><h2 id="custom-selectors" data-id="custom-selectors">الـ <em>Selectors</em> المخصصة</h2>
<h3 id="introduction" data-id="introduction">مقدمة</h3>
<p>يحتوي <code>@ngrx/data</code> على عدة selectors مضمّنة معرّفة في الواجهة (interface) <a href="api/data/EntitySelectors" dir="ltr">EntitySelectors</a>. ويمكن استخدامها خارج الـ component.</p><p>تستخدم تطبيقات كثيرة <code>@ngrx/data</code> مع <bdi dir="ltr">@ngrx/store</bdi>، بما في ذلك reducers وactions مكتوبة يدويًا وغيرها. ويمكن استخدام selectors الخاصة بـ <code>@ngrx/data</code> لدمج حالة (state) <code>@ngrx/data</code> مع حالة التطبيق كله.</p><h3 id="using-entityselectorsfactory" data-id="using-entityselectorsfactory">استخدام EntitySelectorsFactory</h3>
<p>يوفّر <a href="api/data/EntitySelectorsFactory" dir="ltr">EntitySelectorsFactory</a> الدالة <code>create</code> التي يمكن استخدامها لإنشاء selectors خارج سياق الـ component، كما في ملف <code>reducers/index.ts</code>.</p><h4 id="example" data-id="example">مثال</h4>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">/* src/app/reducers/index.ts */</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> fromCat</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './cat.reducer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Owner</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '~/app/models'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> ownerSelectors</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> EntitySelectorsFactory</span><span style="color:#ABB2BF;--shiki-light:#383A42">().</span><span style="color:#E06C75;--shiki-light:#8A5C00">create</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Owner</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Owner'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  cat</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> fromCat</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">State</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> reducers</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActionReducerMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">State</span><span style="color:#ABB2BF;--shiki-light:#383A42">> </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  cat: fromCat.reducer,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> selectCatState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (state</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42">) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> state.cat;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { selectAll: </span><span style="color:#FFB871;--shiki-light:#986801">selectAllCats</span><span style="color:#ABB2BF;--shiki-light:#383A42"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  fromCat.adapter.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getSelectors</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectCatState</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> selectedCatsWithOwners</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectAllCats</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ownerSelectors.selectEntityMap,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  (cats, ownerEntityMap) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    cats.</span><span style="color:#E06C75;--shiki-light:#8A5C00">map</span><span style="color:#ABB2BF;--shiki-light:#383A42">((c) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      ...</span><span style="color:#FFB871;--shiki-light:#986801">c</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      owner: </span><span style="color:#FFB871;--shiki-light:#986801">ownerEntityMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">[c.owner],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<h2 id="custom-data-service" data-id="custom-data-service">الـ data service المخصص</h2>
<h3 id="replace-the-generic-type-data-service" data-id="replace-the-generic-type-data-service">استبدال الـ data service العام (generic)</h3>
<h3 id="replace-the-data-service-for-a-specific-type" data-id="replace-the-data-service-for-a-specific-type">استبدال الـ data service لنوع محدد</h3>
<h2 id="custom-http-resource-urls" data-id="custom-http-resource-urls">عناوين URL المخصصة لموارد HTTP</h2>
<h3 id="add-plurals" data-id="add-plurals">إضافة صيغ الجمع</h3>
<h3 id="replace-the-pluralizer" data-id="replace-the-pluralizer">استبدال الـ Pluralizer</h3>
<h3 id="replace-the-httpurlgenerator" data-id="replace-the-httpurlgenerator">استبدال HttpUrlGenerator</h3>
<p>يستبدل هذا المثال الصنف <code>DefaultHttpUrlGenerator</code> بـ <code>HttpUrlGenerator</code> مخصص يضع عناوين URL في صيغة الجمع لكل من مورد الـ collection ومورد الـ entity.</p><p>والتنفيذ ببساطة يعيد تعريف <code>DefaultHttpUrlGenerator.getResourceUrls(string, string)</code>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Injectable</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  DefaultHttpUrlGenerator</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  HttpResourceUrls</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  normalizeRoot</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  Pluralizer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> PluralHttpUrlGenerator </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> DefaultHttpUrlGenerator {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> myPluralizer</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Pluralizer</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">myPluralizer</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  protected</span><span style="color:#E06C75;--shiki-light:#8A5C00"> getResourceUrls</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    entityName</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    root</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  )</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HttpResourceUrls</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    let</span><span style="color:#FFB871;--shiki-light:#986801"> resourceUrls</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.knownHttpResourceUrls[</span><span style="color:#FFB871;--shiki-light:#986801">entityName</span><span style="color:#FFDCBE;--shiki-light:#016A97">];</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    if</span><span style="color:#FFDCBE;--shiki-light:#016A97"> (</span><span style="color:#FFACE6;--shiki-light:#A626A4">!</span><span style="color:#FFB871;--shiki-light:#986801">resourceUrls</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      const</span><span style="color:#FFB871;--shiki-light:#986801"> nRoot</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> normalizeRoot</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">root</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      const</span><span style="color:#FFB871;--shiki-light:#986801"> url</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`\${</span><span style="color:#FFB871;--shiki-light:#986801">nRoot</span><span style="color:#98C379;--shiki-light:#2F7D2E">}/\${</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#98C379;--shiki-light:#2F7D2E">.myPluralizer.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pluralize</span><span style="color:#98C379;--shiki-light:#2F7D2E">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">        entityName</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      )</span><span style="color:#98C379;--shiki-light:#2F7D2E">}/\`</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">toLowerCase</span><span style="color:#FFDCBE;--shiki-light:#016A97">();</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      resourceUrls</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        entityResourceUrl: </span><span style="color:#FFB871;--shiki-light:#986801">url</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        collectionResourceUrl: </span><span style="color:#FFB871;--shiki-light:#986801">url</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      };</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">registerHttpResourceUrls</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ [</span><span style="color:#FFB871;--shiki-light:#986801">entityName</span><span style="color:#FFDCBE;--shiki-light:#016A97">]: </span><span style="color:#FFB871;--shiki-light:#986801">resourceUrls</span><span style="color:#FFDCBE;--shiki-light:#016A97"> });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    }</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFB871;--shiki-light:#986801"> resourceUrls</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>أعد تعريف الـ provider الخاص بـ <code>HttpUrlGenerator</code> في <code>AppModule</code> الـ root الذي تستورد فيه <code>EntityDataModule.forRoot()</code>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ...</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ...</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    EntityDataModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">({}),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ...</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    { provide: </span><span style="color:#FFB871;--shiki-light:#986801">HttpUrlGenerator</span><span style="color:#ABB2BF;--shiki-light:#383A42">, useClass: </span><span style="color:#FFB871;--shiki-light:#986801">PluralHttpUrlGenerator</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppModule {}</span></span></code></pre>
<p>ولاختبار وحدة (unit test) الـ HTTP URL generator المخصص:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">PluralHttpUrlGenerator</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './plural-http-url-generator'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">DefaultPluralizer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">describe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'PluralHttpUrlGenerator'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  let</span><span style="color:#FFB871;--shiki-light:#986801"> generator</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> PluralHttpUrlGenerator</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  beforeEach</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    generator</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> PluralHttpUrlGenerator</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> DefaultPluralizer</span><span style="color:#ABB2BF;--shiki-light:#383A42">([]));</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should be created'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">generator</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBeTruthy</span><span style="color:#ABB2BF;--shiki-light:#383A42">();</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should pluralize entity resource URLs'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    let</span><span style="color:#FFB871;--shiki-light:#986801"> url</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> generator.</span><span style="color:#E06C75;--shiki-light:#8A5C00">entityResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'bar'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">'https://foo.com/api'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">url</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'https://foo.com/api/bars/'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should pluralize collection resource URLs'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> url</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> generator.</span><span style="color:#E06C75;--shiki-light:#8A5C00">collectionResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      'bar'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      'https://foo.com/api'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">url</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'https://foo.com/api/bars/'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should cache results (needed for 100% branch coverage)'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> url</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> generator.</span><span style="color:#E06C75;--shiki-light:#8A5C00">entityResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      'bar'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      'https://foo.com/api'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> cachedUrl</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> generator.</span><span style="color:#E06C75;--shiki-light:#8A5C00">entityResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      'bar'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      'https://foo.com/api'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">cachedUrl</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">url</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h2 id="serialization-with-back-end" data-id="serialization-with-back-end">الـ serialization مع الـ backend</h2>
<p>كثيرًا ما لا يطابق شكل بيانات JSON المنتقلة عبر الشبكة من الخادم وإليه
شكل نموذج (أو نماذج) الـ entities في تطبيق العميل.
وقد تحتاج إلى دوال (functions) تحويل <em>serialization/deserialization</em>
لمطابقة بيانات الـ entities في العميل مع الصيغ التي تتوقعها الـ web APIs.</p><p>لا توجد أي إمكانات لذلك داخل <code>NgRx Data</code> نفسه، مع أن
هذا <a href="guide/data/limitations#serialization">قيد</a> قد نعالجه في إصدار مستقبلي.</p><p>أحد الخيارات في الوقت الحالي أن تكتب دوال serialization كهذه
وتحقنها في سلسلة معالجة <code>HttpClient</code> عبر <a href="https://angular.dev/guide/http/interceptors" dir="ltr"><code>HttpClient</code> interceptors</a>.</p>`;export{s as default};
