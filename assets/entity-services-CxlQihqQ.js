const s=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entityservices" data-id="entityservices">الـ EntityServices</h1>
<p><code>EntityServices</code> هي facade فوق خدمات NgRx Data والـ <code>EntityCache</code> الخاص بـ NgRx Data.</p><h2 id="registry-of-entitycollectionservices" data-id="registry-of-entitycollectionservices">سجل الـ <em>EntityCollectionServices</em></h2>
<p>هي في الأساس سجل لـ <a href="guide/data/entity-collection-service" dir="ltr">EntityCollectionServices</a>.</p><p>استدعِ <code>EntityServices.getEntityCollectionService(entityName)</code> للحصول على الـ singleton من <code>EntityCollectionService</code> لنوع (type) الـ entity ذاك.</p><p>هذا component يفعل ذلك.</p><ngrx-code-example header="heroes-component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">EntityCollectionService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">EntityServices</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> HeroesComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  heroesService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(entityServices</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityServices</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroesService </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> entityServices.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getEntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>إذا لم يكن الـ <code>EntityCollectionService</code> موجودًا بعد، ينشئ <code>EntityServices</code> نسخة افتراضية من ذلك الـ service
ويسجّل تلك النسخة للرجوع إليها لاحقًا.</p><h2 id="create-a-custom-entitycollectionservice" data-id="create-a-custom-entitycollectionservice">إنشاء <em>EntityCollectionService</em> مخصص</h2>
<p>ستنشئ في كثير من الأحيان أصنافًا (classes) مخصصة من <code>EntityCollectionService</code> بقدرات إضافية وأعضاء مساعدة،
كما هو موضّح في دليل <a href="guide/data/entity-collection-service" dir="ltr">EntityCollectionService</a>.</p><p>إليك مثالًا.</p><ngrx-code-example header="heroes.service.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Injectable</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  EntityCollectionServiceBase</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  EntityCollectionServiceElementsFactory</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> HeroesService </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> EntityCollectionServiceBase&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    elementsFactory</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityCollectionServiceElementsFactory</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">elementsFactory</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... your special sauce here</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>بالطبع عليك توفير الـ service المخصص قبل استخدامه، وعادةً يكون ذلك في <code>NgModule</code> الخاص بـ Angular.</p><ngrx-code-example header="heroes.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">...</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">HeroesService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './heroes.service'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  declarations: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">HeroesService</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> HeroesModule {}</span></span></code></pre>
</ngrx-code-example>

<p>يستخدم المثال البديل التالي <strong>الأسلوب المفضّل <code>Injectable()</code> القابل للـ tree-shaking</strong>
لتوفير الـ service في الـ root module.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ providedIn: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'root'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> HeroesService </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> EntityCollectionServiceBase&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>يمكنك حقن ذلك الـ service المخصص مباشرةً في الـ component.</p><ngrx-code-example header="heroes.component.ts (v2)">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> HeroesComponent {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  heroes$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">[]>;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loading$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">boolean</span><span style="color:#FFDCBE;--shiki-light:#016A97">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">public</span><span style="color:#FFDCBE;--shiki-light:#016A97"> heroesService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HeroesService</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroes$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroesService.entities$;</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.loading$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroesService.loading$;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>لا جديد حتى الآن.
لكننا نريد أن نتمكن من الحصول على <code>HeroesService</code> من <code>EntityServices.getEntityCollectionService()</code>
تمامًا كما نحصل على الـ collection services الافتراضية.</p><p>وسيؤتي هذا الاتساق ثماره عندما يحتوي التطبيق على الكثير من الـ collection services.</p><h2 id="register-the-custom-entitycollectionservice" data-id="register-the-custom-entitycollectionservice">تسجيل <em>EntityCollectionService</em> المخصص</h2>
<p>عندما تسجّل نسخة من <code>EntityCollectionService</code> مخصص لدى <code>EntityServices</code>، فإن أي جهة أخرى
تستدعي <code>EntityServices.getEntityCollectionService()</code> تحصل على نسخة الـ service المخصص تلك.</p><p>ستحتاج إلى فعل ذلك قبل أن يحاول أي شيء الحصول عليه عبر <code>EntityServices</code>.</p><p>أحد الحلول أن تحقن الـ collection services المخصصة في الـ constructor الخاص بالـ module الذي يوفّرها،
وتسجّلها هناك.</p><p>يوضّح المثال التالي ذلك.</p><ngrx-code-example header="app.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppModule {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // Inject the service to ensure it registers with EntityServices</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    entityServices</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityServices</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // custom collection services</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    hs</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HeroesService</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    vs</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> VillainsService</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    ){</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    entityServices.</span><span style="color:#E06C75;--shiki-light:#8A5C00">registerEntityCollectionServices</span><span style="color:#FFDCBE;--shiki-light:#016A97">([</span><span style="color:#FFB871;--shiki-light:#986801">hs</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">vs</span><span style="color:#FFDCBE;--shiki-light:#016A97">]);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="sub-class-entityservices-for-application-class-convenience" data-id="sub-class-entityservices-for-application-class-convenience">إنشاء صنف فرعي من <em>EntityServices</em> لتسهيل العمل في التطبيق</h2>
<p>حل آخر مفيد هو إنشاء صنف (class) فرعي من <code>EntityServices</code>
يحقن الـ collection services المخصصة
ويضيف أعضاء مساعدة خاصة بتطبيقك.</p><p>يوضّح <code>AppEntityServices</code> التالي ذلك.</p><ngrx-code-example header="app-entity-services.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Injectable</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  EntityServicesBase</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  EntityServicesElements</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">SideKick</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">HeroService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">VillainService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../services'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppEntityServices </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> EntityServicesBase {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    elements</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityServicesElements</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Inject custom services, register them with the EntityServices, and expose in API.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> heroesService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HeroesService</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> villainsService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> VillainsService</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">elements</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">registerEntityCollectionServices</span><span style="color:#FFDCBE;--shiki-light:#016A97">([</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      heroesService</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      villainsService</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    ]);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /** get the (default) SideKicks service */</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  get</span><span style="color:#E06C75;--shiki-light:#8A5C00"> sideKicksService</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getEntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">SideKick</span><span style="color:#FFDCBE;--shiki-light:#016A97">>(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'SideKick'</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>يحقن <code>AppEntityService</code> أولًا الـ helper المسمّى <code>EntityServicesElements</code> ويمرّره مباشرةً إلى الـ constructor الخاص بالصنف الأساسي.
تضم هذه "العناصر" كل ما يحتاجه الصنف الأساسي لإنشاء وإدارة الـ entities التي وصفتها في الـ metadata.</p><p>ثم يحقن الـ collection services المخصصة لديك، وهما <code>HeroesService</code> و<code>VillainsService</code>،
ويعرضهما مباشرةً للمستهلكين كخصائص (properties) مساعدة للوصول إلى تلك الـ services.</p><p>في هذا المثال لا نحتاج إلى collection service مخصص للـ entity <code>SideKick</code>.
فالـ service الافتراضي يكفي.</p><p>ومع ذلك نضيف خاصية <code>sideKicksService</code> تحصل على service افتراضي لـ <code>SideKick</code> أو تنشئه.
سيجد المستهلكون هذا أسهل اكتشافًا وأيسر استدعاءً من <code>getEntityCollectionService()</code>.</p><p>وبالطبع تظل أعضاء الصنف الأساسي <code>EntityServices</code>، مثل <code>getEntityCollectionService()</code> و<code>entityCache$</code>
و<code>registerEntityCollectionService()</code>، متاحة جميعها.</p><p>بعد ذلك وفّر <code>AppEntityServices</code> في <code>NgModule</code> الخاص بـ Angular بوصفه نفسه (<code>AppEntityServices</code>)
وبوصفه alias لـ <code>EntityServices</code>.</p><p>بهذه الطريقة يشير أي صنف في التطبيق إلى نسخة الـ service <code>AppEntityServices</code> نفسها،
سواء حقن <code>AppEntityServices</code> أو <code>EntityServices</code>.</p><p>شاهد ذلك هنا في التطبيق التجريبي.</p><ngrx-code-example header="store/entity/entity-module">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [ </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42"> ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    AppEntityServices</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    { provide: </span><span style="color:#FFB871;--shiki-light:#986801">EntityServices</span><span style="color:#ABB2BF;--shiki-light:#383A42">, useExisting: </span><span style="color:#FFB871;--shiki-light:#986801">AppEntityServices</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> EntityStoreModule { </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFDCBE;--shiki-light:#016A97"> }</span></span></code></pre>
</ngrx-code-example>

<h2 id="access-multiple-entitycollectionservices" data-id="access-multiple-entitycollectionservices">الوصول إلى عدة <em>EntityCollectionServices</em></h2>
<p>قد يحتاج الـ component المعقد إلى الوصول إلى عدة entity collections.
يجعل سجل <code>EntityServices</code> ذلك سهلًا،
حتى عندما تكون الـ <code>EntityCollectionServices</code> مخصصة لكل نوع (type) من الـ entity.</p><p>ستحتاج فقط إلى <strong>معامل (parameter) واحد محقون في الـ constructor</strong>، وهو <code>EntityServices</code>.</p><ngrx-code-example header="character-container.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">EntityCollectionService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">EntityServices</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">SideKick</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">HeroService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">VillainService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../services'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> CharacterContainerComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  heroesService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HeroService</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  sideKicksService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">SideKick</span><span style="color:#FFDCBE;--shiki-light:#016A97">>;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  villainService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> VillainService</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  heroes$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">>;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  ...</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(entityServices</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityServices</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroesService </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> entityServices.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getEntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.sidekicksService </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> entityServices.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getEntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'SideKick'</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.villainService </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> entityServices.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getEntityCollectionService</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Villain'</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroes$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroesService.entities$;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>صنف (class) فرعي من <code>EntityServices</code> خاص بالتطبيق، مثل <code>AppEntityServices</code> أعلاه،
يجعل هذا أجمل قليلًا.</p><ngrx-code-example header="character-container.component.ts (with AppEntityServices)">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">AppEntityServices</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../services'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> CharacterContainerComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  heroes$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">>;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  ...</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> appEntityServices</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> AppEntityServices</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.heroes$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> appEntityServices.heroesService.entities$;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
