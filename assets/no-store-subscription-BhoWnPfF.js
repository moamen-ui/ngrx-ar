const s=`---
undefined
---

<h1 id="no-store-subscription" data-id="no-store-subscription">no-store-subscription</h1>
<p>يُفضَّل استخدام الـ pipe <code>async</code> على عمل subscribe في الـ <code>store</code>.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>تمنع هذه القاعدة عمل subscribe يدويًا في الـ store، وهو ما قد يؤدي إلى تسرّب الذاكرة إن لم يُلغَ الـ subscription بصورة صحيحة. ويُوصى باستخدام الـ pipe <code>async</code> لأن Angular يتولى الـ subscription وإلغاءه تلقائيًا، فتبقى شيفرة الـ component أنظف ويُمنع تسرّب الذاكرة.</p><h3 id="why-avoid-store-subscriptions?" data-id="why-avoid-store-subscriptions?">لماذا نتجنّب الـ subscriptions في الـ store؟</h3>
<p>⚠️ <strong>مشكلات الـ subscription اليدوي في الـ store:</strong></p><ul>
<li>ينشئ subscription يدويًا يجب إلغاؤه صراحةً (مثل استخدام <code>takeUntil</code> أو <code>async</code> أو <code>destroyRef</code>)، وإلا استمر بعد انتهاء دورة حياة (lifecycle) الـ component فيتسبب في تسرّب الذاكرة
ولا يُشغّل الـ change detection في وضع zoneless. وعلى المستخدمين ضمان ذلك بوسيلة أخرى.</li>
</ul>
<p>✅ <strong>فوائد استخدام الـ pipe <code>async</code>:</strong></p><ul>
<li>لا حاجة إلى إدارة الـ subscription يدويًا: يتولى الـ pipe <code>async</code> في Angular عمل الـ subscribe وإلغاءه تلقائيًا</li>
<li>يجعل الـ component أكثر تصريحية (declarative)</li>
</ul>
<p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ol>
<li>عمل subscribe في الـ store للحصول على بيانات من selector</li>
</ol>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ngOnInit</span><span style="color:#ABB2BF;--shiki-light:#383A42">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectedProduct</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(product </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.product </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFB871;--shiki-light:#986801"> product</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<ol start="2">
<li>عمل subscribe في الـ store لتنفيذ side effects</li>
</ol>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ngOnInit</span><span style="color:#ABB2BF;--shiki-light:#383A42">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.subscription </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectAuthenticatedUserState</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(state </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.busy </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> state.busy;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      if</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (state.authenticated) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.router.</span><span style="color:#E06C75;--shiki-light:#8A5C00">navigateByUrl</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'/'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ol>
<li>استخدام الـ pipe <code>async</code> للحصول على بيانات من selector</li>
</ol>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// in code</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">selectedProduct$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectedProduct</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// in the template</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">product</span><span style="color:#FFACE6;--shiki-light:#A626A4">-</span><span style="color:#FFB871;--shiki-light:#986801">details</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [</span><span style="color:#FFB871;--shiki-light:#986801">product</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"selectedProduct$ | async"</span><span style="color:#FFACE6;--shiki-light:#A626A4">></span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;/</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">product</span><span style="color:#ABB2BF;--shiki-light:#383A42">-</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">details</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
</ngrx-code-example>

<ol start="2">
<li>فكّر في استخدام effect للتعامل مع الـ side effects</li>
</ol>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">redirectIfAuthenticated$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectAuthenticatedUserState</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      filter</span><span style="color:#ABB2BF;--shiki-light:#383A42">((state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> state.authenticated),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      tap</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.router.</span><span style="color:#E06C75;--shiki-light:#8A5C00">navigateByUrl</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'/'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  { dispatch: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
