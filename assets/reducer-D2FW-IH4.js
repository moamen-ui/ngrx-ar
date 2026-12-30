const e=`---
undefined
---

<h1 id="reducer" data-id="reducer">الـ reducer</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ ملف reducer يحتوي على واجهة (interface) للحالة (state)،
وكائن (object) للحالة الابتدائية الخاصة بالـ reducer، ودالة (function) reducer.</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducer</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ReducerName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> r</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ReducerName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h3 id="options" data-id="options">الخيارات</h3>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ reducer.</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>ضع ملف الـ reducer داخل مجلد مبني على <code>name</code> الخاص بالـ reducer.</p><ul>
<li><code>--flat</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>true</code></li>
</ul>
</li>
</ul>
<p>اجمع ملف الـ reducer داخل مجلد <code>reducers</code>.</p><ul>
<li><code>--group</code><ul>
<li>الاختصار: <code>-g</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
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
<p>حدّد مسار ملف <code>reducers</code> يحتوي على واجهة (interface) للحالة (state) وخريطة كائنات (object map) من الـ reducers الخاصة بالـ actions. ستُستورد واجهة الـ reducer المنشأة وتُضاف إلى أول واجهة معرَّفة في الملف، وسيُستورد الـ reducer ويُضاف إلى أول كائن معرَّف بنوع <code>ActionReducerMap</code>.</p><ul>
<li><code>--reducers</code><ul>
<li>الاختصار: <code>-r</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>يحدد ما إذا كان يجب إضافة الـ actions الخاصة بنجاح استجابات الـ API وفشلها إلى الـ reducer.</p><ul>
<li><code>--api</code><ul>
<li>الاختصار: <code>-a</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>أنشئ ملف spec إلى جانب ملف الـ reducer.</p><ul>
<li><code>--skip-tests</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ ملف reducer باسم <code>User</code> وأضفه إلى خريطة الـ reducers المعرَّفة التي أُنشئت من <a href="guide/schematics/store#examples" dir="ltr">feature state</a>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducer</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --reducers</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducers/index.ts</span></span></code></pre>
<p>أنشئ ملف reducer باسم <code>User</code> داخل مجلد متداخل مبني على اسم الـ reducer.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducer</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span></code></pre>
<p>أنشئ reducer باسم <code>User</code> وسجّله داخل <code>Angular Module</code> في الملف <code>app.module.ts</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducer</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --module</span><span style="color:#98C379;--shiki-light:#2F7D2E"> app.module.ts</span></span></code></pre>
<p>أنشئ ملف reducer باسم <code>User</code> داخل مجلد <code>reducers</code> متداخل.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducer</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span></span></code></pre>
`;export{e as default};
