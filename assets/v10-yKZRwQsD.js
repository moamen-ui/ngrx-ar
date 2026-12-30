const s=`---
undefined
---

<h1 id="v10-update-guide" data-id="v10-update-guide">دليل التحديث إلى V10</h1>
<h2 id="angular-cli-update" data-id="angular-cli-update">التحديث بـ Angular CLI</h2>
<p>يدعم NgRx استخدام الأمر <code>ng update</code> في Angular CLI لتحديث الـ dependencies في مشروعك. وتُشغَّل schematics خاصة بالـ migration لتسهيل الترقية، وهي تصلح بعض التغييرات الكاسرة (breaking changes) تلقائيًا.</p><p>لتحديث الـ packages إلى آخر إصدار، نفّذ الأمر التالي.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> update</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/store@10</span></span></code></pre>
<h2 id="dependencies" data-id="dependencies">الـ dependencies</h2>
<p>يتطلب الإصدار 10 الحد الأدنى التالي من الإصدارات:</p><ul>
<li>Angular بإصدار 10.x</li>
<li>Angular CLI بإصدار 10.x</li>
<li>TypeScript بإصدار 3.9.x</li>
<li>RxJS بإصدار 6.5.x</li>
</ul>
<h2 id="breaking-changes" data-id="breaking-changes">التغييرات الكاسرة</h2>
<h3 id="ngrx-effects" data-id="ngrx-effects"><bdi dir="ltr">@ngrx/effects</bdi></h3>
<h4 id="stricter-effects-typing" data-id="stricter-effects-typing">أنواع أكثر صرامة للـ effects</h4>
<p>أصبح إرجاع observable من نوع <code>EMPTY</code> دون <code>{ dispatch: false }</code> يُنتج الآن خطأ في الأنواع (type error).</p><p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">someEffect$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> EMPTY</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">someEffect$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> EMPTY</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { dispatch: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span></code></pre>
<h3 id="ngrx-schematics" data-id="ngrx-schematics"><bdi dir="ltr">@ngrx/schematics</bdi></h3>
<h4 id="skiptest-option-is-removed" data-id="skiptest-option-is-removed">إزالة الخيار <code>skipTest</code></h4>
<p>أُعيدت تسمية الخيار <code>skipTest</code> إلى <code>skipTests</code>.</p><p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> container</span><span style="color:#98C379;--shiki-light:#2F7D2E"> UsersPage</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --skipTest</span></span></code></pre>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> container</span><span style="color:#98C379;--shiki-light:#2F7D2E"> UsersPage</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --skipTests</span></span></code></pre>
`;export{s as default};
