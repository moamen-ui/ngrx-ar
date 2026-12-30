const s=`---
undefined
---

<h1 id="linked-state" data-id="linked-state">الحالة المرتبطة</h1>
<p>يتيح الـ feature المسمّى <code>withLinkedState</code> إنشاء state slices تعتمد على signals أخرى.
يقبل هذا الـ feature دالة (function) factory وسيطًا (argument)، وتُنفَّذ داخل الـ injection context.
ينبغي أن تُرجع الـ factory كائنًا (object) يحتوي على الـ state slices المرتبطة، وتُعرَّف كل منها إما دالة حساب (computation) وإما نسخة <code>WritableSignal</code>.
تصبح هذه الـ state slices المرتبطة جزءًا أصيلًا من حالة (state) SignalStore، وتُعامل كالـ state slices العادية: يُنشأ <code>DeepSignal</code> لكل منها، ويمكن تحديثها بالدالة <code>patchState</code>.</p><h2 id="implicit-linking" data-id="implicit-linking">الربط الضمني</h2>
<p>عند تمرير دالة (function) حساب، يغلّفها SignalStore في <code>linkedSignal()</code>.
ونتيجة لذلك، تُحدَّث الـ state slice المرتبطة تلقائيًا كلما تغيّرت أي signal تعتمد عليها.</p><ngrx-code-tabs>

<ngrx-code-example header="options-store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  patchState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  signalStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withLinkedState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withMethods</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> OptionsStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ options: [</span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">2</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">3</span><span style="color:#ABB2BF;--shiki-light:#383A42">] }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withLinkedState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ options }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // 👇 Defining a linked state slice.</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    selectedOption</span><span style="color:#ABB2BF;--shiki-light:#383A42">: () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> options</span><span style="color:#ABB2BF;--shiki-light:#383A42">()[</span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#ABB2BF;--shiki-light:#383A42">] </span><span style="color:#FFACE6;--shiki-light:#A626A4">??</span><span style="color:#56B6C2;--shiki-light:#0997B3"> undefined</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  })),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withMethods</span><span style="color:#ABB2BF;--shiki-light:#383A42">((store) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    setOptions</span><span style="color:#ABB2BF;--shiki-light:#383A42">(options</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42">[])</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      patchState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">store</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { </span><span style="color:#FFB871;--shiki-light:#986801">options</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    setSelectedOption</span><span style="color:#ABB2BF;--shiki-light:#383A42">(selectedOption</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // 👇 Updating a linked state slice.</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      patchState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">store</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { </span><span style="color:#FFB871;--shiki-light:#986801">selectedOption</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="option-list.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other metadata</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">OptionsStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OptionList {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> store </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">OptionsStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">selectedOption</span><span style="color:#FFDCBE;--shiki-light:#016A97">()); </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// logs: 1</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setSelectedOption</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">2</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">selectedOption</span><span style="color:#FFDCBE;--shiki-light:#016A97">()); </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// logs: 2</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setOptions</span><span style="color:#FFDCBE;--shiki-light:#016A97">([</span><span style="color:#FFB871;--shiki-light:#986801">4</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">5</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">6</span><span style="color:#FFDCBE;--shiki-light:#016A97">]);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">selectedOption</span><span style="color:#FFDCBE;--shiki-light:#016A97">()); </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// logs: 4</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

</ngrx-code-tabs>

<h2 id="explicit-linking" data-id="explicit-linking">الربط الصريح</h2>
<p>يدعم الـ feature المسمّى <code>withLinkedState</code> أيضًا تمرير نسخ <code>WritableSignal</code> على أنها state slices مرتبطة.
ويشمل ذلك الـ signals المنشأة بالدالة <code>linkedSignal()</code> مع الخيارين <code>source</code> و<code>computation</code>، وأي نسخة <code>WritableSignal</code> أخرى.
وفي الحالتين يبقى SignalStore والـ signal الأصلي متزامنين تمامًا: فأي تحديث لأحدهما ينعكس فورًا على الآخر.</p><ngrx-code-example header="options-store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">linkedSignal</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  signalStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withLinkedState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> OptionsStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ options: [] </span><span style="color:#FFACE6;--shiki-light:#A626A4">as</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Option</span><span style="color:#ABB2BF;--shiki-light:#383A42">[] }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withLinkedState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ options }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    selectedOption: </span><span style="color:#E06C75;--shiki-light:#8A5C00">linkedSignal</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Option</span><span style="color:#ABB2BF;--shiki-light:#383A42">[], </span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Option</span><span style="color:#ABB2BF;--shiki-light:#383A42">>({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      source: </span><span style="color:#FFB871;--shiki-light:#986801">options</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      computation</span><span style="color:#ABB2BF;--shiki-light:#383A42">: (newOptions, previous) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        const</span><span style="color:#FFB871;--shiki-light:#986801"> option</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> newOptions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">find</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">          (o) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> o.id </span><span style="color:#FFACE6;--shiki-light:#A626A4">===</span><span style="color:#ABB2BF;--shiki-light:#383A42"> previous?.value.id</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        );</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        return</span><span style="color:#FFB871;--shiki-light:#986801"> option</span><span style="color:#FFACE6;--shiki-light:#A626A4"> ??</span><span style="color:#FFB871;--shiki-light:#986801"> newOptions</span><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#ABB2BF;--shiki-light:#383A42">];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
