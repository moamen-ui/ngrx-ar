const s=`---
undefined
---

<h1 id="no-effects-in-providers" data-id="no-effects-in-providers">no-effects-in-providers</h1>
<p>يجب ألا يُدرج الـ <code>Effect</code> ضمن الـ providers إذا كان مضافًا إلى <code>EffectsModule</code>.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: نعم</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يجب إضافة صنف (class) الـ effect إلى <code>EffectsModule</code> باستخدام الدالتين <code>forRoot()</code> و<code>forFeature()</code> فقط، <strong>وليس</strong> بإضافة صنف الـ effect إلى الـ providers في Angular.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><p>مع <code>forRoot</code>:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [EffectsModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">])],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppModule {}</span></span></code></pre>
</ngrx-code-example>

<p>مع <code>forFeature</code>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [EffectsModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">])],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> CustomersModule {}</span></span></code></pre>
<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><p>مع <code>forRoot</code>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [EffectsModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">])],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> AppModule {}</span></span></code></pre>
<p>مع <code>forFeature</code>:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [EffectsModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">])],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> CustomersModule {}</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="api/effects/EffectsModule" dir="ltr">EffectsModule API</a></li>
</ul>
`;export{s as default};
