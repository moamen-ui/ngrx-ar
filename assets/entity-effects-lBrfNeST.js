const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entity-effects" data-id="entity-effects">الـ Entity Effects</h1>
<p><strong>قيد الإنشاء</strong></p><p><strong><em>الـ effects</em></strong> وسيلة لإطلاق <em>side effects</em> بواسطة الـ <em>actions</em>.</p><p>من الـ <em>side effects</em> الشائعة والمرغوبة استدعاء HTTP غير متزامن (asynchronous) إلى الخادم (server) البعيد لجلب بيانات الـ entity أو حفظها.</p><p>تنفّذ effect واحدًا أو أكثر بمساعدة مكتبة <a href="guide/effects" dir="ltr">Effects</a> في NgRx.</p><p>يمكن للدالة (function) التي تنفّذ الـ effect أن تكتشف الـ <em>actions</em> التي عُمل لها dispatch إلى الـ <em>NgRx store</em> وتعالجها.
وبعد المعالجة، سواء كانت متزامنة (synchronous) أو غير متزامنة، يمكنها أن تعمل dispatch لـ action جديد أو أكثر إلى الـ <em>store</em>.</p><p>تنفّذ مكتبة NgRx Data effect باسم <code>persist$</code> في الصنف (class) <code>EntityEffects</code>.</p><p>تصفّي الدالة <code>persist$</code> قيم <code>EntityAction.op</code> معينة.
تتحول هذه القيم إلى طلبات (requests) HTTP من نوع GET وPUT وPOST وDELETE تحمل بيانات الـ entity.
وحين يستجيب الخادم، سواء بنجاح أو بخطأ، تعمل <code>persist$</code> dispatch لـ <code>EntityAction</code>s جديدة إلى الـ <em>store</em> مع بيانات الاستجابة (response) المناسبة.</p><h4 id="cancellation" data-id="cancellation">الإلغاء</h4>
<p>يمكنك محاولة إلغاء عملية حفظ بعمل dispatch لـ <code>EntityAction</code> من نوع <code>CANCEL_PERSIST</code> مع
<strong>correlation id</strong> الخاص بـ <em>persistence action</em> التي تريد إلغاءها.</p><p>يراقب <code>EntityCache.cancel$</code> هذا الـ action ويُمرَّر إلى
<code>EntityCache.persist$</code>، حيث يمكنه محاولة إلغاء استعلام أو عملية حفظ على الـ entity collection،
أو على الأقل منع استجابة الخادم (server) من تحديث الـ cache.</p><ngrx-docs-alert type="help">

<p>ليس واضحًا أن هذه فكرة جيدة أصلًا في عملية حفظ.
فلا يمكنك أن تطلب من الخادم الإلغاء بهذه الطريقة، ولا أن تعرف هل حفظ الخادم أم لم يحفظ.
ولا يمكنك كذلك الاعتماد على أن طلب الإلغاء سيُعالَج قبل أن يستلم العميل (client) استجابة الخادم
ويطبّق التغييرات على الخادم أو على الـ cache.</p><p>إذا ألغيت قبل وصول نتائج الخادم، فلن يحاول <code>EntityEffect</code> تحديث
الـ collection المخزّن في الـ cache بنتائج الخادم التي تصل متأخرة.
وسيُصدر الـ effect بدلًا من ذلك action باسم <code>CANCELED_PERSIST</code>.
يتجاهل الـ reducer الخاص بـ <code>EntityCollection</code> هذا الـ action، لكن يمكنك الاستماع إليه بين الـ actions في الـ store
وبذلك تعرف أن الإلغاء تحقق على جانب العميل.</p></ngrx-docs-alert>

<p><strong><em>المزيد عن الـ effects قريبًا</em></strong></p>`;export{e as default};
