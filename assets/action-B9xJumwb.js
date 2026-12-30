const i=`---
undefined
---

<h1 id="action" data-id="action">الـ action</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ ملف actions يحتوي على action تجريبي، معرَّف بالدالة (function) <code>createActionGroup</code>.</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> action</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ActionName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> a</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ActionName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h3 id="options" data-id="options">الخيارات</h3>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ actions.</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>حدّد المسار الذي سيُنشأ فيه ملف الـ actions.</p><ul>
<li><code>--path</code><ul>
<li>النوع: <code>string</code></li>
<li>الصيغة: <code>path</code></li>
<li>ظاهر: <code>false</code></li>
<li>الافتراضي: <code>working directory</code></li>
</ul>
</li>
</ul>
<p>ضع ملف الـ actions داخل مجلد مبني على <code>name</code> الخاص بالـ action.</p><ul>
<li><code>--flat</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>true</code></li>
</ul>
</li>
</ul>
<p>اجمع ملف الـ actions داخل مجلد <code>actions</code>.</p><ul>
<li><code>--group</code><ul>
<li>الاختصار: <code>-g</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>يحدد ما إذا كانت ستُنشأ الـ actions الخاصة بنجاح استجابات الـ API وفشلها.</p><ul>
<li><code>--api</code><ul>
<li>الاختصار: <code>-a</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>حدّد البادئة (prefix) الخاصة بالـ actions.</p><ul>
<li><code>--prefix</code><ul>
<li>النوع: <code>string</code></li>
<li>الافتراضي: <code>load</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ ملف actions باسم <code>User</code> مع ملف spec مرتبط به.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> action</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span></span></code></pre>
<p>أنشئ ملف actions باسم <code>User</code> داخل مجلد متداخل</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> action</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span></code></pre>
<p>أنشئ ملف actions باسم <code>User</code> داخل مجلد <code>actions</code> متداخل</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> action</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span></span></code></pre>
`;export{i as default};
