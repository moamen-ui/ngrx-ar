const e=`---
undefined
---

<h1 id="feature" data-id="feature">الـ feature</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ مجموعة feature تضم ملفات <code>actions</code> و<code>effects</code> و<code>reducer</code> و<code>selectors</code>. استخدمها لبناء منطقة feature جديدة توفّر جزءًا جديدًا من الحالة (state).</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> feature</span><span style="color:#98C379;--shiki-light:#2F7D2E"> FeatureName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> f</span><span style="color:#98C379;--shiki-light:#2F7D2E"> FeatureName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h2 id="options" data-id="options">الخيارات</h2>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ feature.</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>ضع ملفات الـ feature داخل مجلد مبني على <code>name</code> الخاص بالـ feature.</p><ul>
<li><code>--flat</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>true</code></li>
</ul>
</li>
</ul>
<p>اجمع ملفات الـ feature داخل مجلداتها الخاصة بها.</p><ul>
<li><code>--group</code><ul>
<li>الاختصار: <code>-g</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>حدّد مسار ملف يحتوي على <code>Angular Module</code> وسيُضاف الـ reducer الخاص بالـ feature إلى المصفوفة (array) <code>imports</code> فيه باستخدام <code>StoreModule.forFeature</code>.</p><ul>
<li><code>--module</code><ul>
<li>الاختصار: <code>-m</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>حدّد مسار ملف <code>reducers</code> يحتوي على واجهة (interface) للحالة (state) وخريطة كائنات (object map) من الـ reducers الخاصة بالـ actions. ستُستورد واجهة الـ feature المنشأة وتُضاف إلى أول واجهة معرَّفة في الملف، وسيُستورد الـ reducer الخاص بالـ feature ويُضاف إلى أول كائن معرَّف بنوع <code>ActionReducerMap</code>.</p><ul>
<li><code>--reducers</code><ul>
<li>الاختصار: <code>-r</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>يحدد ما إذا كانت ستُنشأ <code>actions</code> و<code>reducer</code> و<code>effects</code> الخاصة بنجاح استجابات الـ API وفشلها ضمن هذا الـ feature.</p><ul>
<li><code>--api</code><ul>
<li>الاختصار: <code>-a</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>أنشئ ملفات spec مرتبطة بملفات الـ feature.</p><ul>
<li><code>--skip-tests</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ مجموعة feature باسم <code>User</code> وسجّلها داخل <code>Angular Module</code>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> feature</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> -m</span><span style="color:#98C379;--shiki-light:#2F7D2E"> app.module.ts</span></span></code></pre>
<p>أنشئ مجموعة feature باسم <code>User</code> وأضفها إلى مجموعة reducers معرَّفة.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> feature</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --reducers</span><span style="color:#98C379;--shiki-light:#2F7D2E"> reducers/index.ts</span></span></code></pre>
<p>أنشئ مجموعة feature باسم <code>User</code> داخل مجلد <code>user</code> وسجّلها في الملف <code>user.module.ts</code> الموجود في المجلد <code>user</code> نفسه.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> module</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> feature</span><span style="color:#98C379;--shiki-light:#2F7D2E"> user/User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> -m</span><span style="color:#98C379;--shiki-light:#2F7D2E"> user.module.ts</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span></span></code></pre>
<p>أنشئ مجموعة feature باسم <code>User</code> بملفات <code>actions</code> و<code>effects</code> و<code>reducer</code> و<code>selectors</code> موضوعة داخل مجلداتها الخاصة بها.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> feature</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span></span></code></pre>
`;export{e as default};
