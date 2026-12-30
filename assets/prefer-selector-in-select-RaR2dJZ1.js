const s=`---
undefined
---

<h1 id="prefer-selector-in-select" data-id="prefer-selector-in-select">prefer-selector-in-select</h1>
<p>استخدام selector داخل <code>select</code> أفضل من استخدام سلسلة نصية (string) أو <code>props drilling</code>.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يُنصح باستخدام الـ selectors للحصول على البيانات من شجرة الحالة (state tree).
والـ selector يكون memoized، وبالتالي فهو أسرع لأن النتيجة تُحفظ في الـ cache ولا يُعاد حسابها إلا عند الحاجة.</p><p>ولأن الـ selector مجرد دالة نقية (pure function)، فاختباره أسهل.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// ⚠ Usage of strings to select state slices</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// ⚠ Usage of props drilling to select state slices</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">((state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> state.customers);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">((state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> state.customers));</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> fromCustomers</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@customers/selectors'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(fromCustomers.selectAllCustomers);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#ABB2BF;--shiki-light:#383A42">(fromCustomers.selectAllCustomers));</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="guide/store/selectors">توثيق الـ selectors</a></li>
<li><a href="guide/store/testing#testing-selectors">توثيق اختبار الـ selectors</a></li>
</ul>
`;export{s as default};
