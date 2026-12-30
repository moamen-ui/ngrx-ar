const t=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entity-collection" data-id="entity-collection">الـ Entity Collection</h1>
<p>تحتفظ مكتبة NgRx Data بـ <em>cache</em> (<code>EntityCache</code>) يضم الـ <em>entity collections</em> لكل <em>نوع entity</em> في الـ <em>NgRx store</em>.</p><p>يطبّق الـ <em>entity collection</em> واجهة (interface) <code>EntityCollection</code> لنوع الـ entity.</p><table>
<thead>
<tr>
<th>الخاصية</th>
<th>المعنى</th>
</tr>
</thead>
<tbody><tr>
<td><code>ids</code></td>
<td>قيم المفتاح الأساسي بترتيب الفرز الافتراضي</td>
</tr>
<tr>
<td><code>entities</code></td>
<td>خريطة من المفتاح الأساسي إلى قيم بيانات الـ entity</td>
</tr>
<tr>
<td><code>filter</code></td>
<td>معايير التصفية التي يحددها المستخدم</td>
</tr>
<tr>
<td><code>loaded</code></td>
<td>هل مُلئت المجموعة (collection) بواسطة QueryAll؛ تُفرض القيمة false بعد المسح</td>
</tr>
<tr>
<td><code>loading</code></td>
<td>هل يجري حاليًا انتظار وصول نتائج الاستعلام من الخادم (server)</td>
</tr>
<tr>
<td><code>changeState</code></td>
<td>عند تفعيل <a href="guide/data/entity-change-tracker">تتبّع التغييرات</a>، تكون <code>ChangeStates</code> الخاصة بالـ entities غير المحفوظة</td>
</tr>
</tbody></table>
<p>يمكنك توسيع أنواع الـ entity بـ <em>خصائص (properties) إضافية</em> عبر
<a href="guide/data/entity-metadata#additionalcollectionstate">بيانات الـ entity الوصفية (metadata)</a>.</p>`;export{t as default};
