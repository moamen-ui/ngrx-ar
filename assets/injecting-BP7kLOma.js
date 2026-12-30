const s=`---
undefined
---

<h1 id="using-dependency-injection" data-id="using-dependency-injection">استخدام الـ Dependency Injection</h1>
<h2 id="injecting-reducers" data-id="injecting-reducers">حقن الـ Reducers</h2>
<p>لحقن الـ root reducers في تطبيقك، استخدم <code>InjectionToken</code> و<code>Provider</code> لتسجيل الـ reducers عبر الـ dependency injection.</p><ngrx-code-example header="app.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">NgModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">inject</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">InjectionToken</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">StoreModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">ActionReducerMap</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">SomeService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './some.service'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> fromRoot</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './reducers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> REDUCER_TOKEN</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#FFB871;--shiki-light:#986801"> InjectionToken</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  ActionReducerMap</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span><span style="color:#ABB2BF;--shiki-light:#383A42">fromRoot.State</span><span style="color:#FFACE6;--shiki-light:#A626A4">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">></span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Registered Reducers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  factory</span><span style="color:#ABB2BF;--shiki-light:#383A42">: () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> serv</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">SomeService</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // return reducers synchronously</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> serv.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getReducers</span><span style="color:#ABB2BF;--shiki-light:#383A42">();</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">REDUCER_TOKEN</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppModule {}</span></span></code></pre>
</ngrx-code-example>

<p>وتُحقن الـ reducers أيضًا عند تركيب الحالة (state) عبر الـ feature modules.</p><ngrx-code-example header="feature.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">NgModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">InjectionToken</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">StoreModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">ActionReducerMap</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> fromFeature</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './reducers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> FEATURE_REDUCER_TOKEN</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#FFB871;--shiki-light:#986801"> InjectionToken</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  ActionReducerMap</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span><span style="color:#ABB2BF;--shiki-light:#383A42">fromFeature.State</span><span style="color:#FFACE6;--shiki-light:#A626A4">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">></span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Feature Reducers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> function</span><span style="color:#E06C75;--shiki-light:#8A5C00"> getReducers</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActionReducerMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">fromFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">State</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // map of reducers</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {};</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      fromFeature.featureKey,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      FEATURE_REDUCER_TOKEN</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      provide: </span><span style="color:#FFB871;--shiki-light:#986801">FEATURE_REDUCER_TOKEN</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      useFactory: </span><span style="color:#FFB871;--shiki-light:#986801">getReducers</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> FeatureModule {}</span></span></code></pre>
</ngrx-code-example>

<h2 id="injecting-meta-reducers" data-id="injecting-meta-reducers">حقن الـ Meta-Reducers</h2>
<p>لحقن الـ meta reducers من نوع 'middleware'، استخدم الـ injection token المسمّى <code>META_REDUCERS</code> المُصدَّر في
الـ Store API و<code>Provider</code> لتسجيل الـ meta reducers عبر الـ dependency
injection.</p><ngrx-code-example header="app.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  ActionReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  MetaReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  META_REDUCERS</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">SomeService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './some.service'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> fromRoot</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './reducers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> function</span><span style="color:#E06C75;--shiki-light:#8A5C00"> metaReducerFactory</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MetaReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">fromRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">State</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (reducer</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActionReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">any</span><span style="color:#ABB2BF;--shiki-light:#383A42">>) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> (state, action) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'state'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'action'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> reducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  };</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      provide: </span><span style="color:#FFB871;--shiki-light:#986801">META_REDUCERS</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      deps: [</span><span style="color:#FFB871;--shiki-light:#986801">SomeService</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      useFactory: </span><span style="color:#FFB871;--shiki-light:#986801">metaReducerFactory</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      multi: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppModule {}</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="inform">

<p>يجب الانتباه جيدًا إلى استخدام الخاصية (property) <code>multi</code>
في الـ provider هنا للـ <code>META_REDUCERS</code>. فبما أن هذا الـ injection token قد تستخدمه
مكتبات كثيرة في الوقت نفسه، فإن تحديد <code>multi: true</code> أمر حاسم لضمان تطبيق كل
الـ meta reducers الخاصة بالمكتبات على أي مشروع يستهلك عدة مكتبات من NgRx
لها meta reducers مسجّلة.</p></ngrx-docs-alert>

<h2 id="injecting-feature-config" data-id="injecting-feature-config">حقن إعدادات الـ Feature</h2>
<p>لحقن إعدادات الـ feature store في الـ module لديك، استخدم <code>InjectionToken</code> و<code>Provider</code> لتسجيل كائن (object) إعدادات الـ feature عبر الـ dependency injection.</p><ngrx-code-example header="feature.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">NgModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">InjectionToken</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">StoreModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">StoreConfig</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">SomeService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './some.service'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> fromFeature</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './reducers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> FEATURE_CONFIG_TOKEN</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#FFB871;--shiki-light:#986801"> InjectionToken</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  StoreConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span><span style="color:#ABB2BF;--shiki-light:#383A42">fromFeature.State</span><span style="color:#FFACE6;--shiki-light:#A626A4">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">></span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Feature Config'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> function</span><span style="color:#E06C75;--shiki-light:#8A5C00"> getConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  someService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> SomeService</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> StoreConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">fromFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">State</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // return the config synchronously.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    initialState: someService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getInitialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(),</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    metaReducers: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      fromFeature.</span><span style="color:#E06C75;--shiki-light:#8A5C00">loggerFactory</span><span style="color:#ABB2BF;--shiki-light:#383A42">(someService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">loggerConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42">()),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  };</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      fromFeature.featureKey,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      fromFeature.reducers,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      FEATURE_CONFIG_TOKEN</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      provide: </span><span style="color:#FFB871;--shiki-light:#986801">FEATURE_CONFIG_TOKEN</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      deps: [</span><span style="color:#FFB871;--shiki-light:#986801">SomeService</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      useFactory: </span><span style="color:#FFB871;--shiki-light:#986801">getConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> FeatureModule {}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
