const s=`---
undefined
---

<h1 id="container" data-id="container">الـ container</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ component يُحقن فيه <code>Store</code> عبر الـ constructor. ويمكنك اختياريًا تحديد مسار الـ reducers ومسار واجهة (interface) الحالة (state) الخاصة بك.</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> container</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ComponentName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> co</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ComponentName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h3 id="general-options" data-id="general-options">الخيارات العامة</h3>
<p><a href="https://github.com/angular/angular-cli/wiki/generate-component#options">خيارات الـ component</a> في <code>Angular CLI</code>.</p><h2 id="container-options" data-id="container-options">خيارات الـ container</h2>
<p>حدّد مسار الملف الذي يحتوي على واجهة (interface) الحالة (state) المُصدَّرة</p><ul>
<li><code>--state</code><ul>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>حدّد اسم الواجهة المُصدَّرة الخاصة بالحالة</p><ul>
<li><code>--state-interface</code><ul>
<li>النوع: <code>string</code></li>
<li>الافتراضي: <code>State</code></li>
</ul>
</li>
</ul>
<p>يحدد ما إذا كان سيُنشأ اختبار وحدة (unit test) أو اختبار تكامل (integration test)</p><ul>
<li><code>--test-depth</code><ul>
<li>النوع: <code>string</code></li>
<li>القيم: <code>unit|integration</code></li>
<li>الافتراضي: <code>integration</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ container component باسم <code>UsersPage</code> مع استيراد الـ reducers الخاصة بك، وجعل نوع <code>Store</code> واجهة (interface) مخصصة اسمها <code>MyState</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> container</span><span style="color:#98C379;--shiki-light:#2F7D2E"> UsersPage</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --state</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducers/index.ts</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --state-interface</span><span style="color:#98C379;--shiki-light:#2F7D2E"> MyState</span></span></code></pre>
<p>إذا أردت إنشاء container مع ملف scss، فأضف <code>@ngrx/schematics:container</code> إلى <code>schematics</code> في ملف <code>angular.json</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">"schematics"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "@ngrx/schematics:container"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    "style"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#98C379;--shiki-light:#2F7D2E">"scss"</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
`;export{s as default};
