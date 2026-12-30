const d=`---
undefined
---

<h1 id="installation" data-id="installation">التثبيت</h1>
<h2 id="installing-with-ng-add" data-id="installing-with-ng-add">التثبيت بالأمر <code>ng add</code></h2>
<p>يمكنك تثبيت Store في مشروعك بالأمر <code>ng add</code> التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> add</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/store@latest</span></span></code></pre>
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
<td>مسار الـ module الذي تريد إضافة استيراد <code>StoreModule</code> إليه.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--project</code></td>
<td>اسم المشروع المعرّف في ملف <code>angular.json</code>، لمساعدة الأمر على إيجاد الـ module الذي سيُضاف إليه <code>StoreModule</code>.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--module</code></td>
<td>اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد <code>StoreModule</code> إليه. ويمكن أن يتضمن المسار النسبي للملف. مثال: <code>src/app/app.module.ts</code>.</td>
<td><code>string</code></td>
<td><code>app</code></td>
</tr>
<tr>
<td><code>--minimal</code></td>
<td>خيار لتوفير الإعداد الأدنى فقط لإدارة حالة الـ root. يسجّل <code>StoreModule.forRoot()</code> فقط في الـ <code>module</code> المحدد مع كائن فارغ، ومع الـ runtime checks الافتراضية.</td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>--statePath</code></td>
<td>مسار الملف الذي تُنشأ فيه الحالة.</td>
<td><code>string</code></td>
<td><code>reducers</code></td>
</tr>
<tr>
<td><code>--stateInterface</code></td>
<td>الـ type literal للواجهة المعرَّفة للحالة.</td>
<td><code>string</code></td>
<td><code>State</code></td>
</tr>
</tbody></table>
<p>يؤتمت هذا الأمر الخطوات التالية:</p><ol>
<li>تحديث <code>package.json</code> &gt; <code>dependencies</code> بإضافة <code>@ngrx/store</code>.</li>
<li>تشغيل <code>npm install</code> لتثبيت هذه الـ dependencies.</li>
<li>تحديث المصفوفة <code>imports</code> في <code>src/app/app.module.ts</code> بإضافة <code>StoreModule.forRoot({})</code></li>
<li>إذا كان المشروع يستخدم <code>standalone bootstrap</code>، فيضيف <code>provideStore()</code> إلى إعدادات التطبيق.</li>
</ol>
<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> add</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/store@latest</span><span style="color:#98C379;--shiki-light:#2F7D2E"> --no-minimal</span></span></code></pre>
<p>يؤتمت هذا الأمر الخطوات التالية:</p><ol>
<li>تحديث <code>package.json</code> &gt; <code>dependencies</code> بإضافة <code>@ngrx/store</code>.</li>
<li>تشغيل <code>npm install</code> لتثبيت هذه الـ dependencies.</li>
<li>إنشاء مجلد <code>src/app/reducers</code>، إلا إذا أُعطي خيار سطر الأوامر (flag) <code>statePath</code>، فيُنشأ المجلد بحسب قيمته.</li>
<li>إنشاء ملف <code>src/app/reducers/index.ts</code> يحتوي على واجهة <code>State</code> فارغة، وخريطة <code>reducers</code> فارغة، ومصفوفة <code>metaReducers</code> فارغة. وقد يُنشأ في مجلد آخر إذا أُعطي الخيار <code>statePath</code>.</li>
<li>تحديث المصفوفة <code>imports</code> في <code>src/app/app.module.ts</code> بإضافة <code>StoreModule.forRoot(reducers, { metaReducers })</code>. وإذا مرّرت خيارات فسيحاول الأمر تحديد الـ module الذي تشير إليه الخيارات وتحديثه.</li>
</ol>
<h2 id="manual-installation" data-id="manual-installation">التثبيت اليدوي</h2>
<p>يمكنك أيضًا تثبيت <code>@ngrx/store</code> يدويًا بأحد الأوامر التالية:</p><p><ngrx-docs-install package-name="@ngrx/store"></ngrx-docs-install></p>`;export{d as default};
