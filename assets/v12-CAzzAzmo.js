const s=`---
undefined
---

<h1 id="v12-update-guide" data-id="v12-update-guide">دليل التحديث إلى V12</h1>
<h2 id="angular-cli-update" data-id="angular-cli-update">التحديث بـ Angular CLI</h2>
<p>يدعم NgRx استخدام الأمر <code>ng update</code> في Angular CLI لتحديث الـ dependencies في مشروعك. وتُشغَّل schematics خاصة بالـ migration لتسهيل الترقية، وهي تصلح بعض التغييرات الكاسرة (breaking changes) تلقائيًا.</p><p>لتحديث الـ packages إلى آخر إصدار، نفّذ الأمر التالي.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> update</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/store@12</span></span></code></pre>
<h2 id="dependencies" data-id="dependencies">الـ dependencies</h2>
<p>يتطلب الإصدار 12 الحد الأدنى التالي من الإصدارات:</p><ul>
<li>Angular بإصدار 12.x</li>
<li>Angular CLI بإصدار 12.x</li>
<li>TypeScript بإصدار 4.2.x</li>
<li>RxJS بإصدار 6.5.x</li>
</ul>
<h2 id="deprecations" data-id="deprecations">العناصر المهملة</h2>
<h3 id="ngrx-store" data-id="ngrx-store"><bdi dir="ltr">@ngrx/store</bdi></h3>
<h4 id="selectors-with-props" data-id="selectors-with-props">الـ selectors مع props</h4>
<p>أُهملت الـ selectors التي تستقبل props (deprecated) لصالح الـ selectors "العادية" المبنية بأسلوب الـ factory.
وللـ factory selectors المزايا التالية:</p><ul>
<li>أسهل في الكتابة والتعليم</li>
<li>الـ selectors محددة الأنواع (typed)</li>
<li>يعمل الـ memoization للـ selectors الفرعية بصورة صحيحة</li>
</ul>
<p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> selectCustomer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  (customers, props</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { customerId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFB871;--shiki-light:#986801"> customers</span><span style="color:#ABB2BF;--shiki-light:#383A42">[props.customerId];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Or if the selector is already defined as a factory selector</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> selectCustomer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    (customers, props</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { customerId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      return</span><span style="color:#FFB871;--shiki-light:#986801"> customers</span><span style="color:#ABB2BF;--shiki-light:#383A42">[props.customerId];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span></code></pre>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> selectCustomer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (customerId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42">) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">, (customers) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFB871;--shiki-light:#986801"> customers</span><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">customerId</span><span style="color:#ABB2BF;--shiki-light:#383A42">];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span></code></pre>
`;export{s as default};
