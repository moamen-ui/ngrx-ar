const e=`---
undefined
---

<h1 id="ngrx-store" data-id="ngrx-store"><bdi dir="ltr">@ngrx/store</bdi></h1>
<p>يوفّر Store إدارة للحالة (state) العامة في تطبيقات Angular، مبنية على RxJS ومستوحاة من Redux. وهو حاوية منضبطة للحالة، صُمّمت لتساعدك على كتابة تطبيقات عالية الأداء ومتسقة فوق Angular.</p><h2 id="key-concepts" data-id="key-concepts">المفاهيم الأساسية</h2>
<ul>
<li>تصف <a href="guide/store/actions">الـ actions</a> أحداثًا (events) فريدة، ويأتي الـ dispatch من الـ components والـ services.</li>
<li>تتولى معالجة تغييرات الحالة (state) دوال نقية (pure functions) تسمى <a href="guide/store/reducers">الـ reducers</a>، وهي تأخذ الحالة الحالية وآخر action لتحسب حالة جديدة.</li>
<li><a href="guide/store/selectors">الـ selectors</a> دوال نقية تُستخدم لاختيار أجزاء الحالة واشتقاقها وتركيبها.</li>
<li>يكون الوصول إلى الحالة عبر <code>Store</code>، وهو يعمل كـ observable للحالة وكـ observer للـ actions.</li>
</ul>
<h2 id="local-state-management" data-id="local-state-management">إدارة الحالة المحلية</h2>
<p>يُستخدم NgRx Store في المقام الأول لإدارة الحالة (state) العامة في التطبيق كله. وإذا احتجت إلى إدارة حالة مؤقتة أو حالة محلية خاصة بـ component، ففكّر في استخدام <a href="guide/signals" dir="ltr">NgRx Signals</a>.</p><h2 id="installation" data-id="installation">التثبيت</h2>
<p>تجد تعليمات التثبيت المفصلة في صفحة <a href="guide/store/install">التثبيت</a>.</p><h2 id="diagram" data-id="diagram">المخطط</h2>
<p>يمثّل المخطط التالي التدفق العام لحالة (state) التطبيق في NgRx.</p><figure>
  <img src="images/guide/store/state-management-lifecycle.png" alt="مخطط دورة حياة إدارة الحالة في NgRx" width="100%" height="100%" />
</figure>

<ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> كل <code>Actions</code> يُعمل لها dispatch داخل حالة التطبيق تعالجها <code>Reducers</code> أولًا دائمًا، قبل أن تتعامل معها <code>Effects</code> الخاصة بحالة التطبيق.</p></ngrx-docs-alert>

<h2 id="tutorial" data-id="tutorial">الدرس التطبيقي</h2>
<p>يوضح لك الدرس التالي كيف تدير حالة (state) عدّاد، وكيف تختارها وتعرضها داخل component في Angular.</p><p><ngrx-docs-stackblitz name="store" embedded></ngrx-docs-stackblitz></p><ol>
<li><p>أنشئ مشروعًا جديدًا باستخدام <ngrx-docs-stackblitz name="ngrx-start"></ngrx-docs-stackblitz>.</p></li>
<li><p>انقر بزر الفأرة الأيمن على المجلد <code>src</code> في StackBlitz وأنشئ ملفًا جديدًا باسم <code>counter.actions.ts</code> لوصف الـ actions الخاصة بالعدّاد: زيادة قيمته ونقصانها وإعادة ضبطها.</p></li>
</ol>
<ngrx-code-example header="src/counter.actions.ts" path="store/src/counter.actions.ts">

</ngrx-code-example>

<ol start="3">
<li>عرّف دالة (function) reducer تعالج التغييرات في قيمة العدّاد بناءً على الـ actions المُعطاة.</li>
</ol>
<ngrx-code-example header="src/counter.reducer.ts" path="store/src/counter.reducer.ts">

</ngrx-code-example>

<ol start="4">
<li>أضف الدالة <code>provideStore</code> إلى مصفوفة (array) <code>providers</code> في <code>ApplicationConfig</code> (داخل <code>app.config.ts</code>) مع كائن (object) يحتوي على <code>count</code> و<code>counterReducer</code> اللذين يديران حالة العدّاد. تسجّل الدالة <code>provideStore</code> الـ providers العامة اللازمة للوصول إلى <code>Store</code> في أنحاء تطبيقك كله.</li>
</ol>
<ngrx-code-example header="src/app.config.ts" path="store/src/app.config.ts">

</ngrx-code-example>

<ol start="5">
<li>أنشئ ملفًا جديدًا باسم <code>my-counter.component.ts</code> داخل مجلد باسم <code>my-counter</code> في المجلد <code>app</code>، يعرّف component جديدًا باسم <code>MyCounterComponent</code>. يعرض هذا الـ component أزرارًا تتيح للمستخدم تغيير حالة <code>count</code>. أضف أيضًا الـ template بصيغة HTML إلى الـ component باستخدام الخاصية (property) <code>template</code>. وإذا فضّلت استخدام ملف HTML خارجي للـ template، فأنشئ ملفًا باسم <code>my-counter.component.html</code> في المجلد نفسه وانقل شيفرة الـ template إليه، ثم عدّل الخاصية <code>templateUrl</code> في الـ component وفقًا لذلك.</li>
</ol>
<ngrx-code-example header="src/my-counter/my-counter.component.todo.ts" path="store/src/my-counter/my-counter.component.todo.ts">

</ngrx-code-example>

<ol start="6">
<li>أضف الـ component الجديد إلى مصفوفة imports في AppComponent وضعه في الـ template:</li>
</ol>
<ngrx-code-example header="src/app.component.ts" path="store/src/app.component.ts">

</ngrx-code-example>

<ol start="7">
<li>احقن الـ store في <code>MyCounterComponent</code> واربط الـ stream المسمّى <code>count$</code> بحالة <code>count</code> في الـ store. ثم اكتب محتوى <code>increment</code> و<code>decrement</code> و<code>reset</code>، بحيث تعمل كل منها dispatch لـ action إلى الـ store.</li>
</ol>
<ngrx-code-example header="src/my-counter/my-counter.component.ts" path="store/src/my-counter/my-counter.component.ts">

</ngrx-code-example>

<p>وهذا كل شيء! انقر أزرار الزيادة والنقصان وإعادة الضبط لتغيير حالة العدّاد.</p><p>دعنا نراجع ما فعلته:</p><ul>
<li>عرّفت actions للتعبير عن الأحداث (events).</li>
<li>عرّفت دالة reducer لإدارة حالة العدّاد.</li>
<li>سجّلت حاوية الحالة العامة، لتكون متاحة في أنحاء تطبيقك كله.</li>
<li>حقنت الـ service المسمّى <code>Store</code> لعمل dispatch للـ actions واختيار الحالة الحالية للعدّاد.</li>
</ul>
<h2 id="next-steps" data-id="next-steps">الخطوات التالية</h2>
<p>تعرّف على بنية تطبيق NgRx من خلال <a href="guide/store/actions">الـ actions</a> و<a href="guide/store/reducers">الـ reducers</a> و<a href="guide/store/selectors">الـ selectors</a>.</p>`;export{e as default};
