<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ Entity Reducer {#entity-reducer}

الـ _Entity Reducer_ هو الـ _master reducer_ لكل الـ entity collections في الـ entity cache المحفوظ في الـ store.

<a id="reducer-factory"></a>

لا يوجد في المكتبة نوع (type) مسمّى للـ entity reducer.
بل تعتمد على `EntityCacheReducerFactory.create()` لإنتاج ذلك الـ reducer،
وهو `ActionReducer<EntityCache, EntityAction>` من NgRx.

تأخذ دالة (function) الـ reducer هذه حالة (state) `EntityCache` وaction من نوع `EntityAction`،
وتُرجع حالة `EntityCache`.

يستجيب الـ reducer إما لـ [action على مستوى EntityCache](#entity-cache-actions) (وهذا نادر)
أو لـ `EntityAction` يستهدف entity collection (وهذا هو المعتاد).
أما بقية أنواع `Action` فتُتجاهل، ويُرجع الـ reducer الحالة المعطاة كما هي.

<ngrx-docs-alert type="help">

يصفّي الـ reducer الـ actions تحديدًا بحسب خاصية (property) `entityType` في الـ action.
ويعامل أي action له خاصية `entityType` على أنه `EntityAction`.

</ngrx-docs-alert>

المهمة الأساسية للـ _entity reducer_ هي:

- استخراج الـ `EntityCollection` الخاص بنوع الـ entity الذي يخصه الـ action من الحالة.
- إنشاء entity collection جديد [مُهيَّأ](#initialize) عند الحاجة.
- الحصول على الـ `EntityCollectionReducer` لذلك النوع من الـ entity أو إنشاؤه.
- استدعاء الـ _entity collection reducer_ مع الـ entity collection والـ action.
- استبدال الـ _entity collection_ في `EntityCache` بالـ entity collection الجديد الذي يُرجعه الـ _entity collection reducer_.

## الـ _EntityCollectionReducers_ {#entitycollectionreducers}

يطبّق الـ `EntityCollectionReducer` الـ _actions_ على `EntityCollection` في `EntityCache` المحفوظ في الـ _store الخاص بـ NgRx_.

يوجد دائمًا reducer لكل نوع (type) entity معيّن.
يحتفظ `EntityCollectionReducerFactory` بسجل لها.
وإذا لم يجد reducer لنوع الـ entity، [ينشئ واحدًا](#collection-reducer-factory) بمساعدة
`EntityCollectionReducerFactory` المحقون، ويسجّله
ليتمكن من استخدامه مرة أخرى في المرة التالية.

<a id="register"></a>

### تسجيل الـ reducers المخصصة {#register-custom-reducers}

يمكنك إنشاء reducer مخصص لنوع (type) entity
وتسجيله مباشرةً عبر `EntityCollectionReducerRegistry.registerReducer()`.

ويمكنك تسجيل عدة reducers مخصصة في الوقت نفسه
باستدعاء `EntityCollectionReducerRegistry.registerReducers(reducerMap)`، حيث
`reducerMap` كائن (object) يضم الـ reducers، مفتاح كل منها هو _اسم نوع الـ entity_.

<a id="collection-reducer-factory"></a>

## الـ _EntityCollectionReducer_ الافتراضي {#default-entitycollectionreducer}

ينشئ `EntityCollectionReducerFactory` reducer افتراضيًا يستفيد من
قدرات `EntityAdapter` في NgRx،
ويسترشد بـ [الـ entity metadata](guide/data/entity-metadata) الخاص بالتطبيق.

يقرر الـ reducer الافتراضي ما يفعله بناءً على الخاصية (property) `EntityAction.op`، ويتوقع أن تكون قيمتها السلسلة النصية (string) عضوًا في `EntityOp` enum.

تُتجاهل كثير من قيم `EntityOp`؛ إذ يُرجع الـ reducer
الـ _entity collection_ كما هو.

فبعض العمليات الخاصة بالحفظ، مثلًا،
مقصود بها أن يعالجها [الـ effect المسمّى `persist$`](guide/data/entity-effects) في NgRx Data.
وهي لا تحدّث بيانات الـ collection (إلا ربما لتبديل العلامة `loading`).

وبعضها الآخر يضيف الـ entities إلى الـ collection أو يحدّثها أو يزيلها منها.

<ngrx-docs-alert type="help">

تذكّر أن استخدام كائنات (objects) immutable مبدأ أساسي في نمط _redux/NgRx_.
لا تغيّر هذه الـ reducers فعليًا الـ entity collection الأصلي ولا أيًّا من الكائنات فيه.
فهي تنشئ نسخة من الـ entity collection وتحدّث فقط نسخ الكائنات داخله.

</ngrx-docs-alert>

راجع [دوال (functions) الـ collection في `EntityAdapter`](guide/entity/adapter#adapter-collection-methods) في NgRx Entity للاطلاع على دليل أساسي لعمليات
تعديل الـ cache التي ينفّذها الـ _entity collection reducer_ الافتراضي.

الصنف (class) `EntityCollectionReducerFactory` واختباراته هما المرجع الحاسم لكيفية عمل الـ reducer الافتراضي فعليًا.

<a id='initialize'></a>

## تهيئة حالة الـ collection {#initializing-collection-state}

يضيف `NgRxDataModule` `EntityCache` فارغًا إلى الـ store الخاص بـ NgRx Data.
لا توجد أي collections في هذا الـ cache.

إذا لم يجد الـ `EntityReducer` الرئيسي entity collection لنوع (type) الـ entity الذي يخصه الـ _action_،
فإنه ينشئ entity collection جديدًا مُهيَّأً بمساعدة `EntityCollectionCreator` الذي حُقن في `EntityCacheReducerFactory`.

يُرجع الـ _creator_ entity collection مُهيَّأً من `initialState` في `EntityDefinition` الخاص بالـ entity.
وإذا لم يكن لنوع الـ entity تعريف (definition) أو لم تكن لتعريفه قيمة للخاصية (property) `initialState`،
فإن الـ creator يُرجع `EntityCollection`.

ثم يمرّر الـ _entity reducer_ الـ entity collection الجديد في الوسيط (argument) `state` الخاص بالـ _entity collection reducer_.

<a id="customizing"></a>

## تخصيص سلوك الـ entity reducer {#customizing-entity-reducer-behavior}

يمكنك _استبدال_ أي entity collection reducer عن طريق [تسجيل بديل مخصص](#register).

ويمكنك _استبدال_ الـ _entity reducer_ الافتراضي
بتوفير بديل مخصص لـ [`EntityCollectionReducerFactory`](#collection-reducer-factory).

بل يمكنك _استبدال_ الـ _entity reducer_ الرئيسي
بتوفير بديل مخصص لـ [`EntityCacheReducerFactory`](#reducer-factory).

لكنك سترغب في كثير من الأحيان في توسيع collection reducer بمنطق reducer إضافي يعمل قبله أو بعده.

<a name="entity-cache-actions"></a>

## الـ actions على مستوى EntityCache {#entitycache-level-actions}

بضعة actions تستهدف الـ entity cache ككل.

يستبدل `SET_ENTITY_CACHE` الـ cache بالكامل بالكائن (object) الموجود في الـ payload الخاص بالـ action،
وهو ما يعيد تهيئة الـ entity cache فعليًا إلى حالة (state) معروفة.

يستبدل `MERGE_ENTITY_CACHE` entity collections محددة في الـ entity cache الحالي
بنظيراتها الموجودة في الـ payload الخاص بالـ action.
ويترك الـ collections الحالية الأخرى كما هي.

<ngrx-docs-alert type="help">

انظر `entity-reducer.spec.ts` لأمثلة على هذه الـ actions.

</ngrx-docs-alert>

قد تكون هذه الـ actions جزءًا من خطتك لدعم سيناريوهات العمل دون اتصال، أو للتراجع عن التغييرات في عدة collections في الوقت نفسه.

فمثلًا، يمكنك عمل subscribe في الـ selector المسمّى `EntityServices.entityCache$`.
وعندما يتغير الـ cache، يمكنك
عمل serialization للـ cache وحفظه في local storage في المتصفح.
وربما تريد استخدام _debounce_ لعدة ثوانٍ لتقليل كثرة التحديثات.

وفي وقت لاحق، عند إعادة تشغيل التطبيق، يمكنك عمل dispatch لـ action `SET_ENTITY_CACHE` لتهيئة الـ entity cache حتى أثناء انقطاع الاتصال.
أو يمكنك عمل dispatch لـ `MERGE_ENTITY_CACHE` لإعادة collections محددة إلى حالة معروفة، كما في
سيناريوهات التعافي من الأخطاء أو سيناريوهات "ماذا لو".

<ngrx-docs-alert type="error">

**مهم**: _يستبدل_ `MERGE_ENTITY_CACHE` الـ collections المخزّنة حاليًا بالـ entity collections الموجودة في الـ payload الخاص به.
وهو لا _يدمج_ entities الـ collections الموجودة في الـ payload مع الـ collections الحالية كما قد يوحي اسمه.
وقد نعيد النظر في ذلك ونفعله مستقبلًا.

</ngrx-docs-alert>

إذا أردت إنشاء actions إضافية على مستوى الـ cache كله ومعالجتها،
ففكّر في استخدام _EntityCache MetaReducer_ الموصوف في القسم التالي.

## الـ _MetaReducers_ {#metareducers}

يدعم `NgRx/store` الـ [**MetaReducers**](guide/store/metareducers) التي يمكنها فحص الـ actions المارّة عبر الـ store ومعالجتها، وربما تغيير الحالة (state) في الـ store.

الـ _MetaReducer_ دالة (function) تأخذ reducer وتُرجع reducer.
يركّب NgRx هذه الـ reducers مع غيرها من الـ reducers في سلسلة مسؤوليات (chain of responsibility).

يستدعي NgRx الـ reducer الذي يُرجعه الـ MetaReducer كما يستدعي أي reducer،
ويستدعيه بكائن (object) الحالة وبالـ action.

يستطيع الـ MetaReducer أن يفعل ما يشاء بالحالة والـ action.
فيمكنه تدوين الـ action في السجل، أو معالجته بنفسه، أو التفويض إلى الـ reducer الوارد، أو إجراء معالجة لاحقة للحالة المحدّثة، أو كل ما سبق.

<ngrx-docs-alert type="help">

تذكّر أن الـ actions نفسها immutable. لا تغيّر الـ action!

</ngrx-docs-alert>

وكما في كل reducer، فإن الحالة الممرّرة إلى الـ reducer الخاص بـ MetaReducer هي فقط
الجزء من الـ store الذي يقع ضمن نطاق ذلك الـ reducer.

يدعم NgRx Data مستويين من الـ MetaReducer:

1.  _EntityCache MetaReducer_، ونطاقه الـ entity cache بالكامل
1.  _EntityCollection MetaReducer_، ونطاقه collection محدد.

<a id='cache-meta-reducers'></a>

### الـ Entity Cache _MetaReducers_ {#entity-cache-metareducers}

يساعدك **EntityCache MetaReducer** على فحص الـ actions التي تؤثر في _الـ entity cache بالكامل_ وتطبيقها.
فقد تضيف actions مخصصة و_EntityCache MetaReducer_ لتحديث عدة collections في
الوقت نفسه.

يجب أن يستوفي الـ reducer الخاص بـ _EntityCache MetaReducer_ ثلاثة شروط:

1.  أن يُرجع دائمًا الـ entity cache بالكامل.
1.  أن يُرجع نتيجته بصورة متزامنة (synchronous)، دون انتظار استجابات الخادم (server responses).
1.  ألا يعدّل قيمة الـ action الأصلي نفسها (mutate)؛ استنسخه لتغييره.

<ngrx-docs-alert type="help">

ننوي شرح كيفية ذلك في تحديث للتوثيق.
وحاليًا، انظر `entity-data.module.spec.ts` في NgRx Data للاطلاع على أمثلة.

</ngrx-docs-alert>

### الـ Entity Collection _MetaReducers_ {#entity-collection-metareducers}

يأخذ **entity collection _MetaReducer_** الـ _entity collection reducer_ كوسيط (argument) له، ويُرجع
_entity collection reducer_ جديدًا.

يستقبل الـ reducer الجديد وسيطي `EntityCollection` و`EntityAction` اللذين كانا سيذهبان إلى الـ reducer الأصلي.

ويمكنه أن يفعل بهذين الوسيطين ما يشاء، مثل:

- تدوين الـ action في السجل،
- تحويل الـ action إلى action مختلف (للـ entity collection نفسه)،
- استدعاء الـ reducer الأصلي،
- إجراء معالجة لاحقة لنتائج الـ reducer الأصلي.

يجب أن يستوفي الـ entity collection reducer الجديد ثلاثة شروط:

1.  أن يُرجع دائمًا `EntityCollection` للـ entity نفسه.
1.  أن يُرجع نتيجته بصورة متزامنة (synchronous)، دون انتظار استجابات الخادم (server responses).
1.  ألا يعدّل قيمة الـ action الأصلي نفسها؛ استنسخه لتغييره.

#### مقارنة بالـ Store MetaReducers {#compared-to-store-metareducers}

مع أن _entity collection MetaReducer_ مبني على `MetaReducer` الخاص بـ NgRx Store ("_Store MetaReducer_")، فإنه يختلف عنه اختلافًا جوهريًا من عدة جوانب.

يستهدف _Store MetaReducer_ الـ _store reducers_ على نطاق واسع.
فهو يغلّف الـ _store reducers_، ويرى _كل الـ actions_، ويمكنه تحديث _أي حالة (state) ضمن نطاقه_.

لكن _Store MetaReducer_ لا يرى _entity collection reducer_ ولا يغلّفه.
فهذه الـ _entity collection reducers_ داخلية في _EntityCache Reducer_ المسجّل مع الـ feature الخاص بـ NgRx Data.

أما _entity collection MetaReducer_ فيركّز تركيزًا ضيقًا على التعامل مع _entity collection_ واحد مستهدف.
وهو يغلّف _كل الـ entity collection reducers_.

لاحظ أنه لا يستطيع الوصول إلى collections أخرى، ولا إلى الـ entity cache، ولا إلى أي حالة أخرى في الـ store.
وإذا احتجت إلى _MetaReducer_ يعمل عبر عدة collections، فجرّب [EntityCache MetaReducer](#cache-meta-reducers)
الموصوف أعلاه.

#### توفير الـ Entity _MetaReducers_ للـ factory {#provide-entity-metareducers-to-the-factory}

أنشئ واحدًا أو أكثر من _entity collection MetaReducers_
وأضفها إلى مصفوفة (array).

وفّر هذه المصفوفة باستخدام الـ injection token المسمّى `ENTITY_COLLECTION_META_REDUCERS`
في المكان الذي تستورد فيه `NgRxDataModule`.

يحقنها `EntityCollectionReducerRegistry` ويركّب
مصفوفة الـ _MetaReducers_ في _meta-MetaReducer_ واحد.
وتغلّف الـ _MetaReducers_ الأسبق في المصفوفة الـ _MetaReducers_ التي تليها.

عندما يسجّل الـ factory `EntityCollectionReducer`، بما في ذلك الـ reducers التي ينشئها،
فإنه يغلّف ذلك الـ reducer في الـ _meta-MetaReducer_ قبل
إضافته إلى سجله.

كل `EntityAction` بعد الـ dispatch إلى الـ store يمر عبر هذا الغلاف في طريق دخوله إلى الـ reducers الخاصة بكل entity وخروجه منها.

<ngrx-docs-alert type="help">

ننوي شرح كيفية إنشاء الـ _entity collection MetaReducers_ وتوفيرها في تحديث للتوثيق.
وحاليًا، انظر `entity-reducer.spec.ts` للاطلاع على أمثلة.

</ngrx-docs-alert>
