<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# الأسئلة الشائعة عن NgRx Data {#ngrx-data-faqs}

<a id="no-boilerplate-claim"></a>

## قلتم إنني لن أكتب action أبدًا. لكن ماذا لو ... {#you-said-i'd-never-write-an-action.-but-what-if-...}

لحظة. نحن قلنا: «قد لا تضطر أبدًا إلى كتابة action أو reducer أو selector أو effect».

وهذا لا يعني أنك _لن تكتبها أبدًا_.
بل إن من أهم ميزات NgRx Data أن بوسعك إضافة خصائصك (properties) الخاصة إلى الـ collections، وإضافة actions جديدة وفروع reducer وselectors وغيرها.

أنت لست مقيّدًا بالطريقة التي ينجز بها NgRx Data الأمور.
يمكنك تخصيص أي شيء تقريبًا، سواء على مستوى نوع entity واحد أو على مستوى كل الأنواع.

لكنك لا تفعل ذلك إلا عندما تريد أمرًا غير معتاد ... وهذا، بحكم التعريف، ليس boilerplate.

<a id="entity"></a>

## ما الـ _entity_؟ {#what-is-an-entity?}

الـ **_entity_** كائن (object) له _قيم بيانات طويلة العمر_ تُقرأ من قاعدة بيانات وتُكتب فيها.

<ngrx-docs-alert type="help">

تسمى العمليات التي تصل إلى قاعدة البيانات عمليات **_حفظ (persistence)_**.

</ngrx-docs-alert>

يشير الـ _entity_ إلى «شيء» ما في مجال التطبيق، مثل عميل (customer).
وهذه الأشياء فريدة حتى حين تتغيّر قيمها. ولذلك يكون لكل entity **_مفتاح أساسي (primary key)_** فريد، يسمى أيضًا **_المعرّف (identifier)_**.

وكل كائن _entity_ هو نسخة (instance) من **_نوع entity_**. ويمكن تمثيل هذا النوع صراحةً بصنف (class) أو واجهة (interface)، أو يكون مجرد «حزمة بيانات» (bag of data).

ولإدارة الـ entities باستخدام NgRx Data، تصف كل نوع entity بـ [**_entity metadata_**](guide/data/entity-metadata).

أما **_نموذج الـ entities (entity model)_** في التطبيق فهو مجموعة أنواع الـ entities كلها في تطبيقك التي وُصفت بـ _entity metadata_.

وفي بعض التعريفات يصف _نوع الـ entity_ و_نموذج الـ entities_ البيانات و_المنطق_ الذي يحكمها معًا، مثل قواعد سلامة البيانات (مثل التحقق من الصحة) والسلوكيات (مثل العمليات الحسابية). أما _الإصدار الحالي_ من مكتبة NgRx Data فلا يعرف شيئًا عن منطق الـ entities إلا ما يلزم تمامًا لحفظ قيم بيانات الـ entities.

<a id="no-panacea"></a>

## هل NgRx Data هو الحل لكل شيء؟ {#is-ngrx-data-the-answer-for-everything?}

**_لا!_**
تركّز مكتبة NgRx Data تركيزًا ضيقًا على هدف واحد:
هو تبسيط إدارة [_بيانات الـ entities_](#entity).

وبيانات الـ entities هدف مناسب جدًا للتبسيط
لأنها تظهر بكثرة في تطبيقات عديدة،
ولأن العدد الهائل من عناصر شيفرة NgRx _المتشابهة لكن المختلفة_ اللازمة لإدارتها أمر مرهق.

وكل ما نستطيع فعله لتقليص شيفرة إدارة الـ entities والاستفادة من القواسم المشتركة بين أنواعها سيعوّض الجهد بسخاء.

لكن _بيانات الـ entities_ ليست سوى _نوع واحد_ من بيانات التطبيق.

بيانات الإعدادات وأدوار المستخدمين واختيارات المستخدم السابقة والحالة (state) الراهنة لتخطيطات الشاشة ...
كلها بيانات مهمة وفريدة جدًا، ويمكن أن تستفيد من
شيفرة مكتوبة يدويًا بتقنيات _NgRx_ القياسية.

أما البيانات المتدفقة من مصادر بعيدة،
مثل أنظمة التداول وأنظمة تتبع الأصول المتنقلة وأجهزة IoT،
فليست بيانات entities
وقد لا تناسب مكتبة NgRx Data.
ومع ذلك تستحق أن تُدار بـ _NgRx_.

ومن المفيد التكرار: مكتبة NgRx Data جيدة في
الاستعلام عن _بيانات الـ entities_ والاحتفاظ بها في الـ cache وحفظها ... وهذا كل شيء.

<a id="ngrx"></a>

## ما علاقة NgRx Data بمكتبات NgRx الأخرى؟ {#how-does-ngrx-data-relate-to-other-ngrx-libraries?}

NgRx مجموعة من المكتبات لكتابة تطبيقات Angular بـ «أسلوب تفاعلي (reactive)» يجمع بين
**[نمط redux](#redux)** وأدواته و[RxJS Observables](#rxjs).

تُبنى مكتبة `NgRx Data` على ثلاث مكتبات من _NgRx_:
[Store](guide/store)
و[Effects](guide/effects)
و[Entity](guide/entity).

<a id="ngrx-entity"></a>

## ما الفرق بين NgRx _Data_ وNgRx _Entity_؟ {#how-is-ngrx-data-different-from-ngrx-entity?}

**مكتبة NgRx Data _توسّع_ مكتبة [Entity](guide/entity)**.

توفّر مكتبة _Entity_
التمثيل الأساسي لـ _entity collection_ واحدة داخل _Store_ في NgRx.
ويحدد `EntityAdapter` فيها العمليات الشائعة للاستعلام عن الـ entity collections الموجودة في الـ cache كل على حدة وتحديثها.

وتستفيد مكتبة NgRx Data من هذه الإمكانات، وتقدّم فوقها ميزات أعلى مستوى، منها:

- نموذج entities تحركه الـ metadata.

- actions وreducers وselectors لكل أنواع الـ entities في النموذج.

- عمليات HTTP غير متزامنة (asynchronous) لجلب البيانات وحفظها، على هيئة _Effects_ في NgRx.

- `EntityCollectionService` تفاعلي (reactive) له API بسيط
  يغلّف تفاصيل التعامل مع _NgRx_.

لا شيء مخفي عنك.
فالـ store والـ actions والـ adapter والـ entity collections تبقى كلها ظاهرة ويمكن الوصول إليها مباشرةً.

وتصل إلى تطبيقك عبر NgRx Data الإصلاحات والتحسينات
التي تدخل مستقبلًا على إصدارات NgRx _Entity_.

<a id="redux"></a>

## ما الـ _redux_؟ {#what-is-redux?}

[Redux](https://redux.js.org/) تنفيذ لنمط يُستخدم لإدارة [الحالة (state)](#state) في تطبيق ويب من جهة العميل.

ويتميز بما يلي:

- يحتفظ بكل _الحالة المشتركة_ على شكل كائنات (objects) في _store_ مركزي واحد.

- كل الكائنات في الـ store [_immutable_](https://en.wikipedia.org/wiki/Immutable_object).
  فلا تعيّن مباشرةً أي خاصية (property) من أي كائن محفوظ في redux store.

- تحدّث الـ store بأن _تعمل dispatch للـ actions_ إليه.

- الـ _action_ أشبه برسالة. ويكون له دائمًا _type_. وغالبًا ما يكون له _payload_ وهو بيانات تلك الرسالة.

- نُسخ الـ actions immutable.

- نُسخ الـ actions serializable (لأن أدوات redux dev tools تشترط ذلك، ولأننا ينبغي أن نستطيع حفظها في التخزين المحلي للمتصفح بين جلسات المستخدم).

- كل قيم الـ store immutable وserializable.

- تعالج الـ _reducers_ الـ _actions_ المُرسلة إلى الـ store. وقد يحدّث الـ reducer الـ store باستبدال الكائنات القديمة فيه بكائنات جديدة تحمل الحالة المحدّثة.

- كل الـ _reducers_ دوال «نقية» (pure functions).
  وليس لها side effects.

- ينشر الـ store _حدثًا (event)_ عندما يحدّثه reducer.

- يستمع تطبيقك إلى _أحداث_ الـ store؛ وعندما يسمع حدثًا يهمه، يجلب الكائن (أو الكائنات) المقابل من الـ store.

يشبه _NgRx_ هذا النمط في كل الجوانب المهمة تقريبًا.
وأبرز اختلاف بينهما أنه يستعيض عن _الأحداث_ بالـ _observables_.

ويعتمد _NgRx_ على
[RxJS Observables](#rxjs) في الاستماع إلى أحداث الـ store، واختيار المهم منها، ودفع الكائن (أو الكائنات) المختار إلى تطبيقك.

<a id="state"></a>

## ما الحالة؟ {#what-is-state?}

الحالة (state) هي بيانات.
وللتطبيقات أنواع عدة من الحالة، منها:

- حالة _التطبيق_ (application state) هي بيانات _جلسة_ تحدد طريقة عمل تطبيقك. ومن أمثلتها قيم عوامل التصفية (filters) وإعدادات الـ router.

- الحالة _الدائمة_ (persistent state) هي بيانات «دائمة» تخزّنها في قاعدة بيانات بعيدة. و[الـ entities](#entity) مثال بارز على الحالة _الدائمة_.

- الحالة _المشتركة_ (shared state) هي بيانات تتشاركها components وservices التطبيق.

وفي _NgRx_، كما في نمط redux، تكون كل الحالة المخزّنة (أو ينبغي أن تكون) _immutable_.
فلا تغيّر أبدًا خصائص (properties) الكائنات (objects) الموجودة في الـ store.
بل تستبدلها بكائنات جديدة، تُنشأ بدمج قيم الخصائص السابقة مع القيم الجديدة.

وتُستبدل المصفوفات (arrays) بالكامل عند إضافة أي عنصر منها أو حذفه أو استبداله.

<a id="rxjs"></a>

## ما الـ _RxJS Observables_؟ {#what-are-rxjs-observables}

[RxJS Observables](https://rxjs-dev.firebaseapp.com/) مكتبة للبرمجة بـ «أسلوب تفاعلي (reactive)».

كثير من الـ APIs في Angular تنتج _RxJS Observables_، فالبرمجة «التفاعلية» بـ _Observables_ مألوفة لدى كثير من مطوري Angular. وتجد على الإنترنت موارد مفيدة كثيرة عن _RxJS_.

<a id="code-generation"></a>

## ما العيب في توليد الشيفرة؟ {#what's-wrong-with-code-generation?}

يحاول بعض الناس التغلب على مشكلة «الـ boilerplate الكثير» بتوليد الشيفرة.

هل تضيف نوع entity اسمه `Foo`؟ شغّل مولّد شيفرة لينتج _actions_ و_action creators_ و_reducers_ و_effects_ و_dispatchers_ و_selectors_ لـ `Foo`.
وشغّل مولّدًا آخر لينتج الـ service الذي ينفّذ استدعاءات HTTP GET وPUT وPOST وDELETE لـ `Foo`.

وربما يولّد اختبارات جاهزة لها أيضًا.

الآن صار لديك عشرة ملفات جديدة (أو أكثر) لـ `Foo`. اضرب ذلك في نموذج من 100 entity فيصير لديك 1000 ملف. رائع!

إلا أنك مسؤول عن كل ملف منها. وعلى مرّ الوقت لا بد أن تعدّل بعضها لتلائم خصوصية نوع معين.

ثم يأتي إصلاح خطأ أو ميزة جديدة أو طريقة جديدة لتوليد بعض هذه الملفات. وتصبح ترقيتها مهمتك. أيها عدّلتَ؟ ولماذا؟

حظًا سعيدًا!
