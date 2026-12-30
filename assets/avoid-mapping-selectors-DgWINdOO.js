const s=`---
undefined
---

<h1 id="avoid-mapping-selectors" data-id="avoid-mapping-selectors">avoid-mapping-selectors</h1>
<p>تجنّب وضع منطق التحويل (mapping) خارج مستوى الـ selector.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>الـ selector دالة نقية (pure function) تُستخدم لاشتقاق الحالة (state).
ولأن الـ selector دالة نقية ومتزامنة (synchronous)، فاختباره أسهل.</p><p>ولهذا يُنصح بوضع منطق التحويل (mapping) داخل الـ selector، بدلًا من وضعه في الـ component باستخدام الـ operator <code>map</code> من RxJS.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  name$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectLoggedInUser</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((user) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> ({ name: user.name })));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// in selectors.ts:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFB871;--shiki-light:#986801"> selectLoggedInUserName</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> = </span><span style="color:#FFB871;--shiki-light:#986801">createSelector</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectLoggedInUser</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  (user) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> user.name</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// in component:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  name$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectLoggedInUserName</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
