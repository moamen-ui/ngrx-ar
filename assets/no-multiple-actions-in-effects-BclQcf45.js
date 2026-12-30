const s=`---
undefined
---

<h1 id="no-multiple-actions-in-effects" data-id="no-multiple-actions-in-effects">no-multiple-actions-in-effects</h1>
<p>يجب ألا يُرجع الـ <code>Effect</code> عدة actions.</p><ul>
<li><strong>النوع</strong>: مشكلة</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: نعم</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>يجب أن يحوّل الـ effect حدثًا (event) واحدًا (action) إلى action آخر واحد.
وقد يؤدي الـ action إلى تشغيل عدة effects أخرى، أو إلى تغييرات متعددة في الـ reducer، وفي هذه الحالة قد يميل المطوّر إلى تحويل الـ effect إلى عدة actions. والأسلوب الأوضح هو عمل dispatch لـ action واحد «جامع» يصف ما حدث (حدثًا فريدًا) بدلًا من عدة actions.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effects {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadEmployeeList$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">componentLoaded</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      exhaustMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.dataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">loadEmployeeList</span><span style="color:#FFDCBE;--shiki-light:#016A97">().</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          switchMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">((response) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> [</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">            loadEmployeeListSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">response</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">            loadCompanyList</span><span style="color:#FFDCBE;--shiki-light:#016A97">(),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">            cleanData</span><span style="color:#FFDCBE;--shiki-light:#016A97">(),</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">          ]),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          catchError</span><span style="color:#FFDCBE;--shiki-light:#016A97">((error) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadEmployeeListError</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">error</span><span style="color:#FFDCBE;--shiki-light:#016A97">))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadCompanyList$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">loadCompanyList</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // handle loadCompanyList</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  cleanData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">cleanData</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // handle cleanData</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// in effect:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Effects {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadEmployeeList$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">componentLoaded</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      exhaustMap</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.dataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">loadEmployeeList</span><span style="color:#FFDCBE;--shiki-light:#016A97">().</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((response) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadEmployeeListSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">response</span><span style="color:#FFDCBE;--shiki-light:#016A97">)),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">          catchError</span><span style="color:#FFDCBE;--shiki-light:#016A97">((error) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadEmployeeListError</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">error</span><span style="color:#FFDCBE;--shiki-light:#016A97">))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      )</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // use the one dispatched action</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadCompanyList$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">loadEmployeeListSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // handle loadCompanyList</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  //use the one dispatched action</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  cleanData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      ofType</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">loadEmployeeListSuccess</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // handle cleanData</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Actions</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
