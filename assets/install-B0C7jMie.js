const d=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="installation" data-id="installation">التثبيت</h1>
<h2 id="installing-with-ng-add" data-id="installing-with-ng-add">التثبيت بالأمر <code>ng add</code></h2>
<p>يمكنك تثبيت مكتبة Data في مشروعك بالأمر <code>ng add</code> التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> add</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/data@latest</span></span></code></pre>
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
<td><code>--project</code></td>
<td>اسم المشروع المعرَّف في <code>angular.json</code>، ويساعد في تحديد الـ module الذي ستُضاف إليه <code>EntityDataModule</code>.</td>
<td><code>string</code></td>
<td></td>
</tr>
<tr>
<td><code>--module</code></td>
<td>اسم الملف الذي يحتوي على الـ module الذي تريد إضافة استيراد <code>EntityDataModule</code> إليه. يمكن أن يتضمن أيضًا المسار النسبي للملف، مثل <code>src/app/app.module.ts</code>.</td>
<td><code>string</code></td>
<td><code>app</code></td>
</tr>
<tr>
<td><code>--effects</code></td>
<td>إذا كانت القيمة <code>false</code> فسيُستخدم الـ module المسمّى <code>EntityDataModuleWithoutEffects</code> بدلًا من <code>EntityDataModule</code> الافتراضي.</td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>--migrateNgRxData</code></td>
<td>إذا كانت القيمة <code>true</code> فسيُستبدل الـ module المسمّى <code>ngrx-data</code> بالـ module المسمّى <code>@ngrx/data</code>.</td>
<td><code>boolean</code></td>
<td><code>false</code></td>
</tr>
<tr>
<td><code>--entityConfig</code></td>
<td>إذا كانت القيمة <code>false</code> فلن يُنشأ ملف <code>entity-metadata</code> ولن يُصرَّح عنه.</td>
<td><code>boolean</code></td>
<td><code>true</code></td>
</tr>
</tbody></table>
<p>يؤتمت هذا الأمر الخطوات التالية:</p><ol>
<li>تحديث <code>package.json</code> &gt; <code>dependencies</code> بإضافة <code>@ngrx/data</code>.</li>
<li>تنفيذ <code>npm install</code> لتثبيت هذه الـ dependencies.</li>
<li>تحديث المصفوفة (array) <code>imports</code> في <code>src/app/app.module.ts</code> بإضافة <code>EntityDataModule</code> أو <code>EntityDataModuleWithoutEffects</code>، بحسب قيمة الخيار <code>effects</code>.</li>
</ol>
<p>وعند استخدام الخيار <code>migrateNgRxData</code> تُنفَّذ الخطوتان التاليتان أيضًا:</p><ol>
<li>حذف <code>ngrx-data</code> من <code>package.json</code> &gt; <code>dependencies</code>.</li>
<li>إعادة تسمية أنواع (types) <code>ngrx-data</code> إلى الأنواع المطابقة لها في <code>@ngrx/data</code>.</li>
</ol>
<h2 id="manual-installation" data-id="manual-installation">التثبيت اليدوي</h2>
<p>يمكنك أيضًا تثبيت <code>@ngrx/data</code> يدويًا بأحد الأوامر التالية:</p><p><ngrx-docs-install package-name="@ngrx/data"></ngrx-docs-install></p>`;export{d as default};
