const d=`---
undefined
---

<h1 id="installation" data-id="installation">التثبيت</h1>
<h2 id="installing-with-ng-add" data-id="installing-with-ng-add">التثبيت بالأمر <code>ng add</code></h2>
<p>يمكنك تثبيت Effects في مشروعك بالأمر <code>ng add</code> التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> add</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/effects@latest</span></span></code></pre>
<h3 id="optional-ng-add-flags" data-id="optional-ng-add-flags">خيارات <code>ng add</code> الإضافية</h3>
<table>
<thead>
<tr>
<th>الخيار</th>
<th>الوصف</th>
<th>نوع القيمة</th>
<th>القيمة الافتراضية</th>
</tr>
</thead>
<tbody><tr>
<td><code>--path</code></td>
<td>مسار الـ module الذي تريد إضافة استيراد <code>EffectsModule</code> إليه.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--flat</code></td>
<td>يحدد ما إذا كان سيُنشأ مجلد لحفظ ملف الـ effects.</td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>--skipTests</code></td>
<td>عند ضبطه على <code>true</code> لا تُنشأ ملفات الاختبار.</td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>--project</code></td>
<td>اسم المشروع المعرّف في ملف <code>angular.json</code>، لمساعدة الأمر على إيجاد الـ module الذي سيُضاف إليه <code>EffectsModule</code>.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--module</code></td>
<td>اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد <code>EffectsModule</code> إليه. ويمكن أن يتضمن أيضًا المسار النسبي إلى الملف، مثل <code>src/app/app.module.ts</code></td>
<td><code>string</code></td>
<td><code>app</code></td>
</tr>
<tr>
<td><code>--minimal</code></td>
<td>عند ضبطه على <code>true</code> يوفّر الإعداد الأدنى فقط لـ root effects، إذ يسجّل <code>EffectsModule.forRoot()</code> في الـ <code>module</code> المحدد بمصفوفة فارغة.</td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>--group</code></td>
<td>يجمّع ملف الـ effects داخل مجلد <code>effects</code>.</td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
</tbody></table>
<p>يؤتمت هذا الأمر الخطوات التالية:</p><ol>
<li>تحديث <code>package.json</code> &gt; <code>dependencies</code> بإضافة <code>@ngrx/effects</code>.</li>
<li>تشغيل <code>npm install</code> لتثبيت هذه الـ dependencies.</li>
<li>تحديث المصفوفة <code>imports</code> في <code>src/app/app.module.ts</code> بإضافة <code>EffectsModule.forRoot([AppEffects])</code>. وإذا مرّرت خيارات فسيحاول الأمر تحديد الـ module الذي تشير إليه الخيارات وتحديثه.</li>
<li>إذا كان المشروع يستخدم <code>standalone bootstrap</code>، فيضيف <code>provideEffects()</code> إلى إعدادات التطبيق.</li>
</ol>
<h2 id="manual-installation" data-id="manual-installation">التثبيت اليدوي</h2>
<p>يمكنك أيضًا تثبيت <code>@ngrx/effects</code> يدويًا بأحد الأوامر التالية:</p><p><ngrx-docs-install package-name="@ngrx/effects"></ngrx-docs-install></p>`;export{d as default};
