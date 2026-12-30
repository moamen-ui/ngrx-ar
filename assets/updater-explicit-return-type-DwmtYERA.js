const s=`---
undefined
---

<h1 id="updater-explicit-return-type" data-id="updater-explicit-return-type">updater-explicit-return-type</h1>
<p>يجب أن يكون للـ <code>Updater</code> نوع إرجاع (return type) صريح.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>لإلزام الدالة <code>updater</code> في <code>@ngrx/component-store</code> بأن تُرجع واجهة (interface) الحالة (state) المتوقعة، يجب أن نضيف نوع الإرجاع (return type) صراحةً.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MoviesState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  movies</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesStore </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> addMovie </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">updater</span><span style="color:#FFDCBE;--shiki-light:#016A97">((state, movie</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> ({</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    movies: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFDCBE;--shiki-light:#016A97">state.movies, </span><span style="color:#FFB871;--shiki-light:#986801">movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">],</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ⚠ this doesn't throw, but is caught by the linter</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    extra: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'property'</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MoviesState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  movies</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesStore </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> addMovie </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">updater</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    (state, movie</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MoviesState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =></span><span style="color:#FFDCBE;--shiki-light:#016A97"> ({</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      movies: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFDCBE;--shiki-light:#016A97">state.movies, </span><span style="color:#FFB871;--shiki-light:#986801">movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">],</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // ⚠ this does throw</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      extra: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'property'</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
