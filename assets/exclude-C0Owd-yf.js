const s=`---
undefined
---

<h1 id="excluding-store-devtools-in-production" data-id="excluding-store-devtools-in-production">استبعاد Store Devtools من بيئة الإنتاج</h1>
<p>لمنع تضمين Store Devtools في الـ bundle الخاص بك، يمكنك استبعاده من عملية البناء.</p><h2 id="step-1-put-store-devtools-in-environment.ts" data-id="step-1-put-store-devtools-in-environment.ts">الخطوة 1: ضع Store Devtools في <code>environment.ts</code></h2>
<p>لاستبعاد الـ DevTools، ضع <code>@ngrx/store-devtools</code> في ملف <code>environment.ts</code>، الذي يُستبدل به الملف <code>environment.prod.ts</code>.</p><ngrx-docs-alert type="help">

<p>إذا لم تكن ملفات البيئة (environment) موجودة في مشروعك، فيمكنك إنشاؤها بالأمر <code>ng generate environments</code>.</p></ngrx-docs-alert>

<p>لنفترض المثال التالي:</p><ngrx-code-example header="environments/environment.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideStoreDevtools</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store-devtools'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> environment</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  production: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideStoreDevtools</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ maxAge: </span><span style="color:#FFB871;--shiki-light:#986801">25</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<h2 id="step-2-import-environment-file" data-id="step-2-import-environment-file">الخطوة 2: استورد ملف البيئة</h2>
<p>عدّل الملف <code>app.config.ts</code>، الذي توجد فيه إعدادات التطبيق، لتحديد <code>environment.providers</code>:</p><ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">environment</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../environments/environment'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> appConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ApplicationConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(), environment.providers],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
