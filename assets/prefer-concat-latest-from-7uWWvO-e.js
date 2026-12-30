const s=`---
undefined
---

<h1 id="prefer-concat-latest-from" data-id="prefer-concat-latest-from">prefer-concat-latest-from</h1>
<p>استخدم <code>concatLatestFrom</code> بدلًا من <code>withLatestFrom</code> لمنع تنفيذ الـ selector حتى عمل dispatch للـ <code>Action</code> الصحيح.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: نعم</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: نعم</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يضمن استخدام <code>concatLatestFrom</code> (نسخة lazy من <code>withLatestFrom</code>) أن يُستدعى الـ selector فقط عندما يستقبل الـ effect الـ action.
وذلك بخلاف <code>withLatestFrom</code> الذي يعمل subscribe فورًا، سواء جرى عمل dispatch للـ action بعد أم لا. وإذا لم تكن الحالة (state) التي يستخدمها الـ selector قد هُيّئت بعد، فقد تحصل على خطأ غير متوقع.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  detail$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(ProductDetailPage.loaded),</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // ⚠</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      withLatestFrom</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectProducts</span><span style="color:#FFDCBE;--shiki-light:#016A97">)),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      mergeMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(([action, products]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effect {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  detail$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(ProductDetailPage.loaded),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      concatLatestFrom</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectProducts</span><span style="color:#FFDCBE;--shiki-light:#016A97">)),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      mergeMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(([action, products]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        ...</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="rule-config" data-id="rule-config">إعداد القاعدة</h2>
<p>لضبط هذه القاعدة يمكنك استخدام الخيار <code>strict</code>.
والقيمة الافتراضية هي <code>false</code>.</p><p>للإبلاغ دائمًا عن استخدامات <code>withLatestFrom</code> استخدم:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">"rules"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "@ngrx/prefer-concat-latest-from"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">"warn"</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { </span><span style="color:#FFB871;--shiki-light:#986801">"strict"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<p>وللإبلاغ فقط عن استخدامات <code>withLatestFrom</code> الضرورية استخدم:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">"rules"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "@ngrx/prefer-concat-latest-from"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">"warn"</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { </span><span style="color:#FFB871;--shiki-light:#986801">"strict"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="api/operators/concatLatestFrom" dir="ltr"><code>concatLatestFrom</code> API</a></li>
<li><a href="guide/effects#incorporating-state">الاستعانة بالحالة</a></li>
</ul>
`;export{s as default};
