const d=`---
undefined
---

<h1 id="installation" data-id="installation">التثبيت</h1>
<h2 id="installing-with-ng-add" data-id="installing-with-ng-add">التثبيت بالأمر <code>ng add</code></h2>
<p>يمكنك تثبيت Router Store في مشروعك بالأمر <code>ng add</code> التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> add</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/router-store@latest</span></span></code></pre>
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
<td>مسار الـ module الذي تريد إضافة استيراد <code>StoreRouterConnectingModule</code> إليه.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--project</code></td>
<td>اسم المشروع المعرّف في ملف <code>angular.json</code>، لمساعدة الأمر على إيجاد الـ module الذي سيُضاف إليه <code>StoreRouterConnectingModule</code>.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--module</code></td>
<td>اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد <code>StoreRouterConnectingModule</code> إليه. ويمكن أن يتضمن أيضًا المسار النسبي إلى الملف، مثل <code>src/app/app.module.ts</code>.</td>
<td><code>string</code></td>
<td><code>app</code></td>
</tr>
</tbody></table>
<p>يؤتمت هذا الأمر الخطوات التالية:</p><ol>
<li>تحديث <code>package.json</code> &gt; <code>dependencies</code> بإضافة <code>@ngrx/router-store</code>.</li>
<li>تشغيل <code>npm install</code> لتثبيت هذه الـ dependencies.</li>
<li>إضافة <code>provideRouterStore()</code> افتراضيًا إلى <code>ApplicationConfig</code> في الملف <code>app.config.ts</code>. وإذا مرّرت خيارات، فسيحاول الأمر إيجاد الإعدادات المقابلة التي تحددها الخيارات وتحديثها.</li>
</ol>
<h2 id="manual-installation" data-id="manual-installation">التثبيت اليدوي</h2>
<p>يمكنك أيضًا تثبيت <code>@ngrx/router-store</code> يدويًا بأحد الأوامر التالية:</p><p><ngrx-docs-install package-name="@ngrx/router-store"></ngrx-docs-install></p>`;export{d as default};
