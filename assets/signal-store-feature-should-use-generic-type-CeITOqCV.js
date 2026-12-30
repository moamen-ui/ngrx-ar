const s=`---
undefined
---

<h1 id="signal-store-feature-should-use-generic-type" data-id="signal-store-feature-should-use-generic-type">signal-store-feature-should-use-generic-type</h1>
<p>يجب أن يعرّف الـ feature المخصص في SignalStore الذي يقبل مدخلًا نوعًا generic.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: نعم</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>تضمن هذه القاعدة أن يستخدم الـ feature في SignalStore نوعًا generic لتعريف الـ feature state.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> withY</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  signalStoreFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ state: </span><span style="color:#E06C75;--shiki-light:#8A5C00">type</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ y</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>() }, </span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({}));</span></span></code></pre>
</ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> withY</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStoreFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    type</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ state</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { y</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> } }>(),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({})</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">function</span><span style="color:#E06C75;--shiki-light:#8A5C00"> withY</span><span style="color:#ABB2BF;--shiki-light:#383A42">() {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStoreFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    type</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ state</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { y</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> } }>(),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({})</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> withY</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> &#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Y</span><span style="color:#ABB2BF;--shiki-light:#383A42">>() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  signalStoreFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ state: </span><span style="color:#E06C75;--shiki-light:#8A5C00">type</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ y</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Y</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>() }, </span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({}));</span></span></code></pre>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> withY</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> &#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">_</span><span style="color:#ABB2BF;--shiki-light:#383A42">>() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStoreFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    type</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ state</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { y</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> } }>(),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({})</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">function</span><span style="color:#E06C75;--shiki-light:#8A5C00"> withY</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">_</span><span style="color:#ABB2BF;--shiki-light:#383A42">>() {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStoreFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    { state: </span><span style="color:#E06C75;--shiki-light:#8A5C00">type</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ y</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Y</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>() },</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({})</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="guide/signals/signal-store/custom-store-features#known-typescript-issues">مشكلات TypeScript المعروفة مع الـ features المخصصة في الـ store</a></li>
</ul>
`;export{s as default};
