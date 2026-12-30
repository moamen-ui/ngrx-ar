const s=`---
undefined
---

<h1 id="prefer-effect-callback-in-block-statement" data-id="prefer-effect-callback-in-block-statement">prefer-effect-callback-in-block-statement</h1>
<p>الـ block statement أسهل في تشخيص المشكلات.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: نعم</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>تفضّل هذه القاعدة أن يكون الـ callback الخاص بالـ effect عبارة عن block statement.
وهذا يسهّل تشخيص أخطاء الأنواع، كما في حالة عدم استيراد RxJS operator مثلًا.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  effectNOK </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">detailsLoaded</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      concatMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFACE6;--shiki-light:#A626A4"> ...</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  effectOK </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">detailsLoaded</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      concatMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFACE6;--shiki-light:#A626A4"> ...</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li>نقاش GitHub: <a href="https://github.com/ngrx/platform/issues/2192" dir="ltr">https://github.com/ngrx/platform/issues/2192</a></li>
</ul>
`;export{s as default};
