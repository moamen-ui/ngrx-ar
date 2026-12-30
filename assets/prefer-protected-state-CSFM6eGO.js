const s=`---
undefined
---

<h1 id="prefer-protected-state" data-id="prefer-protected-state">prefer-protected-state</h1>
<p>يُفضَّل أن تكون حالة (state) SignalStore محمية (protected).</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>تضمن هذه القاعدة أن تُدار تغييرات الحالة (state) داخل SignalStore وحده، لمنع التعديلات غير المقصودة وتوضيح الجهة المسؤولة عن إجراء التغييرات.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> Store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ protectedState: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }, </span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({}));</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> Store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({}));</span></span></code></pre>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> Store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ protectedState: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }, </span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({}));</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
