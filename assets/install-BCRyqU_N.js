const a=`---
undefined
---

<h1 id="installation" data-id="installation">التثبيت</h1>
<h2 id="installing-with-ng-add" data-id="installing-with-ng-add">التثبيت بالأمر <code>ng add</code></h2>
<p>يمكنك جعل <code>@ngrx/schematics</code> الـ collection الافتراضي لتطبيقك بالأمر <code>ng add</code> التالي <a href="https://angular.dev/cli/add" target="_blank">(التفاصيل هنا)</a>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> add</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/schematics@latest</span></span></code></pre>
<p>ينفّذ هذا الأمر الخطوات التالية تلقائيًا:</p><ol>
<li>يضيف <code>@ngrx/schematics</code> إلى <code>angular.json</code> &gt; <code>cli > schematicCollections</code>. وإذا لم يكن <code>schematicCollections</code> موجودًا، فسيُنشأ.</li>
</ol>
<h2 id="manual-installation" data-id="manual-installation">التثبيت اليدوي</h2>
<p>يمكنك أيضًا تثبيت <code>@ngrx/schematics</code> يدويًا باستخدام أحد الأوامر التالية:</p><p><ngrx-docs-install package-name="@ngrx/schematics" npm-flags="--save-dev" yarn-flags="--dev"></ngrx-docs-install></p>`;export{a as default};
