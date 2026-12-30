const s=`---
undefined
---

<h1 id="frequently-asked-questions" data-id="frequently-asked-questions">الأسئلة الشائعة</h1>
<details>
  <summary><b>#1</b> كيف أربط SignalStore (أو عدة SignalStores) مع Redux DevTools؟</summary>

<p>لا يوجد ربط رسمي بين <code>@ngrx/signals</code> وRedux Devtools.
نتوقع أن توفّر Angular Devtools قريبًا دعمًا للـ signals، يمكن استخدامه لتتبع الحالة (state).
ومع ذلك، يمكنك إنشاء feature لهذا الغرض، أو استخدام <a href="https://github.com/angular-architects/ngrx-toolkit?tab=readme-ov-file#devtools-withdevtools">الـ feature المسمّى <code>withDevtools</code></a> من الـ package المسمّى <code>@angular-architects/ngrx-toolkit</code>.</p></details>

<details>
  <summary><b>#2</b> هل يمكنني استخدام نمط Flux/Redux مع SignalStore؟</summary>

<p>نعم. بدءًا من الإصدار 19.2 من NgRx، يضيف الـ plugin المسمّى Events دعمًا لإدارة الحالة بأسلوب Flux مع SignalStore.
فهو يتيح تعريف الأحداث (events) وعمل dispatch لها، ومعالجتها عبر الـ reducers والـ effects، والحفاظ على تدفق بيانات أحادي الاتجاه يشبه نمط Redux التقليدي.
للمزيد، انظر توثيق الـ plugin المسمّى Events.</p></details>

<details>
  <summary><b>#3</b> هل يمكنني تعريف SignalStore كصنف؟</summary>

<p>نعم، يمكن تعريف SignalStore بأسلوب قائم على الأصناف (classes).
لكن فريق NgRx يوصي باستخدام الأسلوب الوظيفي (functional) لتعريف SignalStores.</p><p>لتعريف SignalStore قائم على صنف، أنشئ صنفًا جديدًا ووسّعه من <code>signalStore</code>.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> CounterStore </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  { protectedState: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#FFDCBE;--shiki-light:#016A97"> },</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withState</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ count: </span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#FFDCBE;--shiki-light:#016A97"> })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> doubleCount </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> computed</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">count</span><span style="color:#FFDCBE;--shiki-light:#016A97">() </span><span style="color:#FFACE6;--shiki-light:#A626A4">*</span><span style="color:#FFB871;--shiki-light:#986801"> 2</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  increment</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    patchState</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">, { count: </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">count</span><span style="color:#FFDCBE;--shiki-light:#016A97">() </span><span style="color:#FFACE6;--shiki-light:#A626A4">+</span><span style="color:#FFB871;--shiki-light:#986801"> 1</span><span style="color:#FFDCBE;--shiki-light:#016A97"> });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

</details>

<details>
  <summary><b>#4</b> كيف أحصل على نوع SignalStore؟</summary>

<p>للحصول على نوع (type) SignalStore، استخدم النوع المساعد <code>InstanceType</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> CounterStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ count: </span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">type</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> CounterStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> InstanceType</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#FFACE6;--shiki-light:#A626A4">typeof</span><span style="color:#FFB871;--shiki-light:#986801"> CounterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">function</span><span style="color:#E06C75;--shiki-light:#8A5C00"> logCount</span><span style="color:#ABB2BF;--shiki-light:#383A42">(store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> CounterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">count</span><span style="color:#ABB2BF;--shiki-light:#383A42">());</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</details>

<details>
  <summary><b>#5</b> هل يمكنني حقن SignalStore عبر الـ constructor؟</summary>

<p>نعم. لحقن SignalStore عبر الـ constructor، عرّف نوعه وصدّره بالاسم نفسه.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// counter-store.ts</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> CounterStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ count: </span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> type</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> CounterStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> InstanceType</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#FFACE6;--shiki-light:#A626A4">typeof</span><span style="color:#FFB871;--shiki-light:#986801"> CounterStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// counter.ts</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">CounterStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './counter.store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /* ... */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Counter {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> CounterStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</details>

<details>
  <summary><b>#6</b> هل يمكن للـ features مثل \`withComputed\` أو \`withMethods\` أن تستخدم أعضاء أخرى داخل الـ feature نفسه؟</summary>

<p>قد يحتاج الـ computed داخل الـ feature المسمّى <code>withComputed</code> إلى استخدام قيمة computed أخرى،
أو قد تحتاج دالة (function) داخل <code>withMethods</code> إلى استدعاء دالة أخرى. ولفعل ذلك، يمكنك فصل الجزء المشترك
في دالة مساعدة (helper) تعمل كدالة أو كـ computed بذاتها.</p><p>ورغم إمكانية وجود عدة features يستخدم بعضها بعضًا، فإننا نوصي بوضع كل شيء في استدعاء واحد.
فهذا أقرب إلى الأسلوب الوظيفي في JavaScript، ويُبقي الـ features متجاورة في مكان واحد.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> BooksStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withComputed</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ filter }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // 👇 Define helper functions (or computed signals).</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> sortDirection</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> computed</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      filter.</span><span style="color:#E06C75;--shiki-light:#8A5C00">order</span><span style="color:#ABB2BF;--shiki-light:#383A42">() </span><span style="color:#FFACE6;--shiki-light:#A626A4">===</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'asc'</span><span style="color:#FFACE6;--shiki-light:#A626A4"> ?</span><span style="color:#FFB871;--shiki-light:#986801"> 1</span><span style="color:#FFACE6;--shiki-light:#A626A4"> :</span><span style="color:#FFACE6;--shiki-light:#A626A4"> -</span><span style="color:#FFB871;--shiki-light:#986801">1</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      sortDirection</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      sortDirectionReversed</span><span style="color:#ABB2BF;--shiki-light:#383A42">: () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> sortDirection</span><span style="color:#ABB2BF;--shiki-light:#383A42">() </span><span style="color:#FFACE6;--shiki-light:#A626A4">*</span><span style="color:#FFACE6;--shiki-light:#A626A4"> -</span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    };</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

</details>
`;export{s as default};
