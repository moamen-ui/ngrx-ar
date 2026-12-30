const e=`---
undefined
---

<h1 id="prefer-one-generic-in-create-for-feature-selector" data-id="prefer-one-generic-in-create-for-feature-selector">prefer-one-generic-in-create-for-feature-selector</h1>
<p>يُفضَّل استخدام generic واحد لتعريف الـ feature state.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: نعم</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يُستخدم <code>createFeatureSelector</code> عادةً مع <code>forFeature</code>، الذي لا ينبغي أن يعرف شكل الـ store العام (Global Store). وفي معظم الأحيان تُحمَّل الـ feature states بطريقة lazy، ولذلك تحتاج فقط إلى معرفة شكلها هي والاهتمام به.</p><p>ولا يؤثر هذا في <a href="https://timdeschryver.dev/blog/sharing-data-between-modules-is-peanuts">قابلية تركيب هذه الـ selectors</a> عبر الـ features.
ولا يزال بإمكانك استخدام عدة selectors من feature states مختلفة معًا.</p><blockquote>
<p>نصيحة: إذا كنت تصل إلى feature محمّل بطريقة lazy ولم يُحمَّل بعد، فإن الحالة (state) التي يُرجعها <code>createFeatureSelector</code> تكون <code>undefined</code>.</p></blockquote>
<p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> customersFeatureState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> createFeatureSelector</span><span style="color:#FFACE6;--shiki-light:#A626A4">&#x3C;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  GlobalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  CustomersFeatureState</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">></span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> customersFeatureState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  createFeatureSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">CustomersFeatureState</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>
`;export{e as default};
