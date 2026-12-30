const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="architecture-overview" data-id="architecture-overview">نظرة عامة على البنية</h1>
<p>ما عليك سوى أن تصف نموذج الـ entity الخاص بك لـ NgRx Data في بضعة أسطر من <a href="guide/data/entity-metadata">الـ metadata الخاصة بالـ entity</a>، وتترك المكتبة تنجز بقية العمل.</p><p>يحقن الـ component الخاص بك <strong><code>EntityCollectionService</code></strong> من NgRx Data، ويستدعي واحدة أو أكثر من دوال (functions) الأوامر القياسية لعمل dispatch للـ actions.</p><p>كما يعمل الـ component subscribe في واحد أو أكثر من الـ selectors من نوع <code>Observable</code> في الـ service، ليعالج بطريقة تفاعلية (reactive) تغييرات حالة (state) الـ entity الناتجة عن تلك الأوامر ويعرضها.</p><p>NgRx Data هو في حقيقته NgRx من الداخل، وتتدفق البيانات فيه على الطريقة المعتادة في NgRx.
يوضح المخطط التالي رحلة <code>EntityAction</code> خاص بالحفظ (persistence)،
مثل <code>QUERY_ALL</code> لنوع الـ entity المسمّى <code>Hero</code>.</p><figure>
  <img src="images/guide/data/action-flow.png" alt="مخطط التدفق">
</figure>

<ol>
<li><p>يستدعي الـ view/الـ component الدالة <a href="guide/data/entity-services" dir="ltr"><code>EntityCollectionService.getAll()</code></a>، التي تعمل dispatch للـ <a href="guide/data/entity-actions" dir="ltr">EntityAction</a> المسمّى <code>QUERY_ALL</code> الخاص بالـ hero إلى الـ store.</p></li>
<li><p>يبدأ NgRx عمله ...</p><ol>
<li><p>يقرأ <a href="guide/data/entity-reducer" dir="ltr">EntityReducer</a> في NgRx Data الخاصية <code>entityName</code> في الـ action (وهي <code>Hero</code> في هذا المثال)، ثم
يمرّر الـ action وحالة الـ entity collection الحالية إلى <code>EntityCollectionReducer</code> الخاص بالـ heroes.</p></li>
<li><p>يختار الـ collection reducer الـ case المناسب في switch بحسب الخاصية <code>entityOp</code> (العملية) في الـ action.
ويعالج ذلك الـ case الـ action وحالة الـ collection لينتج hero collection جديدًا (محدّثًا).</p></li>
<li><p>يحدّث الـ store الـ <em>entity cache</em> في شجرة الحالة بذلك الـ collection المحدَّث.</p></li>
<li><p>تكتشف الـ observable selectors في <em>NgRx</em> التغييرات (إن وُجدت)، وتبلّغ بها الـ subscribers في الـ view.</p></li>
</ol>
</li>
<li><p>بعد ذلك ينتقل الـ <code>EntityAction</code> الأصلي إلى <a href="guide/data/entity-effects" dir="ltr">EntityEffects</a>.</p></li>
<li><p>يختار الـ effect الـ <a href="guide/data/entity-dataservice" dir="ltr">EntityDataService</a> الخاص بنوع الـ entity هذا. ويرسل الـ data service طلب (request) HTTP إلى الخادم (server).</p></li>
<li><p>يحوّل الـ effect استجابة (response) HTTP إلى action جديد للنجاح (<em>success</em>) يحمل الـ heroes، أو إلى action للخطأ (<em>error</em>) إذا فشل الطلب.</p></li>
<li><p>تعمل <em>NgRx effects</em> dispatch لذلك الـ action إلى الـ store، فتتكرر الخطوة رقم 2 لتحديث الـ collection بالـ heroes وتحديث الـ view.</p></li>
</ol>
`;export{e as default};
