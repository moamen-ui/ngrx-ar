const s=`---
undefined
---

<h1 id="action-groups" data-id="action-groups">Action Groups</h1>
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

<p>تنشئ الدالة (function) <code>createActionGroup</code> مجموعة من الـ action creators لها المصدر نفسه.
وتستقبل مصدر الـ action group وقاموسًا للأحداث (events) كوسائط (arguments) للإدخال، حيث الحدث زوج مفتاح وقيمة: اسم الحدث والـ props الخاصة به.</p><ngrx-code-example header="products-page.actions.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createActionGroup</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">emptyProps</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">props</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> ProductsPageActions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createActionGroup</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  source: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Products Page'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  events: {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // defining an event without payload using the \`emptyProps\` function</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    Opened: </span><span style="color:#E06C75;--shiki-light:#8A5C00">emptyProps</span><span style="color:#ABB2BF;--shiki-light:#383A42">(),</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // defining an event with payload using the \`props\` function</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    'Pagination Changed'</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#E06C75;--shiki-light:#8A5C00">props</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ page</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42">; offset</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>(),</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // defining an event with payload using the props factory</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    'Query Changed'</span><span style="color:#ABB2BF;--shiki-light:#383A42">: (query</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({ </span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="help">

<p>تُستخدم الدالة <code>emptyProps</code> لتعريف action creator بلا payload داخل الـ action group.</p></ngrx-docs-alert>

<p>لو أنشأنا action creator جديدًا بالدالة <code>createAction</code> عن طريق نسخ السابق، ونسينا بالخطأ تغيير الـ type الخاص به، فسينجح التصريف (compilation).
أما مع الدالة <code>createActionGroup</code> فلن يحدث ذلك، لأننا سنحصل على خطأ في التصريف إذا تكرر الـ type نفسه في actions المجموعة الواحدة.</p><p>تُرجع الدالة <code>createActionGroup</code> قاموسًا من الـ action creators، يُكوَّن اسم كل منها بتحويل اسم الحدث إلى صيغة camel case، ويُكوَّن الـ type الخاص بالـ action بالنمط "[Source] Event Name".
كما لم تعد هناك حاجة إلى barrel files أو الاستيراد بأسماء محددة، لأن الـ action group يمكن استيراده مباشرة في ملف آخر.</p><ngrx-code-example header="products.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Component</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">inject</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">OnInit</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Store</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ProductsPageActions</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './products-page.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /* ... */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ProductsComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // action type: [Products Page] Opened</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(ProductsPageActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">opened</span><span style="color:#FFDCBE;--shiki-light:#016A97">());</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  onPaginationChange</span><span style="color:#FFDCBE;--shiki-light:#016A97">(page</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#FFDCBE;--shiki-light:#016A97">, offset</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // action type: [Products Page] Pagination Changed</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      ProductsPageActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">paginationChanged</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ </span><span style="color:#FFB871;--shiki-light:#986801">page</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">offset</span><span style="color:#FFDCBE;--shiki-light:#016A97"> })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  onQueryChange</span><span style="color:#FFDCBE;--shiki-light:#016A97">(query</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // action type: [Products Page] Query Changed</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(ProductsPageActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">queryChanged</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#FFDCBE;--shiki-light:#016A97">));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="alternative-way-of-defining-event-names" data-id="alternative-way-of-defining-event-names">طريقة بديلة لتعريف أسماء الأحداث</h2>
<p>في المثال السابق، عُرّفت أسماء الأحداث (events) بصيغة title case.
وفي هذه الحالة قد يصعب البحث عن الـ action creators غير المستخدمة، لأن أسماءها تُولَّد تلقائيًا بتحويل أسماء الأحداث إلى camel case.</p><p>تتيح الدالة <code>createActionGroup</code> تعريف أسماء الأحداث بصيغة camel case أيضًا، فتحمل الـ action creators الأسماء نفسها التي تحملها الأحداث.
وهذا يسهّل البحث عن مواضع استخدامها في الشيفرة.</p><ngrx-code-example header="products-api.actions.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createActionGroup</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">props</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Product</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './product.model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> ProductsApiActions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createActionGroup</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  source: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Products API'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  events: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    productsLoadedSuccess: </span><span style="color:#E06C75;--shiki-light:#8A5C00">props</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ products</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Product</span><span style="color:#ABB2BF;--shiki-light:#383A42">[] }>(),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    productsLoadedFailure: </span><span style="color:#E06C75;--shiki-light:#8A5C00">props</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ errorMsg</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>(),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// generated action creators:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  productsLoadedSuccess</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// type: "[Products API] productsLoadedSuccess"</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  productsLoadedFailure</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// type: "[Products API] productsLoadedFailure"</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFB871;--shiki-light:#986801"> ProductsApiActions</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span></code></pre>
</ngrx-code-example>

<h2 id="limitations" data-id="limitations">القيود</h2>
<p>يستخدم الـ action group أسماء الأحداث (events) لإنشاء خصائص (properties) داخل المجموعة تمثّل الـ action creators.
وأسماء الـ action creators مولَّدة، وهي صيغة camel case من أسماء الأحداث.
فمثلًا، إذا كان اسم الحدث <code>Query Changed</code> فسيكون اسم الـ action creator هو <code>queryChanged</code>.
ولذلك لا يمكن تعريف action creators تختلف أسماؤها عن أسماء أحداثها باستخدام الدالة <code>createActionGroup</code>.</p>`;export{s as default};
