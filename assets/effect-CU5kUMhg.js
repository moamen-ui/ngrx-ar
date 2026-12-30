const e=`---
undefined
---

<h1 id="effect" data-id="effect">الـ effect</h1>
<hr>
<h2 id="overview" data-id="overview">نظرة عامة</h2>
<p>تنشئ ملف effects خاصًا بـ <code>@ngrx/effects</code>.</p><h2 id="command" data-id="command">الأمر</h2>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> effect</span><span style="color:#98C379;--shiki-light:#2F7D2E"> EffectName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h5 id="or" data-id="or">أو</h5>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> ef</span><span style="color:#98C379;--shiki-light:#2F7D2E"> EffectName</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [options]</span></span></code></pre>
<h2 id="options" data-id="options">الخيارات</h2>
<p>حدّد اسم المشروع الذي ستُنشأ فيه ملفات الـ effects.</p><ul>
<li><code>--project</code><ul>
<li>الاختصار: <code>-p</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>ضع ملف الـ effects داخل مجلد مبني على <code>name</code> الخاص بالـ effect.</p><ul>
<li><code>--flat</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>true</code></li>
</ul>
</li>
</ul>
<p>اجمع ملف الـ effects داخل مجلد <code>effects</code>.</p><ul>
<li><code>--group</code><ul>
<li>الاختصار: <code>-g</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>حدّد مسار ملف يحتوي على <code>Angular Module</code> وسيُضاف الـ effect إلى المصفوفة (array) <code>imports</code> فيه. وإذا لم يُضمَّن الخيار <code>--root</code>، فسيُسجَّل الـ effect باستخدام <code>EffectsModule.forFeature</code>.</p><ul>
<li><code>--module</code><ul>
<li>الاختصار: <code>-m</code></li>
<li>النوع: <code>string</code></li>
</ul>
</li>
</ul>
<p>عند استخدامه مع الخيار <code>--module</code>، يسجّل الـ effect داخل <code>Angular Module</code> باستخدام <code>EffectsModule.forRoot</code>.</p><ul>
<li><code>--root</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>يوفّر الحد الأدنى فقط من الإعداد للـ root effects. ولا يسجّل سوى <code>EffectsModule.forRoot()</code> في الـ module المحدد مع مصفوفة فارغة.</p><ul>
<li><code>--minimal</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>يحدد ما إذا كان الـ effect مربوطًا بـ actions نجاح استجابات الـ API وفشلها.</p><ul>
<li><code>--api</code><ul>
<li>الاختصار: <code>-a</code></li>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<p>أنشئ ملف spec إلى جانب ملف الـ effects.</p><ul>
<li><code>--skip-tests</code><ul>
<li>النوع: <code>boolean</code></li>
<li>الافتراضي: <code>false</code></li>
</ul>
</li>
</ul>
<h2 id="examples" data-id="examples">أمثلة</h2>
<p>أنشئ ملف <code>UserEffects</code> وسجّله داخل الـ Angular module الرئيسي ضمن الـ root effects.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> effect</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --root</span><span style="color:#98C379;--shiki-light:#2F7D2E"> -m</span><span style="color:#98C379;--shiki-light:#2F7D2E"> app.module.ts</span></span></code></pre>
<p>أنشئ ملف <code>UserEffects</code> داخل مجلد <code>user</code> وسجّله في الملف <code>user.module.ts</code> الموجود في المجلد نفسه.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> module</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --flat</span><span style="color:#56B6C2;--shiki-light:#0997B3"> false</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> effect</span><span style="color:#98C379;--shiki-light:#2F7D2E"> user/User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> -m</span><span style="color:#98C379;--shiki-light:#2F7D2E"> user.module.ts</span></span></code></pre>
<p>أنشئ ملف <code>UserEffects</code> داخل مجلد <code>effects</code> متداخل</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> generate</span><span style="color:#98C379;--shiki-light:#2F7D2E"> effect</span><span style="color:#98C379;--shiki-light:#2F7D2E"> User</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --group</span></span></code></pre>
`;export{e as default};
