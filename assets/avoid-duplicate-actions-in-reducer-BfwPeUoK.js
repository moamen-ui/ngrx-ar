const s=`---
undefined
---

<h1 id="avoid-duplicate-actions-in-reducer" data-id="avoid-duplicate-actions-in-reducer">avoid-duplicate-actions-in-reducer</h1>
<p>يجب أن يعالج الـ <code>Reducer</code> الـ <code>Action</code> مرة واحدة.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>رغم أن معالجة الـ action أكثر من مرة في الـ reducer مسموحة تقنيًا، فإن ذلك يعني غالبًا وجود خطأ ما، وربما يكون مجرد خطأ مطبعي أو نسخ ولصق غير مقصود. وإن لم يكن الأمر كذلك، فمن المستحسن إعادة التفكير في الـ reducer وإعادة هيكلته.</p><p>ومن الأسباب المشروعة لمعالجة الـ action أكثر من مرة داخل reducer واحد أن يُستهلك هذا الـ reducer من قِبل <a href="https://github.com/ngrx/platform/issues/1956#issuecomment-526720340" dir="ltr">higher-order reducer</a>. وفي هذه الحالة لا تُفعَّل هذه القاعدة.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> reducer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">customerLoaded</span><span style="color:#ABB2BF;--shiki-light:#383A42">, (state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({ </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">, status: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'loaded'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">customerLoaded</span><span style="color:#ABB2BF;--shiki-light:#383A42">, (state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({ </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">, status: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'loaded'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> reducer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">customerLoaded</span><span style="color:#ABB2BF;--shiki-light:#383A42">, (state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({ </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">, status: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'loaded'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
