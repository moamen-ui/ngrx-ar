const s=`---
undefined
---

<h1 id="prefer-action-creator-in-dispatch" data-id="prefer-action-creator-in-dispatch">prefer-action-creator-in-dispatch</h1>
<p>استخدام <code>action creator</code> داخل <code>dispatch</code> أفضل من استخدام <code>object</code> أو <code>Action</code> القديم.</p><ul>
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

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">store$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> CustomAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">());</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">new</span><span style="color:#ABB2BF;--shiki-light:#383A42"> AuthActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">Login</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#FFB871;--shiki-light:#986801">type</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'custom'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span></code></pre>
</ngrx-code-example>

<p>أمثلة على شيفرة <strong>صحيحة</strong> حسب هذه القاعدة:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">store$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(BookActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">load</span><span style="color:#ABB2BF;--shiki-light:#383A42">());</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.store$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(AuthActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">Login</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#FFB871;--shiki-light:#986801">payload</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }));</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
