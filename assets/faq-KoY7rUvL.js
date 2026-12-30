const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="ngrx-data-faqs" data-id="ngrx-data-faqs">الأسئلة الشائعة عن NgRx Data</h1>
<p><a id="no-boilerplate-claim"></a></p><h2 id="you-said-i'd-never-write-an-action.-but-what-if-..." data-id="you-said-i'd-never-write-an-action.-but-what-if-...">قلتم إنني لن أكتب action أبدًا. لكن ماذا لو ...</h2>
<p>لحظة. نحن قلنا: «قد لا تضطر أبدًا إلى كتابة action أو reducer أو selector أو effect».</p><p>وهذا لا يعني أنك <em>لن تكتبها أبدًا</em>.
بل إن من أهم ميزات NgRx Data أن بوسعك إضافة خصائصك (properties) الخاصة إلى الـ collections، وإضافة actions جديدة وفروع reducer وselectors وغيرها.</p><p>أنت لست مقيّدًا بالطريقة التي ينجز بها NgRx Data الأمور.
يمكنك تخصيص أي شيء تقريبًا، سواء على مستوى نوع entity واحد أو على مستوى كل الأنواع.</p><p>لكنك لا تفعل ذلك إلا عندما تريد أمرًا غير معتاد ... وهذا، بحكم التعريف، ليس boilerplate.</p><p><a id="entity"></a></p><h2 id="what-is-an-entity?" data-id="what-is-an-entity?">ما الـ <em>entity</em>؟</h2>
<p>الـ <strong><em>entity</em></strong> كائن (object) له <em>قيم بيانات طويلة العمر</em> تُقرأ من قاعدة بيانات وتُكتب فيها.</p><ngrx-docs-alert type="help">

<p>تسمى العمليات التي تصل إلى قاعدة البيانات عمليات <strong><em>حفظ (persistence)</em></strong>.</p></ngrx-docs-alert>

<p>يشير الـ <em>entity</em> إلى «شيء» ما في مجال التطبيق، مثل عميل (customer).
وهذه الأشياء فريدة حتى حين تتغيّر قيمها. ولذلك يكون لكل entity <strong><em>مفتاح أساسي (primary key)</em></strong> فريد، يسمى أيضًا <strong><em>المعرّف (identifier)</em></strong>.</p><p>وكل كائن <em>entity</em> هو نسخة (instance) من <strong><em>نوع entity</em></strong>. ويمكن تمثيل هذا النوع صراحةً بصنف (class) أو واجهة (interface)، أو يكون مجرد «حزمة بيانات» (bag of data).</p><p>ولإدارة الـ entities باستخدام NgRx Data، تصف كل نوع entity بـ <a href="guide/data/entity-metadata" dir="ltr"><strong><em>entity metadata</em></strong></a>.</p><p>أما <strong><em>نموذج الـ entities (entity model)</em></strong> في التطبيق فهو مجموعة أنواع الـ entities كلها في تطبيقك التي وُصفت بـ <em>entity metadata</em>.</p><p>وفي بعض التعريفات يصف <em>نوع الـ entity</em> و_نموذج الـ entities_ البيانات و_المنطق_ الذي يحكمها معًا، مثل قواعد سلامة البيانات (مثل التحقق من الصحة) والسلوكيات (مثل العمليات الحسابية). أما <em>الإصدار الحالي</em> من مكتبة NgRx Data فلا يعرف شيئًا عن منطق الـ entities إلا ما يلزم تمامًا لحفظ قيم بيانات الـ entities.</p><p><a id="no-panacea"></a></p><h2 id="is-ngrx-data-the-answer-for-everything?" data-id="is-ngrx-data-the-answer-for-everything?">هل NgRx Data هو الحل لكل شيء؟</h2>
<p><strong><em>لا!</em></strong>
تركّز مكتبة NgRx Data تركيزًا ضيقًا على هدف واحد:
هو تبسيط إدارة <a href="#entity"><em>بيانات الـ entities</em></a>.</p><p>وبيانات الـ entities هدف مناسب جدًا للتبسيط
لأنها تظهر بكثرة في تطبيقات عديدة،
ولأن العدد الهائل من عناصر شيفرة NgRx <em>المتشابهة لكن المختلفة</em> اللازمة لإدارتها أمر مرهق.</p><p>وكل ما نستطيع فعله لتقليص شيفرة إدارة الـ entities والاستفادة من القواسم المشتركة بين أنواعها سيعوّض الجهد بسخاء.</p><p>لكن <em>بيانات الـ entities</em> ليست سوى <em>نوع واحد</em> من بيانات التطبيق.</p><p>بيانات الإعدادات وأدوار المستخدمين واختيارات المستخدم السابقة والحالة (state) الراهنة لتخطيطات الشاشة ...
كلها بيانات مهمة وفريدة جدًا، ويمكن أن تستفيد من
شيفرة مكتوبة يدويًا بتقنيات <em>NgRx</em> القياسية.</p><p>أما البيانات المتدفقة من مصادر بعيدة،
مثل أنظمة التداول وأنظمة تتبع الأصول المتنقلة وأجهزة IoT،
فليست بيانات entities
وقد لا تناسب مكتبة NgRx Data.
ومع ذلك تستحق أن تُدار بـ <em>NgRx</em>.</p><p>ومن المفيد التكرار: مكتبة NgRx Data جيدة في
الاستعلام عن <em>بيانات الـ entities</em> والاحتفاظ بها في الـ cache وحفظها ... وهذا كل شيء.</p><p><a id="ngrx"></a></p><h2 id="how-does-ngrx-data-relate-to-other-ngrx-libraries?" data-id="how-does-ngrx-data-relate-to-other-ngrx-libraries?">ما علاقة NgRx Data بمكتبات NgRx الأخرى؟</h2>
<p>NgRx مجموعة من المكتبات لكتابة تطبيقات Angular بـ «أسلوب تفاعلي (reactive)» يجمع بين
<strong><a href="#redux">نمط redux</a></strong> وأدواته و<a href="#rxjs" dir="ltr">RxJS Observables</a>.</p><p>تُبنى مكتبة <code>NgRx Data</code> على ثلاث مكتبات من <em>NgRx</em>:
<a href="guide/store" dir="ltr">Store</a>
و<a href="guide/effects" dir="ltr">Effects</a>
و<a href="guide/entity" dir="ltr">Entity</a>.</p><p><a id="ngrx-entity"></a></p><h2 id="how-is-ngrx-data-different-from-ngrx-entity?" data-id="how-is-ngrx-data-different-from-ngrx-entity?">ما الفرق بين NgRx <em>Data</em> وNgRx <em>Entity</em>؟</h2>
<p><strong>مكتبة NgRx Data <em>توسّع</em> مكتبة <a href="guide/entity" dir="ltr">Entity</a></strong>.</p><p>توفّر مكتبة <em>Entity</em>
التمثيل الأساسي لـ <em>entity collection</em> واحدة داخل <em>Store</em> في NgRx.
ويحدد <code>EntityAdapter</code> فيها العمليات الشائعة للاستعلام عن الـ entity collections الموجودة في الـ cache كل على حدة وتحديثها.</p><p>وتستفيد مكتبة NgRx Data من هذه الإمكانات، وتقدّم فوقها ميزات أعلى مستوى، منها:</p><ul>
<li><p>نموذج entities تحركه الـ metadata.</p></li>
<li><p>actions وreducers وselectors لكل أنواع الـ entities في النموذج.</p></li>
<li><p>عمليات HTTP غير متزامنة (asynchronous) لجلب البيانات وحفظها، على هيئة <em>Effects</em> في NgRx.</p></li>
<li><p><code>EntityCollectionService</code> تفاعلي (reactive) له API بسيط
يغلّف تفاصيل التعامل مع <em>NgRx</em>.</p></li>
</ul>
<p>لا شيء مخفي عنك.
فالـ store والـ actions والـ adapter والـ entity collections تبقى كلها ظاهرة ويمكن الوصول إليها مباشرةً.</p><p>وتصل إلى تطبيقك عبر NgRx Data الإصلاحات والتحسينات
التي تدخل مستقبلًا على إصدارات NgRx <em>Entity</em>.</p><p><a id="redux"></a></p><h2 id="what-is-redux?" data-id="what-is-redux?">ما الـ <em>redux</em>؟</h2>
<p><a href="https://redux.js.org/" dir="ltr">Redux</a> تنفيذ لنمط يُستخدم لإدارة <a href="#state">الحالة (state)</a> في تطبيق ويب من جهة العميل.</p><p>ويتميز بما يلي:</p><ul>
<li><p>يحتفظ بكل <em>الحالة المشتركة</em> على شكل كائنات (objects) في <em>store</em> مركزي واحد.</p></li>
<li><p>كل الكائنات في الـ store <a href="https://en.wikipedia.org/wiki/Immutable_object" dir="ltr"><em>immutable</em></a>.
فلا تعيّن مباشرةً أي خاصية (property) من أي كائن محفوظ في redux store.</p></li>
<li><p>تحدّث الـ store بأن <em>تعمل dispatch للـ actions</em> إليه.</p></li>
<li><p>الـ <em>action</em> أشبه برسالة. ويكون له دائمًا <em>type</em>. وغالبًا ما يكون له <em>payload</em> وهو بيانات تلك الرسالة.</p></li>
<li><p>نُسخ الـ actions immutable.</p></li>
<li><p>نُسخ الـ actions serializable (لأن أدوات redux dev tools تشترط ذلك، ولأننا ينبغي أن نستطيع حفظها في التخزين المحلي للمتصفح بين جلسات المستخدم).</p></li>
<li><p>كل قيم الـ store immutable وserializable.</p></li>
<li><p>تعالج الـ <em>reducers</em> الـ <em>actions</em> المُرسلة إلى الـ store. وقد يحدّث الـ reducer الـ store باستبدال الكائنات القديمة فيه بكائنات جديدة تحمل الحالة المحدّثة.</p></li>
<li><p>كل الـ <em>reducers</em> دوال «نقية» (pure functions).
وليس لها side effects.</p></li>
<li><p>ينشر الـ store <em>حدثًا (event)</em> عندما يحدّثه reducer.</p></li>
<li><p>يستمع تطبيقك إلى <em>أحداث</em> الـ store؛ وعندما يسمع حدثًا يهمه، يجلب الكائن (أو الكائنات) المقابل من الـ store.</p></li>
</ul>
<p>يشبه <em>NgRx</em> هذا النمط في كل الجوانب المهمة تقريبًا.
وأبرز اختلاف بينهما أنه يستعيض عن <em>الأحداث</em> بالـ <em>observables</em>.</p><p>ويعتمد <em>NgRx</em> على
<a href="#rxjs" dir="ltr">RxJS Observables</a> في الاستماع إلى أحداث الـ store، واختيار المهم منها، ودفع الكائن (أو الكائنات) المختار إلى تطبيقك.</p><p><a id="state"></a></p><h2 id="what-is-state?" data-id="what-is-state?">ما الحالة؟</h2>
<p>الحالة (state) هي بيانات.
وللتطبيقات أنواع عدة من الحالة، منها:</p><ul>
<li><p>حالة <em>التطبيق</em> (application state) هي بيانات <em>جلسة</em> تحدد طريقة عمل تطبيقك. ومن أمثلتها قيم عوامل التصفية (filters) وإعدادات الـ router.</p></li>
<li><p>الحالة <em>الدائمة</em> (persistent state) هي بيانات «دائمة» تخزّنها في قاعدة بيانات بعيدة. و<a href="#entity">الـ entities</a> مثال بارز على الحالة <em>الدائمة</em>.</p></li>
<li><p>الحالة <em>المشتركة</em> (shared state) هي بيانات تتشاركها components وservices التطبيق.</p></li>
</ul>
<p>وفي <em>NgRx</em>، كما في نمط redux، تكون كل الحالة المخزّنة (أو ينبغي أن تكون) <em>immutable</em>.
فلا تغيّر أبدًا خصائص (properties) الكائنات (objects) الموجودة في الـ store.
بل تستبدلها بكائنات جديدة، تُنشأ بدمج قيم الخصائص السابقة مع القيم الجديدة.</p><p>وتُستبدل المصفوفات (arrays) بالكامل عند إضافة أي عنصر منها أو حذفه أو استبداله.</p><p><a id="rxjs"></a></p><h2 id="what-are-rxjs-observables" data-id="what-are-rxjs-observables">ما الـ <em>RxJS Observables</em>؟</h2>
<p><a href="https://rxjs-dev.firebaseapp.com/" dir="ltr">RxJS Observables</a> مكتبة للبرمجة بـ «أسلوب تفاعلي (reactive)».</p><p>كثير من الـ APIs في Angular تنتج <em>RxJS Observables</em>، فالبرمجة «التفاعلية» بـ <em>Observables</em> مألوفة لدى كثير من مطوري Angular. وتجد على الإنترنت موارد مفيدة كثيرة عن <em>RxJS</em>.</p><p><a id="code-generation"></a></p><h2 id="what's-wrong-with-code-generation?" data-id="what's-wrong-with-code-generation?">ما العيب في توليد الشيفرة؟</h2>
<p>يحاول بعض الناس التغلب على مشكلة «الـ boilerplate الكثير» بتوليد الشيفرة.</p><p>هل تضيف نوع entity اسمه <code>Foo</code>؟ شغّل مولّد شيفرة لينتج <em>actions</em> و_action creators_ و_reducers_ و_effects_ و_dispatchers_ و_selectors_ لـ <code>Foo</code>.
وشغّل مولّدًا آخر لينتج الـ service الذي ينفّذ استدعاءات HTTP GET وPUT وPOST وDELETE لـ <code>Foo</code>.</p><p>وربما يولّد اختبارات جاهزة لها أيضًا.</p><p>الآن صار لديك عشرة ملفات جديدة (أو أكثر) لـ <code>Foo</code>. اضرب ذلك في نموذج من 100 entity فيصير لديك 1000 ملف. رائع!</p><p>إلا أنك مسؤول عن كل ملف منها. وعلى مرّ الوقت لا بد أن تعدّل بعضها لتلائم خصوصية نوع معين.</p><p>ثم يأتي إصلاح خطأ أو ميزة جديدة أو طريقة جديدة لتوليد بعض هذه الملفات. وتصبح ترقيتها مهمتك. أيها عدّلتَ؟ ولماذا؟</p><p>حظًا سعيدًا!</p>`;export{e as default};
