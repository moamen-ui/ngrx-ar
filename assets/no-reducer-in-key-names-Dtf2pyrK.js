const s=`---
undefined
---

<h1 id="no-reducer-in-key-names" data-id="no-reducer-in-key-names">no-reducer-in-key-names</h1>
<p>تجنّب كلمة &quot;reducer&quot; في أسماء المفاتيح.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customersReducer: </span><span style="color:#FFB871;--shiki-light:#986801">customersReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  customersReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> reducers</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActionReducerMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">AppState</span><span style="color:#ABB2BF;--shiki-light:#383A42">> </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customersReducer: fromCustomers.reducer,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forRoot</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customers: </span><span style="color:#FFB871;--shiki-light:#986801">customersReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customers: </span><span style="color:#FFB871;--shiki-light:#986801">customersReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> reducers</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActionReducerMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">AppState</span><span style="color:#ABB2BF;--shiki-light:#383A42">> </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customers: fromCustomers.reducer,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="https://redux.js.org/style-guide/style-guide#name-state-slices-based-on-the-stored-data">دليل أسلوب Redux: سمِّ الـ state slices بحسب البيانات المخزَّنة</a></li>
</ul>
`;export{s as default};
