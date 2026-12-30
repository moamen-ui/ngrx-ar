const o=`---
undefined
---

<ngrx-docs-alert type="help">

<p><strong><a href="guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.</strong></p><p>يوصي فريق NgRx باستخدام مكتبة <code>@ngrx/signals</code> لإدارة الحالة المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام <code>@ngrx/signals</code> في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.</p></ngrx-docs-alert>

<h1 id="comparison-of-componentstore-and-store" data-id="comparison-of-componentstore-and-store">مقارنة بين ComponentStore وStore</h1>
<p>صُمّم كلٌّ من ComponentStore والـ Store لإدارة الحالة (state) في تطبيق Angular، لكنهما يعالجان مشكلات مختلفة. المكتبتان مستقلتان إحداهما عن الأخرى، وبحسب عوامل كثيرة يُوصى باستخدام إحداهما أو الأخرى، أو حتى الاثنتين معًا.</p><p>من العوامل التي تؤثر في اختيار المكتبة (أو المكتبتين) ما يلي:</p><ul>
<li><strong>حجم التطبيق</strong>. كم عدد الـ components فيه؟</li>
<li><strong>ترابط التطبيق</strong>. هل هذه الـ components مرتبطة بعضها ببعض، أم أنها مجموعات مستقلة من الأشجار الفرعية للـ components؟</li>
<li><strong>عمق شجرة الـ components</strong>. كم مستوى عمق تضم شجرة الـ components؟</li>
<li><strong>ملكية الحالة</strong>. هل يمكن فصل ملكية الحالة بوضوح عند عُقد مختلفة من شجرة الـ components؟</li>
<li><strong>عمر الحالة</strong>. هل الحالة مطلوبة طوال عمر التطبيق، أم عند عرض بعض الصفحات فقط، ونريد تنظيفها تلقائيًا حين ينتقل المستخدم إلى مكان آخر؟</li>
<li><strong>متطلبات العمل</strong>. إلى أي مدى تكون كل متطلبات العمل مفهومة ونهائية قبل أن يبدأ تنفيذ التطبيق؟ وهل ستتغير باستمرار؟</li>
<li><strong>عمر التطبيق</strong>. هل هو منتج أدنى قابل للتطبيق (MVP) قصير العمر سيُستغنى عنه، أم حل لن يحتاج إلى كثير من الدعم أو التغيير بعد إصداره، أم منتج طويل الأمد سيتغير باستمرار تبعًا لتغيّر احتياجات العمل؟</li>
<li><strong>الـ APIs في الـ backend</strong>. هل للفريق تأثير في الـ backend أو الـ backends والـ APIs التي توفّرها؟</li>
</ul>
<p>وكلما طال عمر التطبيق وكبر حجمه، زادت الحاجة إلى الفصل بين طريقة جلب البيانات وطريقة عرض الـ components لها. وهذا يدفع إلى الفصل المبكر بين <em>&quot;Data Transfer Objects&quot;</em> (وتُعرف أيضًا باسم <em>&quot;Network Models&quot;</em>)، وهي النماذج المستخدمة للتواصل مع الـ backend، و_"View Models"_، وهي النماذج التي تستخدمها الـ components في الـ templates.</p><p>يتولى ComponentStore إدارة حالة أصغر وأكثر محلية. ومع أنه يمكن وجود عدة ComponentStores، فلا بد من فهم واضح لملكية الحالة في كل واحد منها.</p><h2 id="benefits-and-trade-offs" data-id="benefits-and-trade-offs">الفوائد والمقايضات</h2>
<p>لـ ComponentStore والـ Global Store فوائد كثيرة، ذُكر بعضها في <a href="guide/store/why#why-use-ngrx-store-for-state-management?">المقدمة</a>. فهما يساعدان على تنظيم الحالة (state)، ويسهّلان الـ migration إلى APIs جديدة، ويحصران التغييرات والـ side effects في مكان واحد، ويجعلان الـ components أصغر وأسهل في الاختبار وأفضل أداءً، لكنهما يضيفان في المقابل تعقيدًا إلى الشيفرة بسبب <strong>الوساطة</strong> (indirection).</p><ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> من المهم أن نفهم ما التكلفة ولماذا نضيفها.</p></ngrx-docs-alert>

<p>كلاهما يجلب <a href="https://medium.com/@thomasburlesonIA/push-based-architectures-with-rxjs-81b327d7c32d">بنية قائمة على الدفع (push-based)</a>، وهذه أول وساطة. فلم يعد بإمكان المطور أن يحصل على نتيجة استدعاء دالة (function) في الـ service، بل سيستمع إلى قيم الـ observables التي يعرضها ذلك الـ service. وفي المقابل لم يعد المطور بحاجة إلى الانشغال بما يغيّر الحالة، فكل ما يحتاج الـ component إلى معرفته أن شيئًا ما غيّرها. وإذا أراد الـ component تغيير الحالة بنفسه، فإنه يرسل رسالة بذلك (إما بعمل dispatch لـ action في الـ Store، أو باستدعاء <code>updater</code> أو <code>effect</code> في ComponentStore).</p><p>الـ actions هي الوساطة الثانية، وهي موجودة في الـ Global Store فقط. ولهذه الوساطة فوائد كثيرة، مثل:</p><ul>
<li>القدرة على تشغيل عدة effects/reducers في الوقت نفسه</li>
<li>قابلية أكبر للتوسع</li>
<li>أدوات DevTools مفيدة</li>
</ul>
<p>لا توجد هذه الوساطة في ComponentStore، لكنه يفقد بذلك الفوائد المذكورة أعلاه.</p><p>ويجب أن يكون حجم الحالة التي يعمل بها أصغر، وهذا يجلب مجموعة أخرى من الفوائد، مثل:</p><ul>
<li>يُنظَّف ComponentStore المرتبط بعقدة محددة في شجرة الـ components تلقائيًا عند تدمير تلك العقدة</li>
<li>الحالة مكتفية بذاتها تمامًا في كل ComponentStore، مما يتيح وجود عدة نسخ مستقلة من الـ component نفسه</li>
<li>يوفّر إدارة حالة أبسط للتطبيقات الصغيرة والمتوسطة الحجم</li>
</ul>
<ngrx-docs-alert type="help">

<p>الفرق بين فوائد الـ Stores ومقايضاتها يجعل الـ Global Store أنسب لإدارة الحالة العامة المشتركة، بينما يتفوق ComponentStore في إدارة الحالة المحلية المعزولة، وكذلك حالة واجهة المستخدم الخاصة بالـ component.</p></ngrx-docs-alert>

<p>بحسب احتياجات التطبيق، قد يختار المطور الـ Store أو ComponentStore، وفي التطبيقات الأكبر قد يختار الاثنين معًا: الـ Store <strong>و</strong>ComponentStore.</p><h2 id="state-ownership" data-id="state-ownership">ملكية الحالة</h2>
<p>يعمل الـ Global Store مع كائن (object) immutable <strong>واحد</strong> يضم كل الحالة (state) المشتركة في التطبيق. وفيه عدة reducers، يتولى كل واحد منها <strong>state slice</strong> معينًا.</p><p>كل ComponentStore مسؤول مسؤولية كاملة عن حالته الخاصة. وقد يوجد <strong>عدد كبير</strong> من ComponentStores المختلفة، لكن على كل واحد منها أن يخزّن حالته المنفصلة الخاصة به.</p><figure>
  <img src="images/guide/component-store/state-structure.png" alt="مقارنة بين موضع ملكية الحالة في NgRx Store وفي Component Store" width="100%" height="100%" />
</figure>

<h2 id="file-structure" data-id="file-structure">بنية الملفات</h2>
<p>يركّز ComponentStore على جزء أصغر من الحالة (state)، ولذلك ينبغي أن يضم الحالة نفسها وكذلك كل "وصفة" لكيفية تغييرها. فكل الـ <code>updater</code>s والـ <code>effect</code>s يجب أن تكون جزءًا من ComponentStore المسؤول عن تلك الحالة.</p><p>وهذا يجعل ComponentStore أقل قابلية للتوسع: فإذا كان في صنف (class) واحد updaters وeffects كثيرة جدًا، فسرعان ما يصبح غير مقروء.</p><p>وينبغي أن تكون الـ <code>select</code>ors المشتركة جزءًا من ComponentStore أيضًا، لكن الـ components التي تستهلكه قد تكون لها تفاصيلها الخاصة، مثل تجميع كل المعلومات التي يحتاج إليها <em>&quot;View Model&quot;</em> الخاص بها. وفي هذه الحالات لا بأس بإنشاء <code>ComponentStore<object></code> لا يدير حالة، ويضم عددًا من الـ selectors.</p><figure>
  <img src="images/guide/component-store/file-structure.png" alt="مقارنة بين بنية الملفات في NgRx Store وفي Component Store" width="100%" height="100%" />
</figure>
`;export{o as default};
