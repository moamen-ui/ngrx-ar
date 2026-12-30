const s=`---
undefined
---

<h1 id="use-consistent-global-store-name" data-id="use-consistent-global-store-name">use-consistent-global-store-name</h1>
<p>استخدم اسمًا متسقًا للـ store العام.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: نعم</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يجب استخدام اسم الـ store العام بصورة متسقة.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ClassOne {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ClassTwo {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> customersStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ClassOne {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ClassTwo {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="rule-config" data-id="rule-config">إعداد القاعدة</h2>
<p>لضبط هذه القاعدة يمكنك تغيير <code>name</code> المفضّل للـ store العام.
والقيمة الافتراضية هي <code>store</code>.</p><p>لتغيير اسم الـ store العام استخدم:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">"rules"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "@ngrx/use-consistent-global-store-name"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">"warn"</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">"store$"</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
`;export{s as default};
