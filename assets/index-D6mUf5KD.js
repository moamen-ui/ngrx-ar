const t=`---
undefined
---

<h1 id="ngrx-entity" data-id="ngrx-entity"><bdi dir="ltr">@ngrx/entity</bdi></h1>
<p>Entity State adapter لإدارة مجموعات (collections) السجلات.</p><p>يوفّر Entity الـ API للتعامل مع مجموعات الـ entities والاستعلام عنها.</p><ul>
<li>يقلل الـ boilerplate عند إنشاء reducers تدير مجموعة من النماذج (models).</li>
<li>يوفّر عمليات CRUD عالية الأداء لإدارة مجموعات الـ entities.</li>
<li>adapters قابلة للتوسعة وآمنة الأنواع (type-safe) لاختيار معلومات الـ entities.</li>
</ul>
<h2 id="installation" data-id="installation">التثبيت</h2>
<p>تجد تعليمات التثبيت التفصيلية في صفحة <a href="guide/entity/install">التثبيت</a>.</p><h2 id="entity-and-class-instances" data-id="entity-and-class-instances">الـ entity ونسخ الأصناف</h2>
<p>يشجّع Entity على استخدام كائنات (objects) JavaScript العادية عند إدارة المجموعات. <em>تُحوَّل نسخ أصناف (classes) ES6 إلى كائنات JavaScript عادية عند إدارة الـ entities في مجموعة</em>. وهذا يمنحك بعض الضمانات عند إدارة هذه الـ entities:</p><ol>
<li>ضمان ألا تحتوي بنى البيانات الموجودة في الحالة (state) على منطق بنفسها، مما يقلل احتمال أن تعدّل قيمها بنفسها (mutate).</li>
<li>ستكون الحالة دائمًا serializable، مما يتيح لك تخزينها وإعادة تحميلها من آليات تخزين المتصفح مثل local storage.</li>
<li>يمكن فحص الحالة عبر Redux Devtools.</li>
</ol>
<p>وهذا أحد <a href="guide/store/why">المبادئ الأساسية</a> في NgRx. كما يقدّم <a href="https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state">توثيق Redux</a> مزيدًا من التوضيح لهذا القيد.</p>`;export{t as default};
