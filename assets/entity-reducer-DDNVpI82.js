const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entity-reducer" data-id="entity-reducer">الـ Entity Reducer</h1>
<p>الـ <em>Entity Reducer</em> هو الـ <em>master reducer</em> لكل الـ entity collections في الـ entity cache المحفوظ في الـ store.</p><p><a id="reducer-factory"></a></p><p>لا يوجد في المكتبة نوع (type) مسمّى للـ entity reducer.
بل تعتمد على <code>EntityCacheReducerFactory.create()</code> لإنتاج ذلك الـ reducer،
وهو <code>ActionReducer<EntityCache, EntityAction></code> من NgRx.</p><p>تأخذ دالة (function) الـ reducer هذه حالة (state) <code>EntityCache</code> وaction من نوع <code>EntityAction</code>،
وتُرجع حالة <code>EntityCache</code>.</p><p>يستجيب الـ reducer إما لـ <a href="#entity-cache-actions">action على مستوى EntityCache</a> (وهذا نادر)
أو لـ <code>EntityAction</code> يستهدف entity collection (وهذا هو المعتاد).
أما بقية أنواع <code>Action</code> فتُتجاهل، ويُرجع الـ reducer الحالة المعطاة كما هي.</p><ngrx-docs-alert type="help">

<p>يصفّي الـ reducer الـ actions تحديدًا بحسب خاصية (property) <code>entityType</code> في الـ action.
ويعامل أي action له خاصية <code>entityType</code> على أنه <code>EntityAction</code>.</p></ngrx-docs-alert>

<p>المهمة الأساسية للـ <em>entity reducer</em> هي:</p><ul>
<li>استخراج الـ <code>EntityCollection</code> الخاص بنوع الـ entity الذي يخصه الـ action من الحالة.</li>
<li>إنشاء entity collection جديد <a href="#initialize">مُهيَّأ</a> عند الحاجة.</li>
<li>الحصول على الـ <code>EntityCollectionReducer</code> لذلك النوع من الـ entity أو إنشاؤه.</li>
<li>استدعاء الـ <em>entity collection reducer</em> مع الـ entity collection والـ action.</li>
<li>استبدال الـ <em>entity collection</em> في <code>EntityCache</code> بالـ entity collection الجديد الذي يُرجعه الـ <em>entity collection reducer</em>.</li>
</ul>
<h2 id="entitycollectionreducers" data-id="entitycollectionreducers">الـ <em>EntityCollectionReducers</em></h2>
<p>يطبّق الـ <code>EntityCollectionReducer</code> الـ <em>actions</em> على <code>EntityCollection</code> في <code>EntityCache</code> المحفوظ في الـ <em>store الخاص بـ NgRx</em>.</p><p>يوجد دائمًا reducer لكل نوع (type) entity معيّن.
يحتفظ <code>EntityCollectionReducerFactory</code> بسجل لها.
وإذا لم يجد reducer لنوع الـ entity، <a href="#collection-reducer-factory">ينشئ واحدًا</a> بمساعدة
<code>EntityCollectionReducerFactory</code> المحقون، ويسجّله
ليتمكن من استخدامه مرة أخرى في المرة التالية.</p><p><a id="register"></a></p><h3 id="register-custom-reducers" data-id="register-custom-reducers">تسجيل الـ reducers المخصصة</h3>
<p>يمكنك إنشاء reducer مخصص لنوع (type) entity
وتسجيله مباشرةً عبر <code>EntityCollectionReducerRegistry.registerReducer()</code>.</p><p>ويمكنك تسجيل عدة reducers مخصصة في الوقت نفسه
باستدعاء <code>EntityCollectionReducerRegistry.registerReducers(reducerMap)</code>، حيث
<code>reducerMap</code> كائن (object) يضم الـ reducers، مفتاح كل منها هو <em>اسم نوع الـ entity</em>.</p><p><a id="collection-reducer-factory"></a></p><h2 id="default-entitycollectionreducer" data-id="default-entitycollectionreducer">الـ <em>EntityCollectionReducer</em> الافتراضي</h2>
<p>ينشئ <code>EntityCollectionReducerFactory</code> reducer افتراضيًا يستفيد من
قدرات <code>EntityAdapter</code> في NgRx،
ويسترشد بـ <a href="guide/data/entity-metadata">الـ entity metadata</a> الخاص بالتطبيق.</p><p>يقرر الـ reducer الافتراضي ما يفعله بناءً على الخاصية (property) <code>EntityAction.op</code>، ويتوقع أن تكون قيمتها السلسلة النصية (string) عضوًا في <code>EntityOp</code> enum.</p><p>تُتجاهل كثير من قيم <code>EntityOp</code>؛ إذ يُرجع الـ reducer
الـ <em>entity collection</em> كما هو.</p><p>فبعض العمليات الخاصة بالحفظ، مثلًا،
مقصود بها أن يعالجها <a href="guide/data/entity-effects">الـ effect المسمّى <code>persist$</code></a> في NgRx Data.
وهي لا تحدّث بيانات الـ collection (إلا ربما لتبديل العلامة <code>loading</code>).</p><p>وبعضها الآخر يضيف الـ entities إلى الـ collection أو يحدّثها أو يزيلها منها.</p><ngrx-docs-alert type="help">

<p>تذكّر أن استخدام كائنات (objects) immutable مبدأ أساسي في نمط <em>redux/NgRx</em>.
لا تغيّر هذه الـ reducers فعليًا الـ entity collection الأصلي ولا أيًّا من الكائنات فيه.
فهي تنشئ نسخة من الـ entity collection وتحدّث فقط نسخ الكائنات داخله.</p></ngrx-docs-alert>

<p>راجع <a href="guide/entity/adapter#adapter-collection-methods">دوال (functions) الـ collection في <code>EntityAdapter</code></a> في NgRx Entity للاطلاع على دليل أساسي لعمليات
تعديل الـ cache التي ينفّذها الـ <em>entity collection reducer</em> الافتراضي.</p><p>الصنف (class) <code>EntityCollectionReducerFactory</code> واختباراته هما المرجع الحاسم لكيفية عمل الـ reducer الافتراضي فعليًا.</p><p><a id='initialize'></a></p><h2 id="initializing-collection-state" data-id="initializing-collection-state">تهيئة حالة الـ collection</h2>
<p>يضيف <code>NgRxDataModule</code> <code>EntityCache</code> فارغًا إلى الـ store الخاص بـ NgRx Data.
لا توجد أي collections في هذا الـ cache.</p><p>إذا لم يجد الـ <code>EntityReducer</code> الرئيسي entity collection لنوع (type) الـ entity الذي يخصه الـ <em>action</em>،
فإنه ينشئ entity collection جديدًا مُهيَّأً بمساعدة <code>EntityCollectionCreator</code> الذي حُقن في <code>EntityCacheReducerFactory</code>.</p><p>يُرجع الـ <em>creator</em> entity collection مُهيَّأً من <code>initialState</code> في <code>EntityDefinition</code> الخاص بالـ entity.
وإذا لم يكن لنوع الـ entity تعريف (definition) أو لم تكن لتعريفه قيمة للخاصية (property) <code>initialState</code>،
فإن الـ creator يُرجع <code>EntityCollection</code>.</p><p>ثم يمرّر الـ <em>entity reducer</em> الـ entity collection الجديد في الوسيط (argument) <code>state</code> الخاص بالـ <em>entity collection reducer</em>.</p><p><a id="customizing"></a></p><h2 id="customizing-entity-reducer-behavior" data-id="customizing-entity-reducer-behavior">تخصيص سلوك الـ entity reducer</h2>
<p>يمكنك <em>استبدال</em> أي entity collection reducer عن طريق <a href="#register">تسجيل بديل مخصص</a>.</p><p>ويمكنك <em>استبدال</em> الـ <em>entity reducer</em> الافتراضي
بتوفير بديل مخصص لـ <a href="#collection-reducer-factory" dir="ltr"><code>EntityCollectionReducerFactory</code></a>.</p><p>بل يمكنك <em>استبدال</em> الـ <em>entity reducer</em> الرئيسي
بتوفير بديل مخصص لـ <a href="#reducer-factory" dir="ltr"><code>EntityCacheReducerFactory</code></a>.</p><p>لكنك سترغب في كثير من الأحيان في توسيع collection reducer بمنطق reducer إضافي يعمل قبله أو بعده.</p><p><a name="entity-cache-actions"></a></p><h2 id="entitycache-level-actions" data-id="entitycache-level-actions">الـ actions على مستوى EntityCache</h2>
<p>بضعة actions تستهدف الـ entity cache ككل.</p><p>يستبدل <code>SET_ENTITY_CACHE</code> الـ cache بالكامل بالكائن (object) الموجود في الـ payload الخاص بالـ action،
وهو ما يعيد تهيئة الـ entity cache فعليًا إلى حالة (state) معروفة.</p><p>يستبدل <code>MERGE_ENTITY_CACHE</code> entity collections محددة في الـ entity cache الحالي
بنظيراتها الموجودة في الـ payload الخاص بالـ action.
ويترك الـ collections الحالية الأخرى كما هي.</p><ngrx-docs-alert type="help">

<p>انظر <code>entity-reducer.spec.ts</code> لأمثلة على هذه الـ actions.</p></ngrx-docs-alert>

<p>قد تكون هذه الـ actions جزءًا من خطتك لدعم سيناريوهات العمل دون اتصال، أو للتراجع عن التغييرات في عدة collections في الوقت نفسه.</p><p>فمثلًا، يمكنك عمل subscribe في الـ selector المسمّى <code>EntityServices.entityCache$</code>.
وعندما يتغير الـ cache، يمكنك
عمل serialization للـ cache وحفظه في local storage في المتصفح.
وربما تريد استخدام <em>debounce</em> لعدة ثوانٍ لتقليل كثرة التحديثات.</p><p>وفي وقت لاحق، عند إعادة تشغيل التطبيق، يمكنك عمل dispatch لـ action <code>SET_ENTITY_CACHE</code> لتهيئة الـ entity cache حتى أثناء انقطاع الاتصال.
أو يمكنك عمل dispatch لـ <code>MERGE_ENTITY_CACHE</code> لإعادة collections محددة إلى حالة معروفة، كما في
سيناريوهات التعافي من الأخطاء أو سيناريوهات &quot;ماذا لو&quot;.</p><ngrx-docs-alert type="error">

<p><strong>مهم</strong>: <em>يستبدل</em> <code>MERGE_ENTITY_CACHE</code> الـ collections المخزّنة حاليًا بالـ entity collections الموجودة في الـ payload الخاص به.
وهو لا <em>يدمج</em> entities الـ collections الموجودة في الـ payload مع الـ collections الحالية كما قد يوحي اسمه.
وقد نعيد النظر في ذلك ونفعله مستقبلًا.</p></ngrx-docs-alert>

<p>إذا أردت إنشاء actions إضافية على مستوى الـ cache كله ومعالجتها،
ففكّر في استخدام <em>EntityCache MetaReducer</em> الموصوف في القسم التالي.</p><h2 id="metareducers" data-id="metareducers">الـ <em>MetaReducers</em></h2>
<p>يدعم <code>NgRx/store</code> الـ <a href="guide/store/metareducers" dir="ltr"><strong>MetaReducers</strong></a> التي يمكنها فحص الـ actions المارّة عبر الـ store ومعالجتها، وربما تغيير الحالة (state) في الـ store.</p><p>الـ <em>MetaReducer</em> دالة (function) تأخذ reducer وتُرجع reducer.
يركّب NgRx هذه الـ reducers مع غيرها من الـ reducers في سلسلة مسؤوليات (chain of responsibility).</p><p>يستدعي NgRx الـ reducer الذي يُرجعه الـ MetaReducer كما يستدعي أي reducer،
ويستدعيه بكائن (object) الحالة وبالـ action.</p><p>يستطيع الـ MetaReducer أن يفعل ما يشاء بالحالة والـ action.
فيمكنه تدوين الـ action في السجل، أو معالجته بنفسه، أو التفويض إلى الـ reducer الوارد، أو إجراء معالجة لاحقة للحالة المحدّثة، أو كل ما سبق.</p><ngrx-docs-alert type="help">

<p>تذكّر أن الـ actions نفسها immutable. لا تغيّر الـ action!</p></ngrx-docs-alert>

<p>وكما في كل reducer، فإن الحالة الممرّرة إلى الـ reducer الخاص بـ MetaReducer هي فقط
الجزء من الـ store الذي يقع ضمن نطاق ذلك الـ reducer.</p><p>يدعم NgRx Data مستويين من الـ MetaReducer:</p><ol>
<li><em>EntityCache MetaReducer</em>، ونطاقه الـ entity cache بالكامل</li>
<li><em>EntityCollection MetaReducer</em>، ونطاقه collection محدد.</li>
</ol>
<p><a id='cache-meta-reducers'></a></p><h3 id="entity-cache-metareducers" data-id="entity-cache-metareducers">الـ Entity Cache <em>MetaReducers</em></h3>
<p>يساعدك <strong>EntityCache MetaReducer</strong> على فحص الـ actions التي تؤثر في <em>الـ entity cache بالكامل</em> وتطبيقها.
فقد تضيف actions مخصصة و_EntityCache MetaReducer_ لتحديث عدة collections في
الوقت نفسه.</p><p>يجب أن يستوفي الـ reducer الخاص بـ <em>EntityCache MetaReducer</em> ثلاثة شروط:</p><ol>
<li>أن يُرجع دائمًا الـ entity cache بالكامل.</li>
<li>أن يُرجع نتيجته بصورة متزامنة (synchronous)، دون انتظار استجابات الخادم (server responses).</li>
<li>ألا يعدّل قيمة الـ action الأصلي نفسها (mutate)؛ استنسخه لتغييره.</li>
</ol>
<ngrx-docs-alert type="help">

<p>ننوي شرح كيفية ذلك في تحديث للتوثيق.
وحاليًا، انظر <code>entity-data.module.spec.ts</code> في NgRx Data للاطلاع على أمثلة.</p></ngrx-docs-alert>

<h3 id="entity-collection-metareducers" data-id="entity-collection-metareducers">الـ Entity Collection <em>MetaReducers</em></h3>
<p>يأخذ <strong>entity collection <em>MetaReducer</em></strong> الـ <em>entity collection reducer</em> كوسيط (argument) له، ويُرجع
<em>entity collection reducer</em> جديدًا.</p><p>يستقبل الـ reducer الجديد وسيطي <code>EntityCollection</code> و<code>EntityAction</code> اللذين كانا سيذهبان إلى الـ reducer الأصلي.</p><p>ويمكنه أن يفعل بهذين الوسيطين ما يشاء، مثل:</p><ul>
<li>تدوين الـ action في السجل،</li>
<li>تحويل الـ action إلى action مختلف (للـ entity collection نفسه)،</li>
<li>استدعاء الـ reducer الأصلي،</li>
<li>إجراء معالجة لاحقة لنتائج الـ reducer الأصلي.</li>
</ul>
<p>يجب أن يستوفي الـ entity collection reducer الجديد ثلاثة شروط:</p><ol>
<li>أن يُرجع دائمًا <code>EntityCollection</code> للـ entity نفسه.</li>
<li>أن يُرجع نتيجته بصورة متزامنة (synchronous)، دون انتظار استجابات الخادم (server responses).</li>
<li>ألا يعدّل قيمة الـ action الأصلي نفسها؛ استنسخه لتغييره.</li>
</ol>
<h4 id="compared-to-store-metareducers" data-id="compared-to-store-metareducers">مقارنة بالـ Store MetaReducers</h4>
<p>مع أن <em>entity collection MetaReducer</em> مبني على <code>MetaReducer</code> الخاص بـ NgRx Store ("<em>Store MetaReducer</em>&quot;)، فإنه يختلف عنه اختلافًا جوهريًا من عدة جوانب.</p><p>يستهدف <em>Store MetaReducer</em> الـ <em>store reducers</em> على نطاق واسع.
فهو يغلّف الـ <em>store reducers</em>، ويرى <em>كل الـ actions</em>، ويمكنه تحديث <em>أي حالة (state) ضمن نطاقه</em>.</p><p>لكن <em>Store MetaReducer</em> لا يرى <em>entity collection reducer</em> ولا يغلّفه.
فهذه الـ <em>entity collection reducers</em> داخلية في <em>EntityCache Reducer</em> المسجّل مع الـ feature الخاص بـ NgRx Data.</p><p>أما <em>entity collection MetaReducer</em> فيركّز تركيزًا ضيقًا على التعامل مع <em>entity collection</em> واحد مستهدف.
وهو يغلّف <em>كل الـ entity collection reducers</em>.</p><p>لاحظ أنه لا يستطيع الوصول إلى collections أخرى، ولا إلى الـ entity cache، ولا إلى أي حالة أخرى في الـ store.
وإذا احتجت إلى <em>MetaReducer</em> يعمل عبر عدة collections، فجرّب <a href="#cache-meta-reducers" dir="ltr">EntityCache MetaReducer</a>
الموصوف أعلاه.</p><h4 id="provide-entity-metareducers-to-the-factory" data-id="provide-entity-metareducers-to-the-factory">توفير الـ Entity <em>MetaReducers</em> للـ factory</h4>
<p>أنشئ واحدًا أو أكثر من <em>entity collection MetaReducers</em>
وأضفها إلى مصفوفة (array).</p><p>وفّر هذه المصفوفة باستخدام الـ injection token المسمّى <code>ENTITY_COLLECTION_META_REDUCERS</code>
في المكان الذي تستورد فيه <code>NgRxDataModule</code>.</p><p>يحقنها <code>EntityCollectionReducerRegistry</code> ويركّب
مصفوفة الـ <em>MetaReducers</em> في <em>meta-MetaReducer</em> واحد.
وتغلّف الـ <em>MetaReducers</em> الأسبق في المصفوفة الـ <em>MetaReducers</em> التي تليها.</p><p>عندما يسجّل الـ factory <code>EntityCollectionReducer</code>، بما في ذلك الـ reducers التي ينشئها،
فإنه يغلّف ذلك الـ reducer في الـ <em>meta-MetaReducer</em> قبل
إضافته إلى سجله.</p><p>كل <code>EntityAction</code> بعد الـ dispatch إلى الـ store يمر عبر هذا الغلاف في طريق دخوله إلى الـ reducers الخاصة بكل entity وخروجه منها.</p><ngrx-docs-alert type="help">

<p>ننوي شرح كيفية إنشاء الـ <em>entity collection MetaReducers</em> وتوفيرها في تحديث للتوثيق.
وحاليًا، انظر <code>entity-reducer.spec.ts</code> للاطلاع على أمثلة.</p></ngrx-docs-alert>
`;export{e as default};
