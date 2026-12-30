const s=`---
undefined
---

<h1 id="avoid-cyclic-effects" data-id="avoid-cyclic-effects">avoid-cyclic-effects</h1>
<p>تجنّب الـ <code>Effect</code> الذي يُعيد إصدار الـ actions التي صفّاها.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: نعم</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>تمنع هذه القاعدة عمل dispatch للـ action نفسه الذي جرت تصفيته داخل الـ effect، لأن ذلك يسبب حلقة لا نهائية.
أما الـ effects المضبوطة بالخيار <code>dispatch: false</code> فتُتجاهل.</p><p>وفي الحالات النادرة التي تحتاج فيها إلى إعادة عمل dispatch للـ action نفسه، يمكنك تعطيل هذه القاعدة.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  details$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(fromCustomers.pageLoaded),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      map</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> fromCustomers.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pageLoaded</span><span style="color:#FFDCBE;--shiki-light:#016A97">())</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  details$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(fromCustomers.pageLoaded),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      tap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> alert</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Customers loaded'</span><span style="color:#FFDCBE;--shiki-light:#016A97">))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  details$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(fromCustomers.pageLoaded),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      map</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> fromCustomers.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pageLoadedSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">())</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  details$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(fromCustomers.pageLoaded),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        tap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> alert</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Customers loaded'</span><span style="color:#FFDCBE;--shiki-light:#016A97">))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      ),</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    { dispatch: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#FFDCBE;--shiki-light:#016A97"> }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
