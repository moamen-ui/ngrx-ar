const s=`---
undefined
---

<h1 id="configuration-options" data-id="configuration-options">خيارات الإعدادات</h1>
<ngrx-code-example header="RouterStore Config">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> StoreRouterConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  stateKey</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Selector</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">any</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#61AEEE;--shiki-light:#2B5DD7">RouterReducerState</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">T</span><span style="color:#ABB2BF;--shiki-light:#383A42">>>;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  serializer</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">args</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> any</span><span style="color:#ABB2BF;--shiki-light:#383A42">[]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> RouterStateSerializer</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  navigationActionTiming</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> NavigationActionTiming</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  routerState</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> RouterState</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<ul>
<li><code>stateKey</code>: اسم مفتاح (key) الـ reducer، وقيمته الافتراضية <code>router</code>. ويمكن أيضًا تمرير دالة (function) selector.</li>
<li><code>serializer</code>: طريقة عمل serialization للقطة (snapshot) الـ router. القيمة الافتراضية <code>MinimalRouterStateSerializer</code>. انظر <a href="#custom-router-state-serializer">تخصيص الـ serializer لحالة الـ router</a> لمزيد من المعلومات.</li>
<li><code>navigationActionTiming</code>: وقت عمل dispatch للـ <code>ROUTER_NAVIGATION</code>. القيمة الافتراضية <code>NavigationActionTiming.PreActivation</code>. انظر <a href="#navigation-action-timing">توقيت الـ action الخاص بالتنقل</a> لمزيد من المعلومات.</li>
<li><code>routerState</code>: اضبط هذه الخاصية (property) لتحديد الـ serializer الذي يُستخدم عند عدم تمرير واحد، ولتحديد الـ metadata الموجودة في الـ action الذي يُعمل له dispatch.</li>
</ul>
<h2 id="custom-router-state-serializer" data-id="custom-router-state-serializer">تخصيص الـ serializer لحالة الـ router</h2>
<p>في كل دورة تنقل، يُعمل dispatch لـ <code>RouterNavigationAction</code> ومعه لقطة (snapshot) من الحالة (state) في الـ payload الخاص به، وهي <code>RouterStateSnapshot</code>. و<code>RouterStateSnapshot</code> بنية كبيرة ومعقدة، تحتوي على معلومات كثيرة عن الحالة الحالية وعمّا يعرضه الـ router. وقد يسبب ذلك مشكلات في الأداء عند استخدامها مع Store Devtools. وفي معظم الحالات قد تحتاج إلى جزء واحد فقط من المعلومات الموجودة في <code>RouterStateSnapshot</code>. ولتقليص <code>RouterStateSnapshot</code> الذي يُمرَّر أثناء التنقل، توفّر serializer مخصصًا للقطة بحيث يُرجع فقط ما تحتاجه ليُضاف إلى الـ payload وإلى الـ store.</p><p>يجب أن ينفّذ الـ serializer المخصص الصنف المجرد (abstract class) <code>RouterStateSerializer</code>، وأن يُرجع لقطة لها واجهة (interface) تمتد من <code>BaseRouterStoreState</code>.</p><p>بعد ذلك توفّر الـ serializer عبر الإعدادات.</p><p><strong>في ملف ts الخاص بالـ serializer المخصص</strong></p><ngrx-code-example header="custom-route-serializer.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Params</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">RouterStateSnapshot</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/router'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">RouterStateSerializer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/router-store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> RouterStateUrl</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  url</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  params</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Params</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  queryParams</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Params</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> CustomSerializer</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> RouterStateSerializer&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">RouterStateUrl</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  serialize</span><span style="color:#FFDCBE;--shiki-light:#016A97">(routerState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> RouterStateSnapshot</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> RouterStateUrl</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    let</span><span style="color:#FFB871;--shiki-light:#986801"> route</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFDCBE;--shiki-light:#016A97"> routerState.root;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    while</span><span style="color:#FFDCBE;--shiki-light:#016A97"> (route.firstChild) {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      route</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFDCBE;--shiki-light:#016A97"> route.firstChild;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      url</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      root: { </span><span style="color:#FFB871;--shiki-light:#986801">queryParams</span><span style="color:#FFDCBE;--shiki-light:#016A97"> },</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    } </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFB871;--shiki-light:#986801"> routerState</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFDCBE;--shiki-light:#016A97"> { </span><span style="color:#FFB871;--shiki-light:#986801">params</span><span style="color:#FFDCBE;--shiki-light:#016A97"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFB871;--shiki-light:#986801"> route</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Only return an object including the URL, params and query params</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // instead of the entire snapshot</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFDCBE;--shiki-light:#016A97"> { </span><span style="color:#FFB871;--shiki-light:#986801">url</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">params</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">queryParams</span><span style="color:#FFDCBE;--shiki-light:#016A97"> };</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p><strong>في الـ root reducer</strong></p><ngrx-code-example header="index.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  router</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> RouterReducerState</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">any</span><span style="color:#ABB2BF;--shiki-light:#383A42">>;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> reducers</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActionReducerMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">State</span><span style="color:#ABB2BF;--shiki-light:#383A42">> </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  router: </span><span style="color:#FFB871;--shiki-light:#986801">routerReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<p><strong>في إعدادات التطبيق</strong></p><ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ApplicationConfig</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideRouter</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/router'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  provideRouterStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  routerReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/router-store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">AppComponent</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './app.component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">CustomSerializer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './custom-serializer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> appConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ApplicationConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideRouter</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // routes</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ]),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      router: </span><span style="color:#FFB871;--shiki-light:#986801">routerReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideRouterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      serializer: </span><span style="color:#FFB871;--shiki-light:#986801">CustomSerializer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<h2 id="navigation-action-timing" data-id="navigation-action-timing">توقيت الـ action الخاص بالتنقل</h2>
<p>يُعمل dispatch للـ <code>ROUTER_NAVIGATION</code> افتراضيًا قبل تشغيل أي guards أو resolvers. وقد لا يكون ذلك مناسبًا دائمًا، مثلًا إذا كنت تعتمد على عمل dispatch للـ action بعد نجاح تشغيل الـ guards والـ resolvers، وعندما سيُفعَّل الـ route الجديد. ويمكنك تغيير توقيت الـ dispatch بتمرير الإعداد المناسب:</p><ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">provideRouterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  navigationActionTiming: NavigationActionTiming.PostActivation,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h2 id="router-state-snapshot" data-id="router-state-snapshot">لقطة حالة الـ router</h2>
<p>تحدد هذه الخاصية (property) الـ serializer الذي يُستخدم مع الـ router. وإذا وُفّر serializer مخصص فسيُستخدم هو. كما تحدد <code>routerState</code> الـ metadata في الـ action الصادر عن <code>@ngrx/router-store</code> عند عمل dispatch له.</p><h3 id="routerstate.minimal" data-id="routerstate.minimal">RouterState.Minimal</h3>
<p>يستخدم <code>RouterState.Minimal</code> الـ serializer المسمّى <code>MinimalRouterStateSerializer</code> لعمل serialization لـ <code>RouterState</code> و<code>RouterEvent</code> الخاصين بـ Angular Router.</p><p>الفرق بين <code>FullRouterStateSerializer</code> و<code>MinimalRouterStateSerializer</code> أن هذا الـ serializer serializable بالكامل. ولجعل الحالة (state) والـ actions serializable، تُتجاهل الخصائص <code>paramMap</code> و<code>queryParamMap</code> و<code>component</code>.</p><ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">provideRouterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  routerState: RouterState.Minimal,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="routerstate.full" data-id="routerstate.full">RouterState.Full</h3>
<p>عندما تُضبط هذه الخاصية (property) على <code>RouterState.Full</code>، يستخدم <code>@ngrx/router-store</code> الـ serializer المسمّى <code>FullRouterStateSerializer</code> لعمل serialization لحدث (event) الـ router في Angular.</p><p>تحتوي الـ metadata في الـ action على حدث الـ router في Angular، مثل <code>NavigationStart</code> و<code>RoutesRecognized</code>.</p><ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">provideRouterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  routerState: RouterState.Full,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="inform">

<p>لا يمكن استخدام <code>FullRouterStateSerializer</code> عند تفعيل <a href="guide/store/configuration/runtime-checks">فحوصات serializability في runtime checks</a>.
وعند تفعيل هذه الفحوصات <strong>يجب</strong> استخدام <code>MinimalRouterStateSerializer</code>.</p></ngrx-docs-alert>
`;export{s as default};
