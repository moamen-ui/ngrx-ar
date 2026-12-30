const s=`---
undefined
---

<h1 id="select-style" data-id="select-style">select-style</h1>
<p>يمكن استخدام الـ selector إما مع <code>select</code> بوصفها pipeable operator، أو باستدعائها مباشرة على الـ store.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: نعم</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: نعم</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>هناك طريقتان لاختيار البيانات من الـ store: استخدام <code>this.store.select(selectorFn)</code>، أو استخدام الـ operator <code>this.store.pipe(select(selectorFn))</code>. وكلتاهما تُعدّ صحيحة، لكن الأولى مفضّلة لأنها تتطلب شيفرة أقل ولا تحتاج إلى استيراد الـ operator <code>selector</code>.</p><p>ولأن الاتساق مهم، تمنع هذه القاعدة استخدام الطريقتين معًا في المشروع نفسه.</p><p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  someData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">someData</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  otherData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">otherData</span><span style="color:#FFDCBE;--shiki-light:#016A97">));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Component {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  someData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">someData</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  otherData$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">otherData</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="rule-config" data-id="rule-config">إعداد القاعدة</h2>
<p>لضبط هذه القاعدة يمكنك تغيير النمط <code>mode</code> المفضّل لاستخدام الـ selectors، والقيم المسموحة هي <code>method</code> و<code>operator</code>.
والقيمة الافتراضية هي <code>method</code>.</p><p>لتفضيل صيغة <strong>method</strong> (<code>this.store.select(selector)</code>) استخدم:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">"rules"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "@ngrx/select-style"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">"warn"</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">"method"</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<p>ولتفضيل صيغة <strong>operator</strong> (<code>this.store.pipe(select(selector))</code>) استخدم:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">"rules"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "@ngrx/select-style"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">"warn"</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">"operator"</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
`;export{s as default};
