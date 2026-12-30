const s=`---
undefined
---

<h1 id="good-action-hygiene" data-id="good-action-hygiene">good-action-hygiene</h1>
<p>تضمن اتباع ممارسات جيدة لنظافة الـ actions (action hygiene).</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يجب أن يكون الـ action حدثًا (event) فريدًا في التطبيق.
ويجب على الـ action:</p><ul>
<li>أن يوضح المكان الذي جرى منه عمل dispatch</li>
<li>أن يوضح الحدث الذي وقع</li>
</ul>
<p>الصيغة التي نستخدمها لـ type الخاص بالـ action هي <code>[Source] Event</code>.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> customersRefresh</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Refresh Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> customersLoadedSuccess</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  'Customers Loaded Success'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> customersRefresh</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  '[Customers Page] Refresh clicked'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> customersLoadedSuccess</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  '[Customers API] Customers Loaded Success'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=JmnsEvoy-gY">نظافة الـ actions الجيدة مع NgRx - Mike Ryan</a></li>
</ul>
`;export{s as default};
