const s=`---
undefined
---

<h1 id="prefer-action-creator" data-id="prefer-action-creator">prefer-action-creator</h1>
<p>استخدام <code>action creator</code> أفضل من استخدام <code>Action class</code>.</p><ul>
<li><strong>النوع</strong>: اقتراح</li>
<li><strong>قابلة للإصلاح التلقائي</strong>: لا</li>
<li><strong>تقدّم اقتراحات</strong>: لا</li>
<li><strong>تتطلب فحص الأنواع</strong>: لا</li>
<li><strong>قابلة للضبط</strong>: لا</li>
</ul>
<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

<h2 id="rule-details" data-id="rule-details">تفاصيل القاعدة</h2>
<p>أمثلة على شيفرة <strong>غير صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Test </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Action {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  type </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '[Customer Page] Load Customer'</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Test </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ngrx</span><span style="color:#FFDCBE;--shiki-light:#016A97">.Action {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> type </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ActionTypes.success;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> payload</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Payload</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> loadUser</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'[User Page] Load User'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Test {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  type </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '[Customer Page] Load Customer'</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Test </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Action {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  member </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '[Customer Page] Load Customer'</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
