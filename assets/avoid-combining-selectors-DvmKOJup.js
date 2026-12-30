const s=`---
undefined
---

<h1 id="avoid-combining-selectors" data-id="avoid-combining-selectors">avoid-combining-selectors</h1>
<p>يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.</p><ul>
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
ولأن الـ selector دالة نقية ومتزامنة (synchronous)، فاختباره أسهل.</p><p>ولهذا يُنصح ببناء الـ view model بتركيب عدة selectors في selector واحد، بدلًا من استهلاك عدة observable streams للـ selectors لإنشاء الـ view model داخل الـ component.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><h3 id="enrich-state-with-other-state-in-component" data-id="enrich-state-with-other-state-in-component">إثراء الحالة بحالة أخرى في الـ component</h3>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  vm$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> combineLatest</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectCustomers</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectOrders</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ).</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    map</span><span style="color:#FFDCBE;--shiki-light:#016A97">(([customers, orders]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      return</span><span style="color:#FFDCBE;--shiki-light:#016A97"> customers.</span><span style="color:#E06C75;--shiki-light:#8A5C00">map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((c) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        return</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">          customerId: c.id,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">          name: c.name,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">          orders: orders.</span><span style="color:#E06C75;--shiki-light:#8A5C00">filter</span><span style="color:#FFDCBE;--shiki-light:#016A97">((o) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> o.customerId </span><span style="color:#FFACE6;--shiki-light:#A626A4">===</span><span style="color:#FFDCBE;--shiki-light:#016A97"> c.id),</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        };</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h3 id="filter-state-in-component" data-id="filter-state-in-component">تصفية الحالة في الـ component</h3>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  customer$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectCustomers</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">withLatestFrom</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectActiveCustomerId</span><span style="color:#FFDCBE;--shiki-light:#016A97">)))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      map</span><span style="color:#FFDCBE;--shiki-light:#016A97">(([customers, customerId]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        return</span><span style="color:#FFB871;--shiki-light:#986801"> customers</span><span style="color:#FFDCBE;--shiki-light:#016A97">[</span><span style="color:#FFB871;--shiki-light:#986801">customerId</span><span style="color:#FFDCBE;--shiki-light:#016A97">];</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><h3 id="enrich-state-with-other-state-in-selector" data-id="enrich-state-with-other-state-in-selector">إثراء الحالة بحالة أخرى في الـ selector</h3>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFB871;--shiki-light:#986801"> selectCustomersAndOrders</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> = </span><span style="color:#FFB871;--shiki-light:#986801">createSelector</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectOrders</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  (customers, orders) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      customerId: c.id,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      name: c.name,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      orders: orders.</span><span style="color:#E06C75;--shiki-light:#8A5C00">filter</span><span style="color:#ABB2BF;--shiki-light:#383A42">((o) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> o.customerId </span><span style="color:#FFACE6;--shiki-light:#A626A4">===</span><span style="color:#ABB2BF;--shiki-light:#383A42"> c.id),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  vm$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectCustomersAndOrders</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<h3 id="filter-state-in-selector" data-id="filter-state-in-selector">تصفية الحالة في الـ selector</h3>
<ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFB871;--shiki-light:#986801"> selectActiveCustomer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> = </span><span style="color:#FFB871;--shiki-light:#986801">createSelector</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectActiveCustomerId</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ([customers, customerId]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFB871;--shiki-light:#986801"> customers</span><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">customerId</span><span style="color:#ABB2BF;--shiki-light:#383A42">];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  customer$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">selectActiveCustomer</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="further-reading" data-id="further-reading">للاستزادة</h2>
<ul>
<li><a href="https://brandonroberts.dev/blog/posts/2020-12-14-maximizing-simplifying-component-views-ngrx-selectors/#building-view-models">تعظيم عروض الـ component وتبسيطها باستخدام NgRx Selectors - بقلم Brandon Roberts</a></li>
</ul>
`;export{s as default};
