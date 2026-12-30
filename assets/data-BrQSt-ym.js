const i=`---
undefined
---

<h1 id="data" data-id="data">الـ data</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ نموذج (model) الـ data entity والـ service الخاص به.</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> data</span><span style="color:#98C379;--shiki-light:#2F7D2E"> EntityName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> dt</span><span style="color:#98C379;--shiki-light:#2F7D2E"> EntityName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h3 id="options" data-id="options">الخيارات</h3>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ entity.</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>ضع ملفات الـ data entity داخل مجلد مبني على <code>data</code>.</p><ul>
<li><code>--flat</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>true</code></li>
</ul>
</li>
</ul>
<p>اجمع ملفات الـ data entity داخل مجلد <code>data</code>.</p><ul>
<li><code>--group</code><ul>
<li>الاختصار: <code>-g</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>أنشئ ملف spec إلى جانب ملفات الـ data entity.</p><ul>
<li><code>--skip-tests</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<h4 id="examples" data-id="examples">أمثلة</h4>
<p>أنشئ ملفات data entity باسم <code>User</code> مع ملف spec مرتبط بها.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> data</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span></span></code></pre>
<p>أنشئ ملفات data entity باسم <code>User</code> داخل مجلد متداخل</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> data</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span></code></pre>
<p>أنشئ ملف data entity باسم <code>User</code> داخل مجلد <code>data</code> متداخل</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> data</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span></span></code></pre>
`;export{i as default};
