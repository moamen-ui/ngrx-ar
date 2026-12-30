const s=`---
undefined
---

<h1 id="require-super-ondestroy" data-id="require-super-ondestroy">require-super-ondestroy</h1>
<p>عند تجاوز (override) الدالة <code>ngOnDestroy()</code> في ComponentStore، استدعِ <code>super.ngOnDestroy()</code>.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>تفرض هذه القاعدة أن أي صنف (class) يرث الصنف <code>ComponentStore</code> ويتجاوز الـ lifecycle hook <code>ngOnDestroy</code> يجب أن يتضمن استدعاءً لـ <code>super.ngOnDestroy()</code>. وهذا يضمن تنظيف الموارد التي يديرها الصنف <code>ComponentStore</code> بصورة صحيحة.</p><p>مثال على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksStore</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">BooksState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnDestroy</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other BooksStore class members</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  override</span><span style="color:#E06C75;--shiki-light:#8A5C00"> ngOnDestroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">cleanUp</span><span style="color:#FFDCBE;--shiki-light:#016A97">(); </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// custom cleanup logic</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>مثال على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksStore</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">BooksState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnDestroy</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other BooksStore class members</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  override</span><span style="color:#E06C75;--shiki-light:#8A5C00"> ngOnDestroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">cleanUp</span><span style="color:#FFDCBE;--shiki-light:#016A97">();</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">ngOnDestroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">();</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
