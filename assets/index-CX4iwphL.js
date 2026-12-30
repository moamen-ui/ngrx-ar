const s=`---
undefined
---

<h1 id="ngrx-router-store" data-id="ngrx-router-store"><bdi dir="ltr">@ngrx/router-store</bdi></h1>
<p>ربط (bindings) لتوصيل Angular Router بـ <a href="guide/store" dir="ltr">Store</a>. وفي كل دورة تنقل للـ router يُعمل dispatch لعدة <a href="guide/router-store/actions" dir="ltr">actions</a> تتيح لك الاستماع إلى التغيّرات في حالة (state) الـ router. ويمكنك بعد ذلك اختيار بيانات من حالة الـ router لتوفير معلومات إضافية لتطبيقك.</p><h2 id="installation" data-id="installation">التثبيت</h2>
<p>تجد تعليمات التثبيت التفصيلية في صفحة <a href="guide/router-store/install">التثبيت</a>.</p><h2 id="setup" data-id="setup">الإعداد</h2>
<ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ApplicationConfig</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideRouter</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/router'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  provideRouterStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  routerReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/router-store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> appConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ApplicationConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideRouter</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // routes</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ]),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      router: </span><span style="color:#FFB871;--shiki-light:#986801">routerReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideRouterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="help">

<p>يتوفر مثال على إعداد <code>@ngrx/router-store</code> في التطبيقات القائمة على الـ modules عبر <a href="https://v17.ngrx.io/guide/router-store#setup">الرابط التالي</a>.</p></ngrx-docs-alert>
`;export{s as default};
