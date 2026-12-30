const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entitycollectionservice" data-id="entitycollectionservice">EntityCollectionService</h1>
<p>الـ <strong><code>EntityCollectionService</code></strong> هو facade فوق الـ <strong>dispatcher</strong> والـ <strong>selectors$</strong> في NgRx Data، ويدير الـ entity collection الخاص بالنوع <code>T</code> والمخزّن في الـ cache داخل الـ <em>NgRx store</em>.</p><p>يوفّر الـ <strong><em>dispatcher</em></strong> دوال (functions) <strong>command</strong> تعمل dispatch لـ <a href="guide/data/entity-actions" dir="ltr"><em>entity actions</em></a> إلى الـ <em>NgRx store</em>.
تحدّث هذه الـ commands الـ entity collection مباشرة، أو تطلق طلبات (requests) HTTP إلى الخادم (server). وحين يستجيب الخادم، تعمل مكتبة NgRx Data dispatch لـ actions جديدة تحمل بيانات الاستجابة (response)، وتحدّث هذه الـ actions الـ entity collection.</p><p>تسرد الواجهة (interface) <code>EntityCommands</code> جميع الـ commands وما تفعله.</p><p>يستدعي تطبيقك دوال الـ command هذه لتحديث
الـ <em>cached entity collection</em> في الـ <em>NgRx store</em>.</p><p>أما الـ <strong><em>selectors$</em></strong> فهي خصائص (properties) تُرجع <em>selector observables</em>.
يراقب كل <em>observable</em> تغييرًا محددًا في الـ entity collection المخزّن في الـ cache، ويُصدر القيمة المتغيّرة.</p><p>تسرد الواجهة <code>EntitySelectors$</code> جميع خصائص الـ <em>selector observable</em> المعرّفة مسبقًا،
وتشرح أي خصائص في الـ entity collection تراقبها.</p><p>يعمل تطبيقك subscribe في الـ <em>selector observables</em>
لمعالجة الـ entities في الـ entity collection وعرضها.</p><h2 id="examples-from-the-demo-app" data-id="examples-from-the-demo-app">أمثلة من التطبيق التجريبي</h2>
<p>فيما يلي مقتطفات مبسّطة من <code>HeroesComponent</code> في التطبيق التجريبي، تُظهر الـ component وهو يستدعي <em>دوال (functions) الـ command</em> ويعمل subscribe في الـ <em>selector observables</em>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">constructor</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">EntityCollectionServiceFactory</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#FFB871;--shiki-light:#986801">EntityCollectionServiceFactory</span><span style="color:#ABB2BF;--shiki-light:#383A42">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> EntityCollectionServiceFactory.</span><span style="color:#E06C75;--shiki-light:#8A5C00">create</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.filteredHeroes$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService.filteredEntities$;</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.loading$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService.loading$;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">getHeroes</span><span style="color:#ABB2BF;--shiki-light:#383A42">() { </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getAll</span><span style="color:#ABB2BF;--shiki-light:#383A42">(); }</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">add</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">) { </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">add</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">); }</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">deleteHero</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">) { </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">delete</span><span style="color:#ABB2BF;--shiki-light:#383A42">(hero.id); }</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">update</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">) { </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.heroService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">update</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">); }</span></span></code></pre>
<h3 id="create-the-entitycollectionservice-with-a-factory" data-id="create-the-entitycollectionservice-with-a-factory">إنشاء الـ <em>EntityCollectionService</em> بواسطة factory</h3>
<p>يحقن الـ component الـ <code>EntityCollectionServiceFactory</code> الخاص بـ NgRx Data،
ويُنشئ <code>EntityCollectionService</code> لـ entities من النوع <code>Hero</code>.</p><ngrx-docs-alert type="help">

<p>سنتعمّق في الـ factory <a href="#entitycollectionservicefactory">لاحقًا في هذا الدليل</a>.</p></ngrx-docs-alert>

<h3 id="create-the-entitycollectionservice-as-a-class" data-id="create-the-entitycollectionservice-as-a-class">إنشاء الـ <em>EntityCollectionService</em> كصنف</h3>
<p>بدلًا من ذلك، كان بإمكانك إنشاء <code>HeroEntityService</code> واحد في مكان آخر، ربما في <code>AppModule</code>، وحقنه في الـ constructor الخاص بالـ component.</p><p>هناك طريقتان أساسيتان لإنشاء صنف (class) الـ service.</p><ol>
<li>الاشتقاق من <code>EntityCollectionServiceBase<T></code></li>
<li>كتابة <code>HeroEntityService</code> يضم الـ API الذي تحتاجه فقط.</li>
</ol>
<p>عندما يشتق <code>HeroEntityService</code> من <code>EntityCollectionServiceBase<T></code>، يجب أن يحقن <code>EntityCollectionServiceFactory</code> في الـ constructor الخاص به.
توجد أمثلة على هذا الأسلوب في التطبيق التجريبي.</p><p>وعند تعريف <code>HeroEntityService</code> بـ API محدود،
يمكنك أيضًا حقن <code>EntityCollectionServiceFactory</code> مصدرًا للوظائف
التي تختار إتاحتها.</p><p>دع أسلوبك المفضّل واحتياجات التطبيق يحدّدان أي أسلوب إنشاء تختار.</p><h3 id="set-component-selector$-properties" data-id="set-component-selector$-properties">ضبط خصائص <code>selector$</code> في الـ component</h3>
<p>الخاصية <code>selector$</code> هي <em>observable</em> تُصدر قيمة عندما تتغير خاصية (property) <em>محددة</em> من الحالة (state).</p><ngrx-docs-alert type="help">

<p>يسمّي بعض المطوّرين هذه الخصائص <strong>state streams</strong>.</p></ngrx-docs-alert>

<p>يضم الـ component في المثال خاصيتين كهاتين تكشفان اثنين من الـ <em>selector observables</em> الخاصة بـ <code>EntityCollectionService</code>: <code>filteredEntities$</code> و<code>loading$</code>.</p><p>يُنتج الـ <em>observable</em> <code>filteredEntities$</code> مصفوفة (array) بالـ entities من النوع <code>Hero</code> المخزّنة حاليًا في الـ cache والتي تستوفي معايير التصفية التي يحدّدها المستخدم.
ويُنتج هذا الـ <em>observable</em> مصفوفة جديدة من الـ heroes إذا غيّر المستخدم
معايير التصفية، أو إذا غيّر أي action الـ heroes في الـ collection المخزّن في الـ cache.</p><p>يُنتج الـ <em>observable</em> <code>loading$</code> القيمة <code>true</code> طوال انتظار
<a href="guide/data/entity-dataservice">الـ data service</a> للـ heroes من الخادم (server)،
ويُنتج <code>false</code> عندما يستجيب الخادم.
يعمل التطبيق التجريبي subscribe في <code>loading$</code> ليتمكن من تشغيل مؤشر التحميل المرئي وإيقافه.</p><ngrx-docs-alert type="help">

<p>تنتهي أسماء خصائص الـ selector هذه في الـ component وفي <code>EntityCollectionService</code> بالرمز <code>'$'</code>، وهو اصطلاح شائع للخاصية التي تُرجع <code>Observable</code>.
وتتبع جميع خصائص الـ <em>selector observable</em> في <code>EntityCollectionService</code> هذا الاصطلاح.</p></ngrx-docs-alert>

<h4 id="the-selector-observable-versus-the-selector-function" data-id="the-selector-observable-versus-the-selector-function">الـ <em>selector observable</em> مقابل دالة الـ <em>selector</em></h4>
<p>يختلف الـ observable <code>selector$</code> (المنتهي بالرمز <code>'$'</code>) عن
دالة <code>selector</code> المشابهة له في الاسم والوثيقة الصلة به (بلا اللاحقة <code>'$'</code>).</p><p>الـ <code>selector</code> دالة (function) <em>تختار</em> state slice من الـ entity collection.
أما الـ observable <code>selector$</code> فيُصدر هذا الـ state slice عندما تتغير الحالة (state).</p><p>ينشئ NgRx Data الـ observable <code>selector$</code> بتمرير دالة الـ <em>selector</em> إلى الـ operator <code>select</code> في NgRx ثم استدعاء pipe على الـ NgRx store، كما في المثال التالي:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">loading$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectLoading</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<h4 id="using-selectors$" data-id="using-selectors$">استخدام الـ <em>selectors$</em></h4>
<p>لا يعمل صنف (class) الـ component subscribe في خصائص (properties) <code>selector$</code> هذه، لكن الـ template الخاص بالـ component يفعل ذلك.</p><p>يرتبط الـ template بها ويمرّر الـ <em>observables</em> الخاصة بها إلى <code>AsyncPipe</code> في Angular، الذي يعمل subscribe فيها.
فيما يلي مقتطف من الربط (binding) الخاص بـ <code>filteredHeroes$</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">div</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngIf</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"filteredHeroes$ | async as heroes"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>...&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">div</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<h3 id="call-command-methods" data-id="call-command-methods">استدعاء دوال الـ <em>command</em></h3>
<p>تفوّض معظم دوال (functions) <code>HeroesComponent</code> إلى دوال الـ command في <code>EntityCollectionService</code> مثل <code>getAll()</code> و<code>add()</code>.</p><p>هناك نوعان من الـ commands:</p><ol>
<li>commands تطلق طلبات (requests) إلى الخادم (server).</li>
<li>commands تعمل على الـ cache فقط وتحدّث الـ entity collection المخزّن.</li>
</ol>
<p>الـ commands الخاصة بالخادم أفعال بسيطة مثل "add" و"getAll".
وهي تعمل dispatch لـ actions تطلق طلبات غير متزامنة (asynchronous) إلى خادم بعيد.</p><p>أما دوال الـ commands التي تعمل على الـ cache فقط فأفعال أطول مثل "addManyToCache" و"removeOneFromCache"،
وتحتوي أسماؤها جميعًا على كلمة "cache".
وهي تحدّث الـ collection المخزّن فورًا، أي بشكل متزامن (synchronous).</p><ngrx-docs-alert type="help">

<p>تستدعي معظم التطبيقات الـ commands الخاصة بالخادم لأنها تريد الاستعلام عن بيانات الـ entity وحفظها.</p><p>ونادرًا ما تستدعي التطبيقات الـ commands التي تعمل على الـ cache فقط، لأن التحديثات المباشرة على الـ entity collection
تضيع عند إغلاق التطبيق.</p></ngrx-docs-alert>

<p>تأخذ كثير من دوال الـ command في <code>EntityCollectionService</code> قيمة (value).
وهذه القيمة لها نوع (type) محدد، وغالبًا <code>Hero</code>، فلا تقع في خطأ تمرير قيمة من نوع خاطئ.</p><p>داخليًا، تنشئ دالة الـ entity service
<a href="guide/data/entity-actions" dir="ltr"><em>entity action</em></a> تقابل الغرض من الدالة. ويكون الـ <em>payload</em> الخاص بالـ action إما القيمة الممرّرة إلى الدالة وإما مشتقًا مناسبًا منها.</p><p>الـ <em>immutability</em> مبدأ أساسي في <em>نمط redux</em>.
تأخذ عدة دوال command وسيطًا (argument) من نوع entity مثل <code>Hero</code>.
ويجب ألّا يكون وسيط الـ entity <strong>كائنًا (object) من نوع entity مخزّنًا في الـ cache</strong> أبدًا.
يمكن أن يكون <em>نسخة</em> من كائن entity المخزّن في الـ cache، وغالبًا ما يكون كذلك.
ويستدعي التطبيق التجريبي هذه الدوال دائمًا بنسخ من بيانات الـ entity.</p><p>تُرجع جميع <em>دوال الـ command</em> القيمة <code>void</code> أو <code>Observable</code>.
ومن المبادئ الأساسية في <em>نمط redux</em> أن الـ <em>commands</em> لا تُرجع قيمة أبدًا؛ فهي <em>تفعل أشياء</em> لها side effects فحسب.
ولذلك لا يُعمل dispatch للـ action إلا عند استدعاء الـ command،
ولن يؤدي عمل subscribe مرة أخرى في الـ <code>Observable</code> الذي تُرجعه الـ command إلى
عمل dispatch لـ action آخر.</p><p>بدلًا من انتظار نتيجة من الـ command،
اعمل subscribe في خاصية (property) <em>selector$</em> تعكس
آثار الـ command. فإذا فعلت الـ command شيئًا يهمّك، فينبغي أن تخبرك خاصية <em>selector$</em> بذلك.</p><h2 id="entitycollectionservicefactory" data-id="entitycollectionservicefactory"><em>EntityCollectionServiceFactory</em></h2>
<p>تُنتج الدالة (function) <code>create<T>()</code> في <code>EntityCollectionServiceFactory</code> الخاص بـ NgRx Data نسخة جديدة
من الصنف (class) <code>EntityCollectionServiceBase<T></code> الذي يطبّق الواجهة (interface) <code>EntityCollectionService</code> لنوع الـ entity <code>T</code>.</p>`;export{e as default};
