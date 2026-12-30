const s=`---
undefined
---

<h1 id="ngrx-store-devtools" data-id="ngrx-store-devtools"><bdi dir="ltr">@ngrx/store-devtools</bdi></h1>
<p>يوفّر Store Devtools أدوات للمطوّرين والـ instrumentation الخاصة بـ <a href="guide/store" dir="ltr">Store</a>.</p><h2 id="installation" data-id="installation">التثبيت</h2>
<p>تجد تعليمات التثبيت التفصيلية في صفحة <a href="guide/store-devtools/install">التثبيت</a>.</p><h2 id="setup" data-id="setup">الإعداد</h2>
<p>الـ instrumentation مع إضافة Chrome / Firefox</p><ol>
<li><p>نزّل <a href="https://github.com/reduxjs/redux-devtools/">إضافة Redux Devtools</a></p></li>
<li><p>مرّر <code>provideStoreDevtools</code> إلى إعدادات التطبيق (application config):</p></li>
</ol>
<ngrx-code-example header="main.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">isDevMode</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">bootstrapApplication</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/platform-browser'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideStoreDevtools</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store-devtools'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">AppComponent</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './app.component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">bootstrapApplication</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">AppComponent</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideStoreDevtools</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      maxAge: </span><span style="color:#FFB871;--shiki-light:#986801">25</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Retains last 25 states</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      logOnly: </span><span style="color:#FFACE6;--shiki-light:#A626A4">!</span><span style="color:#E06C75;--shiki-light:#8A5C00">isDevMode</span><span style="color:#ABB2BF;--shiki-light:#383A42">(), </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Restrict extension to log-only mode</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      autoPause: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Pauses recording actions and state changes when the extension window is not open</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      trace: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">//  If set to true, will include stack trace for every dispatched action, so you can see it in trace tab jumping directly to that part of code</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      traceLimit: </span><span style="color:#FFB871;--shiki-light:#986801">75</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// maximum stack trace frames to be stored (in case trace option was provided as true)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      connectInZone: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// If set to true, the connection is established within the Angular zone</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<blockquote>
<p>لمزيد من خيارات الإضافة وشرحها، راجع <a href="https://github.com/reduxjs/redux-devtools#documentation">توثيق Redux Devtools</a></p></blockquote>
`;export{s as default};
