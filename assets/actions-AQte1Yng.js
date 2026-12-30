const o=`---
undefined
---

<h1 id="router-actions" data-id="router-actions">Router Actions</h1>
<p>يوفّر Router Store خمسة actions للتنقل يُعمل لها dispatch بترتيب محدد. ويحدّث الـ <code>routerReducer</code> الذي يوفّره Router Store حالته بأحدث حالة (state) للـ router تأتي من هذه الـ actions. ونوصي افتراضيًا باستخدام الدوال (functions) التي نوفّرها لإنشاء الـ actions.</p><h2 id="actions" data-id="actions">الـ actions</h2>
<h3 id="routerrequestaction" data-id="routerrequestaction">routerRequestAction</h3>
<p>عند بداية كل تنقل، يعمل الـ router dispatch لـ action من نوع <code>ROUTER_REQUEST</code>.</p><h3 id="routernavigationaction" data-id="routernavigationaction">routerNavigationAction</h3>
<p>أثناء التنقل، وقبل تشغيل أي guards أو resolvers، يعمل الـ router dispatch لـ action من نوع <code>ROUTER_NAVIGATION</code>.</p><p>إذا أردت أن يُعمل dispatch للـ <code>ROUTER_NAVIGATION</code> بعد تشغيل الـ guards أو الـ resolvers، فغيّر توقيت الـ action الخاص بالتنقل (Navigation Action Timing).</p><h3 id="routernavigatedaction" data-id="routernavigatedaction">routerNavigatedAction</h3>
<p>بعد نجاح التنقل، يعمل الـ router dispatch لـ action من نوع <code>ROUTER_NAVIGATED</code>.</p><h3 id="routercancelaction" data-id="routercancelaction">routerCancelAction</h3>
<p>عند إلغاء التنقل، مثلًا لأن أحد الـ guards يمنع المستخدم من الوصول إلى الصفحة المطلوبة، يعمل الـ router dispatch لـ action من نوع <code>ROUTER_CANCEL</code>.</p><p>يحتوي الـ action على حالة (state) الـ store قبل التنقل. ويمكنك استخدامها لاستعادة اتساق الـ store.</p><h3 id="routererroraction" data-id="routererroraction">routerErrorAction</h3>
<p>عند حدوث خطأ أثناء التنقل، يعمل الـ router dispatch لـ action من نوع <code>ROUTER_ERROR</code>.</p><p>يحتوي الـ action على حالة (state) الـ store قبل التنقل. ويمكنك استخدامها لاستعادة اتساق الـ store.</p><ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> يمكنك أيضًا الاستمرار في استخدام نوع الـ action (action type)، وهي الطريقة التي كانت معتمدة قبل ظهور الـ action creators في NgRx. وإذا كنت تبحث عن أمثلة على أنواع الـ actions، فزر التوثيق الخاص بـ <a href="https://v7.ngrx.io/guide/router-store/actions">الإصدارات 7.x وما قبلها</a>.</p></ngrx-docs-alert>

<h2 id="order-of-actions" data-id="order-of-actions">ترتيب الـ actions</h2>
<p>عند النجاح:</p><ul>
<li><code>ROUTER_REQUEST</code></li>
<li><code>ROUTER_NAVIGATION</code></li>
<li><code>ROUTER_NAVIGATED</code></li>
</ul>
<p>عند الخطأ / الإلغاء (مع توقيت مبكر للـ action الخاص بالتنقل):</p><ul>
<li><code>ROUTER_REQUEST</code></li>
<li><code>ROUTER_NAVIGATION</code></li>
<li><code>ROUTER_CANCEL</code> / <code>ROUTER_ERROR</code></li>
</ul>
<p>عند الخطأ / الإلغاء (مع توقيت متأخر للـ action الخاص بالتنقل):</p><ul>
<li><code>ROUTER_REQUEST</code></li>
<li><code>ROUTER_CANCEL</code> / <code>ROUTER_ERROR</code></li>
</ul>
`;export{o as default};
