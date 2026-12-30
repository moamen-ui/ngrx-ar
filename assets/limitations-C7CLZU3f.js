const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="ngrx-data-limitations" data-id="ngrx-data-limitations">قيود NgRx Data</h1>
<p>تفتقر مكتبة NgRx Data إلى كثير من إمكانات نظام <a href="#alternatives">إدارة entities متكامل</a>.</p><p>وقد تتمكن من التحايل على بعض هذه القيود دون جهد كبير،
خصوصًا حين تكون العيوب مشكلة في عدد قليل من أنواع الـ entities فقط.</p><p>تسرد هذه الصفحة كثيرًا من القيود الجادة التي لاحظناها بأنفسنا.</p><p>لو كان علاجها سهلًا لفعلنا ذلك من قبل.
فأحيانًا توجد حلول مقبولة ومعروفة جيدًا لكنها تتطلب جهدًا أكبر قليلًا.
وبعض الحلول معقد أكثر من اللازم أو ضعيف الأداء.
وفي بعض الحالات لا تتوفر لدينا أي أفكار جيدة.</p><p>وإذا وُجد اهتمام كافٍ بـ NgRx Data هذا، فنحن نرغب في معالجة بعض هذه المشكلات.
ونحتاج إلى مساعدتك.</p><h2 id="deep-entity-cloning" data-id="deep-entity-cloning">النسخ العميق للـ entities</h2>
<p>تفترض هذه المكتبة (مثل مكتبة NgRx <a href="guide/entity" dir="ltr">Entity</a>
التي تعتمد عليها) أن قيم خصائص (properties) الـ entities
أنواع بيانات بسيطة مثل السلاسل النصية (strings) والأرقام والتواريخ.</p><p>ولا شيء يفرض هذا الافتراض.
فكثير من الـ web APIs تُرجع بيانات entities ذات خصائص معقدة.
وقد تكون قيمة الخاصية <em>نوعًا قيميًا (value type)</em> (مثل <em>نوع المال</em> الذي يجمع بين مؤشر العملة والمبلغ).
وقد تكون ذات بنية متداخلة (nested) (مثل العنوان).</p><p>تنسخ هذه المكتبة بيانات الـ entities في الـ collections نسخًا سطحيًا (shallow clone).
ولا تنسخ الخصائص المعقدة أو المتداخلة أو المصفوفات (arrays).
وعليك أنت إجراء اختبارات المساواة العميقة والنسخ العميق <em>قبل</em> أن تطلب من NgRx Data حفظ البيانات.</p><h2 id="non-normalized-server-responses" data-id="non-normalized-server-responses">استجابات الخادم غير المسطّحة</h2>
<p>تُرجع كثير من الـ query APIs حزمة entities تضم بيانات لأنواع entities مختلفة كثيرة.</p><p>لا تتعامل هذه المكتبة إلا مع الاستجابات (responses) التي تحتوي على entity واحد أو على مصفوفة (array) من الـ entities من النوع نفسه.
وعندما تعتمد نمط <em>redux</em>، يُتوقع منك أن «تسطّح» بنية (normalize) بيانات الـ entities
كما تفعل في <em>قاعدة بيانات علائقية</em>.</p><p>وتفتقر هذه المكتبة إلى الأدوات التي تساعدك على تفكيك بيانات استجابة الخادم وتسطيحها.</p><h2 id="entity-relationships-and-navigation" data-id="entity-relationships-and-navigation">علاقات الـ entities والتنقل بينها</h2>
<p>ترتبط الـ entities ببعضها غالبًا عبر <em>المفاتيح الخارجية (foreign keys)</em>.
ويمكن تمثيل هذه العلاقات برسم بياني موجَّه، وفيه دورات في أحيان كثيرة.</p><p>لا تعرف هذه المكتبة <em>العلاقات</em> و_المفاتيح الخارجية_ التي قد تكون ضمنية في بيانات الـ entities.
وعليك أنت أن تستفيد من هذه العلاقات والمفاتيح بنفسك.</p><p>وتمثيل العلاقات ليس سهلًا.</p><p>فقد تكون للـ entity من النوع <code>Customer</code> علاقة واحد إلى متعدد مع الـ entities من النوع <code>Order</code>.
وللـ entity من النوع <code>Order</code> خاصية <code>order.customer</code> قيمتها المفتاح الأساسي
للـ <code>Customer</code> الأب.</p><p>ولكل <code>Order</code> عناصر <code>LineItems</code> مرتبطة به.
وللـ <code>LineItems</code> علاقة واحد إلى واحد مع <code>Product</code>.
وهكذا دواليك.</p><p>وهناك أنواع أخرى من العلاقات (cardinalities) يجب النظر فيها (واحد إلى صفر، واحد إلى صفر أو متعدد، متعدد إلى متعدد، وغيرها).
ويتطلب الحل الجيد توسيع <code>EntityMetadata</code> بحيث يحدد العلاقات وأنواعها ومفاتيحها الخارجية.</p><p>وقد يكون مناسبًا بناء أصناف (classes) لـ <code>Customer</code> و<code>Order</code>
فيها خصائص (properties) للتنقل بين الـ entities (<em>navigation properties</em>).
وقد يرجّح منطق المجال في النموذج التنقل في اتجاه واحد في بعض الحالات
والتنقل في الاتجاهين في حالات أخرى.</p><p>ويجب أن نكون مستعدين لأي ترتيب للتحميل.
فقد تصل <em>الطلبات (orders)</em> قبل <em>العملاء (customers)</em> الذين تتبعهم.
والحل الجيد يتسامح مع ذلك، فيُنشئ الروابط ويفكّها من جديد
كلما دخلت الـ entities إلى الـ cache وخرجت منه.</p><p>وستوجد سلاسل تنقل طويلة (<code>Customer <-> Order <-> <-> LineItem <-> Product <-> Supplier</code>).
فكيف ينبغي تنفيذها؟</p><p>أحد الأساليب هو الجمع بين خصائص <em>selectors من نوع Observable</em> هكذا</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">orders$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> combineLatest</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFB871;--shiki-light:#986801">currentCustomerId$</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">orders$</span><span style="color:#ABB2BF;--shiki-light:#383A42">]).</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  map</span><span style="color:#ABB2BF;--shiki-light:#383A42">(([customerId, orders]) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    orders.</span><span style="color:#E06C75;--shiki-light:#8A5C00">filter</span><span style="color:#ABB2BF;--shiki-light:#383A42">((o) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> o.customerId </span><span style="color:#FFACE6;--shiki-light:#A626A4">===</span><span style="color:#FFB871;--shiki-light:#986801"> customerId</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  )</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<ngrx-docs-alert type="help">

<p>سنستكشف هذا الأسلوب والأساليب المنافسة له في تحديث لاحق للتوثيق.</p></ngrx-docs-alert>

<h2 id="client-side-primary-key-generation" data-id="client-side-primary-key-generation">توليد المفتاح الأساسي من جهة العميل</h2>
<p>أنت المسؤول عن تعيين المفتاح الأساسي لأي entity تنشئها.</p><p>إذا كان الخادم هو من يوفّر المفتاح، فيمكنك إرسال الـ entity الجديد إلى الخادم
والاعتماد عليه ليعيده إليك مع المفتاح الذي عيّنه له.
وعليك أنت تنسيق هذه الدورة.</p><p>والأفضل بكثير أن يعيّن العميل المفتاح.
فبذلك تستطيع إنشاء سجلات جديدة دون اتصال، أو التعافي إذا انقطع اتصالك بالخادم
في وقت غير مناسب أثناء الحفظ.</p><p>ومن السهل توليد مفتاح <em>guid</em> (أو <em>uuid</em>) جديد.
أما توليد مفاتيح عددية أو دلالية فأصعب كثيرًا،
لأنك تحتاج إلى طريقة محكمة تضمن عدم تكرارها.</p><p>والمفاتيح التي يوفّرها الخادم تعقّد كثيرًا صيانة cache من الـ entities المترابطة.
فعليك أن تجد طريقة لإبقاء الـ entities المرتبطة معًا إلى أن تتمكن من حفظها.</p><p>وتوليد المفاتيح المؤقتة أحد الأساليب. لكنه يتطلب منطقًا معقدًا لتصحيح المفاتيح (key-fixup)
يستبدل المفاتيح المؤقتة في <em>خصائص (properties) المفاتيح الخارجية</em>
بالمفاتيح الدائمة التي يوفّرها الخادم.</p><h2 id="data-integrity-rules" data-id="data-integrity-rules">قواعد سلامة البيانات</h2>
<p>تحكم الـ entities في الغالب قواعد تحقق داخل الـ entity الواحد وبين الـ entities.
فقد تكون الخاصية <code>Customer.name</code> مطلوبة.
ويجب أن يكون <code>Order.shipDate</code> بعد <code>Order.orderDate</code>.
وقد يجب أن يوجد الـ <code>Order</code> الأب لأي <code>LineItem</code>.</p><p>يمكنك دمج قواعد التحقق في منطق تطبيقك،
لكن عليك فعل ذلك دون مساعدة مكتبة <code>NgRx Data</code>.</p><p>وسيكون رائعًا لو عرفت المكتبة هذه القواعد (في <code>EntityMetadata</code> مثلًا)، ونفّذت قواعد التحقق في الأوقات المناسبة، وعرضت أخطاء التحقق على الشاشة، ومنعت حفظ الـ entities التي فيها أخطاء.</p><p>وقد تصبح هذه ميزات في إصدار مستقبلي من هذه المكتبة.</p><p><a name="serialization"></a></p><h2 id="server-client-entity-mapping" data-id="server-client-entity-mapping">مطابقة الـ entities بين الخادم والعميل</h2>
<p>قد يختلف تمثيل الـ entity على الخادم عنه على العميل.</p><p>ربما تكون أسماء الخصائص (properties) في الـ entity على العميل بصيغة camelCase بينما هي على الخادم بصيغة PascalCase.
وربما تُكتب خاصية على الخادم بإملاء مختلف عنه على العميل.
وربما ينبغي أن تحتوي الـ entity على العميل خصائص لا مكان لها في الـ entity على الخادم (أو العكس).</p><p>يمكنك اليوم تحويل البيانات في الاتجاهين بـ <a href="https://angular.dev/guide/http/interceptors" dir="ltr"><code>HttpClient</code> interceptors</a>.
لكن يبدو أن هذه مشكلة يسهل علاجها وبشفافية أكبر لو كانت ميزة في <code>NgRx Data</code>.</p><h2 id="no-request-concurrency-checking" data-id="no-request-concurrency-checking">لا فحص لتزامن الطلبات</h2>
<p>يحفظ المستخدم <code>Customer</code> جديدًا، ثم يستعلم عن كل العملاء.
فهل يظهر العميل الجديد في استجابة الاستعلام؟</p><p>لا ينسّق <code>NgRx Data</code> بين طلبات الحفظ وطلبات الاستعلام، ولا يضمن ترتيب وصول الاستجابات.</p><p>وعليك أن تتولى ذلك بنفسك.
وفيما يلي شيفرة وهمية (pseudo-code) قد تفعل ذلك في المثال السابق:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// add new customer, then query all customers</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">customerService</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  .</span><span style="color:#E06C75;--shiki-light:#8A5C00">addEntity</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">newCustomer</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">concatMap</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> customerService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">queryAll</span><span style="color:#ABB2BF;--shiki-light:#383A42">()))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  .</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">((custs) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> (</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.customers </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFB871;--shiki-light:#986801"> custs</span><span style="color:#ABB2BF;--shiki-light:#383A42">));</span></span></code></pre>
<p>والمنطق نفسه ينطبق على <em>أي</em> طلب يجب أن يأتي بترتيب دقيق.</p><h2 id="no-update-concurrency-checking" data-id="no-update-concurrency-checking">لا فحص لتزامن التحديثات</h2>
<p>لا توجد آلية مدمجة تفرض فحص التزامن (concurrency) عند تحديث سجل، حتى لو كان في السجل خاصية (property) للتزامن.</p><p>فمثلًا، يحفظ المستخدم تغييرًا في عنوان العميل من «123 Main Street» إلى «45 Elm Avenue».
ثم يغيّر العنوان ويحفظه مرة أخرى إلى «89 Bower Road».
ويغيّر مستخدم آخر العنوان نفسه إلى «67 Maiden Lane».</p><p>فما العنوان الفعلي في قاعدة البيانات؟ وما العنوان في الـ cache لدى المستخدم؟</p><p>قد يكون أيًا من العناوين الثلاثة بحسب وقت رؤية الخادم لها ووقت وصول الاستجابات.
ولا يمكنك أن تعرف.</p><p>وتحتفظ تطبيقات كثيرة بخاصية للتزامن تحمي من تحديث entity
سبق أن حدّثه شخص آخر.
ولا تعرف مكتبة <code>NgRx Data</code> هذا البروتوكول.
وعليك أن تدير التزامن بنفسك.</p><h2 id="no-offline-capability" data-id="no-offline-capability">لا دعم للعمل دون اتصال</h2>
<p>لا يدعم NgRx Data تجميع التغييرات أثناء عمل التطبيق دون اتصال، ثم حفظها على الخادم عند عودة الاتصال.</p><p>في نظام <em>NgRx</em> بعض مقومات هذه القدرة.
فالـ actions immutable وserializable، فيمكن تخزينها في تخزين المتصفح بنوع ما أثناء انقطاع الاتصال ثم إعادة تشغيلها لاحقًا.</p><p>لكن هناك مشكلات أصعب بكثير يجب التغلب عليها، لا يكفي فيها تسجيل التغييرات لإعادة تشغيلها.
ولا يحاول NgRx Data معالجة هذه المشكلات.</p><h2 id="query-language" data-id="query-language">لغة الاستعلام</h2>
<p>كثيرًا ما تقدّم الخوادم query API متطورًا لاختيار الـ entities منها وترتيبها على الخادم وجلب الـ entities المرتبطة بها في الوقت نفسه وتقليل الحقول التي تُنزَّل.</p><p>يأخذ الأمر <code>getWithQuery()</code> في هذه المكتبة مواصفات الاستعلام على شكل خريطة <em>معاملات (parameters) وقيم</em> أو سلسلة استعلام URL.</p><p>وليست هناك أي أداة لتركيب الاستعلامات أو إرسالها إلى الخادم إلا بصيغة سلسلة استعلام.</p><p><a id="alternatives"></a></p><h2 id="an-alternative-to-ngrx-data" data-id="an-alternative-to-ngrx-data">بديل لـ NgRx Data</h2>
<p><a href="http://www.getbreezenow.com/breezejs" dir="ltr">BreezeJS</a> مكتبة مجانية مفتوحة المصدر
لإدارة الـ entities، وهي متكاملة الإمكانات، وتتجاوز (تقريبًا) كل
القيود الموضحة أعلاه.
وتستخدم تطبيقات Angular (وAngularJS) كثيرة <em>Breeze</em> اليوم.</p><p>وهي ليست المكتبة المناسبة لك إذا كنت <strong><em>تشترط</em></strong> مكتبة صغيرة تلتزم بمبادئ <em>تفاعلية (reactive)</em> و_immutable_ و_شبيهة بـ redux_.</p><ngrx-docs-alert type="help">

<p>إفصاح: أحد مؤلفي NgRx Data، وهو Ward Bell، من المساهمين الأساسيين الأصليين في Breeze.</p></ngrx-docs-alert>
`;export{e as default};
