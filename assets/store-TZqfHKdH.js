const e=`---
undefined
---

<h1 id="store" data-id="store">الـ store</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ الإعداد الابتدائي لإدارة الحالة (state) وتسجّل feature states جديدة. وتسجّل تكامل <code>@ngrx/store-devtools</code>، وتنشئ ملف إدارة الحالة الذي يحتوي على واجهة (interface) الحالة، وخريطة الكائنات (object map) من الـ reducers الخاصة بالـ actions، وأي meta-reducers مرتبطة بها.</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> store</span><span style="color:#98C379;--shiki-light:#2F7D2E"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> st</span><span style="color:#98C379;--shiki-light:#2F7D2E"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h2 id="options" data-id="options">الخيارات</h2>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الحالة (state).</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>حدّد مسار ملف يحتوي على <code>Angular Module</code> وسيُضاف الـ feature state إلى المصفوفة (array) <code>imports</code> فيه باستخدام <code>StoreModule.forFeature</code> أو <code>StoreModule.forRoot</code>.</p><ul>
<li><code>--module</code><ul>
<li>الاختصار: <code>-m</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>عند استخدامه مع الخيار <code>--module</code>، يسجّل الحالة داخل <code>Angular Module</code> باستخدام <code>StoreModule.forRoot</code>. ويجب ألا يُستخدم الخيار <code>--root</code> إلا لإعداد providers العامة الخاصة بـ <code>@ngrx/store</code>.</p><ul>
<li><code>--root</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>يوفّر الحد الأدنى فقط من الإعداد لإدارة حالة الـ root. ولا يسجّل سوى <code>StoreModule.forRoot()</code> في الـ module المحدد مع كائن (object) فارغ، وفحوصات runtime الافتراضية.</p><ul>
<li><code>--minimal</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>حدّد المجلد الذي ستُنشأ فيه ملفات الحالة.</p><ul>
<li><code>--state-path</code><ul>
<li>النوع: <code>string</code></li>
<li>الافتراضي: <code>reducers</code></li>
</ul>
</li>
</ul>
<p>حدّد اسم الواجهة (interface) المُصدَّرة الخاصة بالحالة. وعند التعريف مع الخيار <code>--root</code>، يُستخدم اسم الـ store لتحديد اسم الواجهة.</p><ul>
<li><code>--state-interface</code><ul>
<li>النوع: <code>string</code></li>
<li>الافتراضي: <code>State</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ ملفات إدارة الحالة الابتدائية وسجّلها داخل <code>app.module.ts</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> store</span><span style="color:#98C379;--shiki-light:#2F7D2E"> State</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --root</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --module</span><span style="color:#98C379;--shiki-light:#2F7D2E"> app.module.ts</span></span></code></pre>
<p>أنشئ feature state باسم <code>Admin</code> داخل المجلد <code>admin</code> وسجّله في الملف <code>admin.module.ts</code> الموجود في المجلد نفسه.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> module</span><span style="color:#98C379;--shiki-light:#2F7D2E"> admin</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> store</span><span style="color:#98C379;--shiki-light:#2F7D2E"> admin/Admin</span><span style="color:#98C379;--shiki-light:#2F7D2E"> -m</span><span style="color:#98C379;--shiki-light:#2F7D2E"> admin.module.ts</span></span></code></pre>
<p>أنشئ ملفات إدارة الحالة الابتدائية داخل مجلد <code>store</code> وسجّلها داخل <code>app.module.ts</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> store</span><span style="color:#98C379;--shiki-light:#2F7D2E"> State</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --root</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --state-path</span><span style="color:#98C379;--shiki-light:#2F7D2E"> store</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --module</span><span style="color:#98C379;--shiki-light:#2F7D2E"> app.module.ts</span></span></code></pre>
`;export{e as default};
