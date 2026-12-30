const e=`---
undefined
---

<h1 id="entity" data-id="entity">الـ entity</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ مجموعة من ملفات الـ entity لإدارة مجموعة (collection) باستخدام <code>@ngrx/entity</code>، تشمل مجموعة من <code>actions</code> الجاهزة، و<code>model</code> للمجموعة، و<code>reducer</code> مع selectors للحالة (state).</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> entity</span><span style="color:#98C379;--shiki-light:#2F7D2E"> EntityName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> en</span><span style="color:#98C379;--shiki-light:#2F7D2E"> EntityName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h2 id="options" data-id="options">الخيارات</h2>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ entity.</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>ضع ملف الـ effects داخل مجلد مبني على <code>name</code> الخاص بالـ entity.</p><ul>
<li><code>--flat</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>true</code></li>
</ul>
</li>
</ul>
<p>حدّد مسار ملف يحتوي على <code>Angular Module</code> وسيُضاف الـ reducer الخاص بالـ entity إلى المصفوفة (array) <code>imports</code> فيه باستخدام <code>StoreModule.forFeature</code>.</p><ul>
<li><code>--module</code><ul>
<li>الاختصار: <code>-m</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>حدّد مسار ملف <code>reducers</code> يحتوي على واجهة (interface) للحالة (state) وخريطة كائنات (object map) من الـ reducers الخاصة بالـ actions. ستُستورد واجهة الـ entity المنشأة وتُضاف إلى أول واجهة معرَّفة في الملف، وسيُستورد الـ reducer الخاص بالـ entity ويُضاف إلى أول كائن معرَّف بنوع <code>ActionReducerMap</code>.</p><ul>
<li><code>--reducers</code><ul>
<li>الاختصار: <code>-r</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>أنشئ ملفات spec مرتبطة بملفات الـ entity.</p><ul>
<li><code>--skip-tests</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ مجموعة ملفات entity باسم <code>User</code> وأضفها إلى خريطة الـ reducers المعرَّفة التي أُنشئت من <a href="guide/schematics/store#examples" dir="ltr">feature state</a>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> entity</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --reducers</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducers/index.ts</span></span></code></pre>
<p>أنشئ مجموعة ملفات entity باسم <code>User</code> داخل مجلد متداخل.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> entity</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span></code></pre>
<p>أنشئ مجموعة ملفات entity باسم <code>User</code> وسجّلها داخل <code>Angular Module</code> في الملف <code>app.module.ts</code> كـ feature state.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> entity</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> -m</span><span style="color:#98C379;--shiki-light:#2F7D2E"> app.module.ts</span></span></code></pre>
`;export{e as default};
