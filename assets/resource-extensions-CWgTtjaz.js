const s=`---
undefined
---

<h1 id="resource-extensions" data-id="resource-extensions">إضافات الـ Resource</h1>
<ngrx-docs-alert type="inform">

<p>الـ APIs في <code>@ngrx/signals/resource</code> معلَّمة حاليًا بأنها تجريبية. ويعني هذا أنها عرضة للتغيير، وقد تطرأ عليها تعديلات في الإصدارات القادمة دون إعلانات التغييرات الكاسرة (breaking changes) المعتادة، إلى أن تُعدّ مستقرة.</p></ngrx-docs-alert>

<p>إضافات الـ resource مجموعة من الأدوات لتخصيص سلوك الـ <code>Resource</code> في Angular بطريقة قابلة للتركيب وإعادة الاستخدام. فهي تغلّف resource موجودًا وتعدّل فقط الأجزاء من سلوكه التي يجب أن تتغير، مع الحفاظ التام على النوع (type) الأصلي للـ resource.</p><p>هناك متطلبان شائعان لا يمكن ضبطهما على مستوى الـ resource:</p><ul>
<li><strong>القيمة أثناء التحميل</strong> - عندما يُعاد تحميل الـ resource، تعود <code>value()</code> إلى <code>undefined</code> إلى أن تصل البيانات الجديدة.</li>
<li><strong>القيمة عند الخطأ</strong> - عندما يدخل الـ resource حالة (state) الخطأ، تؤدي قراءة <code>value()</code> إلى رمي خطأ.</li>
</ul>
<p>تعالج الدالة (function) <code>extendResource</code> مع الإضافات المضمّنة المتطلبين معًا، دون أن تفقد إمكانية الوصول إلى الـ APIs الخاصة بأنواع الـ resource الأكثر تحديدًا، مثل <code>WritableResource</code>.</p><h2 id="extending-a-resource" data-id="extending-a-resource">توسيع الـ Resource</h2>
<p>تطبّق الدالة <code>extendResource</code> الإضافات على resource وتُرجعه محتفظًا بنوعه الأصلي. وهي تقبل الـ resource وسيطًا (argument) أول، تليه سلسلة الإضافات.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Component</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">httpResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/common/http'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  extendResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withPreviousValueOnLoading</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withValueOnError</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/resource'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /* ... */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> TodoList {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> todosResource </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    httpResource</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#FFDCBE;--shiki-light:#016A97">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos\`</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withPreviousValueOnLoading</span><span style="color:#FFDCBE;--shiki-light:#016A97">(),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withValueOnError</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#56B6C2;--shiki-light:#0997B3">undefined</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="built-in-extensions" data-id="built-in-extensions">الإضافات المضمّنة</h2>
<p>الإضافات كائنات (objects) عادية فيها خاصية <code>type</code> من نوع symbol ودالة <code>apply</code> تستقبل الـ resource وتعدّل سلوكه في موضعه. وعندما تحمل عدة إضافات مطبّقة <code>type</code> نفسه، تكون الأولوية لآخرها.</p><h3 id="withpreviousvalueonloading" data-id="withpreviousvalueonloading"><code>withPreviousValueOnLoading</code></h3>
<p>تحتفظ بآخر قيمة مُسترجعة أثناء إعادة تحميل الـ resource، بدلًا من إعادتها إلى <code>undefined</code>.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">signal</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">httpResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/common/http'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  extendResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withPreviousValueOnLoading</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/resource'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> page</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signal</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> todosResource</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  httpResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#ABB2BF;--shiki-light:#383A42">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos?page=\${</span><span style="color:#E06C75;--shiki-light:#8A5C00">page</span><span style="color:#98C379;--shiki-light:#2F7D2E">()</span><span style="color:#98C379;--shiki-light:#2F7D2E">}\`</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withPreviousValueOnLoading</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// \`value()\` returns the previous page's data while the next page is loading,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// rather than \`undefined\`.</span></span></code></pre>
</ngrx-code-example>

<h3 id="withvalueonloading" data-id="withvalueonloading"><code>withValueOnLoading</code></h3>
<p>تُرجع قيمة بديلة محددة أثناء تحميل الـ resource.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">httpResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/common/http'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  extendResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withValueOnLoading</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/resource'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> todosResource</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  httpResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#ABB2BF;--shiki-light:#383A42">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos\`</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withValueOnLoading</span><span style="color:#ABB2BF;--shiki-light:#383A42">([])</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// \`value()\` returns \`[]\` on initial load and on every subsequent reload.</span></span></code></pre>
</ngrx-code-example>

<h3 id="withpreviousvalueonerror" data-id="withpreviousvalueonerror"><code>withPreviousValueOnError</code></h3>
<p>تُرجع آخر قيمة نجح استرجاعها عندما يدخل الـ resource حالة (state) الخطأ، بدلًا من رمي خطأ.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">httpResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/common/http'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  extendResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withPreviousValueOnError</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/resource'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> todosResource</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  httpResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#ABB2BF;--shiki-light:#383A42">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos\`</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withPreviousValueOnError</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// If the request fails, \`value()\` returns whatever was successfully loaded</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// before, rather than throwing an error.</span></span></code></pre>
</ngrx-code-example>

<h3 id="withvalueonerror" data-id="withvalueonerror"><code>withValueOnError</code></h3>
<p>تُرجع قيمة بديلة محددة عندما يدخل الـ resource حالة (state) الخطأ، بدلًا من رمي خطأ.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">httpResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/common/http'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  extendResource</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withValueOnError</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/resource'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> todosResource</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  httpResource</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#ABB2BF;--shiki-light:#383A42">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos\`</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withValueOnError</span><span style="color:#ABB2BF;--shiki-light:#383A42">([])</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// If the request fails, \`value()\` returns \`[]\` instead of throwing.</span></span></code></pre>
</ngrx-code-example>

<h2 id="registering-global-extensions" data-id="registering-global-extensions">تسجيل الإضافات العامة</h2>
<p>تسجّل الدالة <code>provideResourceExtensions</code> إضافات لنطاق injector معيّن: التطبيق أو الـ route أو الـ component. وكل resource يُغلَّف بـ <code>extendResource</code> داخل هذا النطاق تُطبَّق عليه الإضافات المسجّلة تلقائيًا.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">bootstrapApplication</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/platform-browser'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  provideResourceExtensions</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  withValueOnError</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/resource'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">bootstrapApplication</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">App</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideResourceExtensions</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">withValueOnError</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#56B6C2;--shiki-light:#0997B3">undefined</span><span style="color:#ABB2BF;--shiki-light:#383A42">))],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>مع وجود الإضافات العامة، يكفي تمرير الـ resource مباشرة إلى <code>extendResource</code> لتطبيقها:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /* ... */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> TodoList {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // Global extensions are applied automatically.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> todosResource </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    httpResource</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#FFDCBE;--shiki-light:#016A97">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos\`</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>أما إضافات كل resource على حدة فتُلحَق بعد الإضافات العامة:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /* ... */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> TodoList {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // Global extensions run first, then \`withPreviousValueOnLoading\`.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> todosResource </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> extendResource</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    httpResource</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Todo</span><span style="color:#FFDCBE;--shiki-light:#016A97">[]>(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#98C379;--shiki-light:#2F7D2E"> \`/api/todos\`</span><span style="color:#FFDCBE;--shiki-light:#016A97">),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    withPreviousValueOnLoading</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>تدرك <code>provideResourceExtensions</code> النطاق الذي تعمل فيه، وتُدمج مع الإضافات المسجّلة في الـ injectors الأعلى. فيمكن وضع الإعدادات الافتراضية على مستوى التطبيق، ثم تحسينها على مستوى الـ route أو الـ component دون التخلي عن إعدادات الـ injector الأعلى.</p>`;export{s as default};
