const s=`---
undefined
---

<h1 id="no-dispatch-in-effects" data-id="no-dispatch-in-effects">no-dispatch-in-effects</h1>
<p>يجب ألا يستدعي الـ <code>Effect</code> الدالة <code>store.dispatch</code>.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يجب أن يعالج الـ effect الـ actions ويحوّلها إلى action واحد.
ويجب أن يكون كل effect واضحًا وموجزًا، وأن يكون مفهومًا ما الذي يؤثر فيه.
أما عمل dispatch لـ action من داخل الـ effect بدلًا من تحويله إلى action (أو إلى جانب ذلك) فقد يؤدي إلى أخطاء يصعب العثور عليها للغاية، ويُعدّ عمومًا ممارسة سيئة.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effects {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">loadData</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      exhaustMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.dataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getData</span><span style="color:#FFDCBE;--shiki-light:#016A97">().</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          tap</span><span style="color:#FFDCBE;--shiki-light:#016A97">((response) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">            // ⚠ dispatching another action from an effect</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">            if</span><span style="color:#FFDCBE;--shiki-light:#016A97"> (response.condition) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">              this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">anotherAction</span><span style="color:#FFDCBE;--shiki-light:#016A97">());</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">            }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">          }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((response) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadDataSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">response</span><span style="color:#FFDCBE;--shiki-light:#016A97">)),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          catchError</span><span style="color:#FFDCBE;--shiki-light:#016A97">((error) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">loadDataError</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">error</span><span style="color:#FFDCBE;--shiki-light:#016A97">)))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effects {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">loadData</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      exhaustMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.dataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getData</span><span style="color:#FFDCBE;--shiki-light:#016A97">().</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((response) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadDataSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">response</span><span style="color:#FFDCBE;--shiki-light:#016A97">)),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          catchError</span><span style="color:#FFDCBE;--shiki-light:#016A97">((error) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">loadDataError</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">error</span><span style="color:#FFDCBE;--shiki-light:#016A97">)))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  handleCondition$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">loadDataSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      filter</span><span style="color:#FFDCBE;--shiki-light:#016A97">((response) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> response.condition),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      exhaustMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.dataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getOtherData</span><span style="color:#FFDCBE;--shiki-light:#016A97">().</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((data) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> anotherAction</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">data</span><span style="color:#FFDCBE;--shiki-light:#016A97">)),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          catchError</span><span style="color:#FFDCBE;--shiki-light:#016A97">((error) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">handleConditionError</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">error</span><span style="color:#FFDCBE;--shiki-light:#016A97">)))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
