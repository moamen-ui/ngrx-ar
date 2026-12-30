<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package مقتصرة على إصلاح الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ Entity Actions {#entity-actions}

يعمل [`EntityCollectionService`](guide/data/entity-services) dispatch لـ `EntityAction` إلى الـ _NgRx store_ عندما تستدعي أحد أوامره لاستعلام الـ entities أو تحديثها في collection مخزَّن مؤقتًا.

## الـ _Action_ والـ _EntityAction_ {#action-and-entityaction}

الـ [_NgRx `Action`_](guide/store/actions) العادي هو رسالة.
تصف هذه الرسالة عملية يمكن أن تغيّر الحالة (state) في الـ _store_.

يحدد `type` في الـ _action_ العملية.
وتحمل الخاصية (property) الاختيارية `payload` بيانات الرسالة اللازمة لتنفيذ العملية.

الـ `EntityAction` توسعة لـ _NgRx `Action`_،
فله خصائص إضافية توجّه طريقة تعامل NgRx Data مع الـ action. وهذه هي الواجهة (interface) الكاملة.

<ngrx-code-example header="EntityAction">

```ts
export interface EntityAction<P = any> extends Action {
  readonly type: string;
  readonly payload: EntityActionPayload<P>;
}
```

</ngrx-code-example>

<ngrx-code-example header="EntityActionPayload">

```ts
export interface EntityActionPayload<P = any>
  extends EntityActionOptions {
  readonly entityName: string;
  readonly entityOp: EntityOp;
  readonly data?: P;

  // EntityActionOptions (also an interface)
  readonly correlationId?: any;
  readonly isOptimistic?: boolean;
  readonly mergeStrategy?: MergeStrategy;
  readonly tag?: string;
  error?: Error;
  skip?: boolean;
}
```

</ngrx-code-example>

- `type` - اسم الـ action، ويُولَّد عادةً من `tag` و`entityOp`.
- `entityName` - اسم نوع الـ entity.
- `entityOp` - اسم عملية على الـ entity.
- `data?` - بيانات الرسالة الخاصة بالـ action.
- `correlationId?` - كائن (object) serializable، وهو في العادة سلسلة نصية (string)، لربط الـ actions المترابطة.
- `isOptimistic?` - تكون true إذا كان يجب تنفيذ الـ action بتفاؤل (قبل أن يستجيب الخادم).
- `mergeStrategy` - كيفية دمج الـ entity في الـ cache. انظر [تتبّع التغييرات](guide/data/entity-change-tracker).
- `tag?` - الوسم الذي يُستخدم داخل الـ `type` المُولَّد. إن لم يُحدَّد فالوسم هو `entityName`.
- `error?` - خطأ غير متوقع أثناء معالجة الـ action.
- `skip?` - تكون true إذا كان على المستهلكين اللاحقين تخطي معالجة الـ action.

الخاصية `type` هي الوحيدة التي يطلبها _NgRx_. وهي سلسلة نصية تحدد الـ action تحديدًا فريدًا بين جميع أنواع الـ actions التي يمكن عمل dispatch لها إلى الـ store.

أما NgRx Data فلا يهتم بـ `type`، وإنما ينتبه إلى الخاصيتين `entityName` و`entityOp`.

الخاصية `entityName` هي اسم نوع الـ entity.
وهي تحدد الـ _entity collection_ في الـ cache الخاص بـ NgRx Data التي ينطبق عليها هذا الـ action.
ويقابل هذا الاسم [الـ _metadata_ الخاصة بـ NgRx Data](guide/data/entity-metadata) لتلك الـ collection.
ومن الأمثلة المعتادة على `entityName` اسم واجهة أو صنف (class) خاص بالـ entity، مثل `'Hero'`.

تحدد الخاصية `entityOp` العملية التي ستُنفَّذ على الـ _entity collection_،
وهي أحد عناصر التعداد `EntityOp`، وكل منها يقابل واحدة من
نحو _ستين_ عملية مختلفة يستطيع NgRx Data تنفيذها على collection.

أما `data` فهي من حيث المفهوم متن الرسالة.
ويجب أن يناسب نوعها ومحتواها متطلبات العملية التي ستُنفَّذ.

الخاصية الاختيارية `correlationId?` كائن serializable اختياري (يكون عادةً GUID) يربط بين عدة actions، مثل الـ action الذي يبدأ عملية على الخادم ("جلب كل الـ heroes") والـ actions اللاحقة التي تأتي بعد اكتمال تلك العملية ("جُلبت الـ heroes بنجاح" أو "وقع خطأ أثناء جلب الـ heroes").

تخبر الخاصية الاختيارية `mergeStrategy` NgRx Data بكيفية "دمج" نتيجة الـ action في الـ cache.
وهي في الغالب تعليمات موجهة إلى النظام الفرعي [تتبّع التغييرات](guide/data/entity-change-tracker).

تظهر الخاصية الاختيارية `tag` في نص `type` المُولَّد عندما ينشئ `EntityActionFactory` هذا الـ `EntityAction`.

الخاصية `entityName` هي الوسم الافتراضي الذي يظهر بين قوسين في `type` المنسَّق،
مثل `'[Hero] NgRx Data/query-all'`.
ويمكنك ضبط هذا الوسم ليبيّن الغرض من العملية و"مَن" عمل لها dispatch.
وسيضع NgRx Data وسمك بين القوسين في `type` المنسَّق.

تشير الخاصية `error` إلى أن خطأ ما حدث أثناء معالجة الـ action. [انظر المزيد أدناه](#action-error).

تخبر الخاصية `skip` الجهات التي تستقبل الـ action لاحقًا بأن عليها تخطي المعالجة المعتادة له.
وتكون هذه الخاصية غير موجودة في العادة، وقيمتها false ضمنًا.
[انظر المزيد أدناه](#action-skip).

## مستهلكو الـ _EntityAction_ {#entityaction-consumers}

تتجاهل مكتبة NgRx Data القيمة `Action.type`.
وتتحدد كل سلوكيات المكتبة بالخاصيتين `entityName` و`entityOp` وحدهما.

يوجّه `EntityReducer` في NgRx Data الـ action إلى `EntityCollectionReducer` بحسب `entityName`،
ثم يعالج ذلك الـ reducer الـ action بحسب `entityOp`.

ويعترض `EntityEffects` الـ action إذا كان `entityOp` فيه ضمن المجموعة الصغيرة من أسماء `EntityAction.entityOp` الخاصة بالحفظ (persistence).
ثم يختار الـ effect الـ _data service_ المناسب لـ `entityName` في ذلك الـ action، ويطلب منه إرسال طلب (request) HTTP المناسب ومعالجة الاستجابة (response).

## إنشاء _EntityAction_ {#creating-an-entityaction}

يمكنك إنشاء `EntityAction` يدويًا إن شئت.
فمكتبة NgRx Data تعدّ _أي action_ يحمل الخاصيتين `entityName` و`entityOp` من نوع `EntityAction`.

تساعدك الدالة `EntityActionFactory.create()` على إنشاء نسخة `EntityAction` سليمة البنية باتساق،
يكون `type` فيها سلسلة نصية مكوّنة من `tag` (وهو `entityName` افتراضيًا) و`entityOp`.

فمثلًا، قيمة `Action.type` المُولَّدة افتراضيًا للعملية التي تستعلم من الخادم عن كل الـ heroes هي `'[Hero] NgRx Data/query-all'`.

<ngrx-docs-alert type="help">

تستدعي الدالة `EntityActionFactory.create()` الدالة `formatActionType()` التابعة للـ factory
لتنتج السلسلة النصية `Action.type`.

ولأن NgRx Data يتجاهل `type`، يمكنك استبدال `formatActionType()` بدالتك الخاصة إن فضّلت صيغة مختلفة،
أو توفير `EntityActionFactory` خاص بك وحقنه.

</ngrx-docs-alert>

لاحظ أن **لكل نوع entity `Action` _فريدًا_ خاصًا به لكل عملية**، كما لو أنك أنشأتها واحدًا واحدًا يدويًا.

## وسم الـ EntityAction {#tagging-the-entityaction}

يستطيع الـ `type` السليم للـ action أن يخبر القارئ بما تغيّر
وبمن غيّره.

لا تنظر مكتبة NgRx Data إلى نوع `EntityAction`،
وإنما إلى `entityName` و`entityOp` فقط.
لذلك يمكنك الحصول على السلوك نفسه من عدة actions،
لكل منها `type` مفيد خاص به، ما دامت لها
`entityName` و`entityOp` نفسيهما.

يسهّل المعامل (parameter) الاختياري `tag` في الدالة `EntityActionFactory.create()`
إنتاج _EntityActions_ ذات معنى.

ليس عليك تحديد وسم. فالوسم الافتراضي هو `entityName`، ويظهر بين قوسين في `type` المنسَّق،
مثل `'[Hero] NgRx Data/query-all'`.

وهذا مثال يستخدم `EntityActionFactory` الـ injectable لبناء الـ action الافتراضي "استعلم عن كل الـ heroes".

```typescript
const action = this.entityActionFactory.create<Hero>(
  'Hero',
  EntityOp.QUERY_ALL
);

store.dispatch(action);
```

بفضل الـ _Effects_ في NgRx Data، ينتج عن هذا _اثنان_ من الـ actions في السجل: الأول يبدأ الطلب، والثاني يحمل الاستجابة الناجحة:

```typescript
[Hero] ngrx/data/query-all
[Hero] ngrx/data/query-all/success
```

يحدد الوسم الافتراضي `entityName` الـ entity collection المستهدفة بالـ action.
لكنك لا تستطيع فهم _سياق_ الـ action من إدخالات السجل هذه، فلا تعرف مَن عمل dispatch للـ action ولا لماذا.
فالـ `type` للـ action عام أكثر من اللازم.

يمكنك إنشاء action أكثر فائدة بتحديد وسم
يصف ما يحدث بصورة أفضل، وبهذا يسهل أيضًا العثور على
المكان الذي تعمل فيه شيفرتك dispatch لذلك الـ action.

مثال على ذلك:

```typescript
const action = this.entityActionFactory.create<Hero>(
  'Hero',
  EntityOp.QUERY_ALL,
  null,
  { tag: 'Load Heroes On Start' }
);

store.dispatch(action);
```

ويبدو سجل الـ actions الآن هكذا:

```typescript
[Load Heroes On Start] ngrx/data/query-all
[Load Heroes On Start] ngrx/data/query-all/success
```

### _EntityAction_ مكتوب يدويًا {#handcrafted-entityaction}

لا يلزمك إنشاء الـ entity actions بواسطة `EntityActionFactory`.
فأي كائن (object) action له الخاصيتان `entityName` و`entityOp` هو
entity action، كما هو موضح [أدناه](#where-are-the-entityactions?).

ينشئ المثال التالي الـ action الذي يبدأ عملية "استعلم عن كل الـ heroes" يدويًا.

```typescript
const action = {
  type: 'some/arbitrary/action/type',
  entityName: 'Hero',
  entityOp: EntityOp.QUERY_ALL,
};

store.dispatch(action);
```

وهو يطلق طلب HTTP عبر _NgRx Data effects_، كما في الأمثلة السابقة.

لكن انتبه إلى أن _NgRx Data effects_ تستخدم `EntityActionFactory` لإنشاء الـ Action الثاني، أي action النجاح.
وبدون الخاصية `tag` ينتج action نجاح عام.

سيبدو سجل نوعَي الـ action هكذا:

```sh
some/arbitrary/action/type
[Hero] NgRx Data/query-all-success
```

## أين الـ _EntityActions_؟ {#where-are-the-entityactions?}

في تطبيق NgRx Data تنشئ مكتبة NgRx Data الـ _EntityActions_ وتعمل لها dispatch نيابة عنك.

والـ _EntityActions_ غير ظاهرة في الغالب عندما تستخدم الـ API الخاص بـ [`EntityCollectionService`](guide/data/entity-services).
ويمكنك رؤيتها أثناء العمل عبر
[الـ devtools الخاصة بـ NgRx store](guide/store-devtools).

## لماذا هذا مهم {#why-this-matters}

في تطبيق _NgRx_ عادي، تكتب يدويًا كل `Action` لكل حالة (state) في الـ store،
وكذلك [الـ reducers](guide/store/reducers)
التي تعالج تلك الـ _actions_.

ويلزمك كثير من الـ _actions_، وreducer معقد، ومساعدة [Effect](guide/effects) في NgRx لإدارة عمليات الاستعلام والحفظ لنوع entity _واحد_.

وتجعل مكتبة [Entity](guide/entity) في NgRx هذه المهمة أسهل بكثير.

<ngrx-docs-alert type="help">

تفوّض مكتبة NgRx Data داخليًا جزءًا كبيرًا من العمل الشاق إلى _Entity_ في NgRx.

</ngrx-docs-alert>

لكن يبقى عليك كتابة كثير من الشيفرة لكل نوع entity.
فالمتوقع منك أن تنشئ _ثمانية actions_ لكل نوع entity،
وتكتب _reducer_ يستجيب لهذه الـ actions الثمانية باستدعاء ثماني دوال (functions) من [_EntityAdapter_](guide/entity/adapter#adapter-collection-methods) في NgRx.

وهذه العناصر تتناول الـ entity collection _المخزَّنة مؤقتًا_ فقط.

وقد تكتب ما يصل إلى _ثمانية عشر action إضافيًا_ لدعم المجموعة المعتادة من عمليات CRUD غير المتزامنة (asynchronous): الإنشاء (Create) والجلب (Retrieve) والتحديث (Update) والحذف (Delete). وعليك أن تعمل لها dispatch إلى الـ store، حيث تعالجها بدوال reducer إضافية وبـ _effects_ يجب أن تكتبها يدويًا أيضًا.

ومع _NgRx_ العادي ستكرر هذا العمل لـ _كل نوع entity_.
وهذا كثير من الشيفرة التي عليك كتابتها واختبارها وصيانتها.

أما بمساعدة NgRx Data فلا تكتب منها شيئًا.
إذ ينشئ NgRx Data الـ _actions_ والـ _dispatchers_ والـ _reducers_ والـ _effects_ التي تستجيب لتلك الـ actions.

<a id="action-error"></a>

## _EntityAction.error_ {#entityaction.error}

وجود الخاصية `EntityAction.error` يدل على أن أمرًا سيئًا وقع أثناء معالجة الـ action.

يجب أن يكون `EntityAction` كائنًا (object) immutable. والخاصية `EntityAction.error` هي الاستثناء _الوحيد_، وهي خاصية (property) داخلية بحتة في نظام NgRx Data.
وينبغي ألا تضبطها بنفسك إلا نادرًا جدًا، إن فعلت ذلك أصلًا.

الاستخدام الأساسي لـ `error` هو التقاط الاستثناءات (exceptions) في الـ reducers.
إذ يتوقف _NgRx_ عن عمل subscribe في الـ reducers إذا رمى أحدها استثناءً.
والتقاط استثناءات الـ reducers يسمح للتطبيق بمواصلة العمل.

يلتقط NgRx Data الخطأ الذي يرميه `EntityCollectionReducer` ويضبط الخاصية `EntityAction.error` على كائن الخطأ الملتقَط.

وتكتسب الخاصية `error` أهمية حين يكون الـ action المعيب _action حفظ_ (مثل `SAVE_ADD_ONE`).
ففي هذه الحالة يرى `EntityEffects` أن هذا الـ action فيه خطأ، فيُرجع فورًا action الفشل المقابل له (`SAVE_ADD_ONE_ERROR`) دون محاولة إرسال طلب HTTP.

<ngrx-docs-alert type="inform">

هذه هي الطريقة الوحيدة التي وجدناها لمنع action معيب من المرور عبر الـ effect وإطلاق طلب HTTP.

</ngrx-docs-alert>

<a id="action-skip"></a>

## _EntityAction.skip_ {#entityaction.skip}

تخبر الخاصية `skip` الجهات التي تستقبل الـ action لاحقًا بأن عليها تخطي المعالجة المعتادة له.
وتكون هذه الخاصية (property) غير موجودة في العادة، وقيمتها false ضمنًا.

يضبط NgRx Data القيمة `skip=true` عندما تحاول حذف entity جديد لم يُحفظ.
وعندما ترى الدالة `EntityEffects.persist$` أن هذه الخاصية مضبوطة على true في غلاف `EntityAction`،
تتخطى طلب HTTP وتعمل dispatch لـ action `_SUCCESS` المناسب مع
الـ payload الأصلي للطلب.

وتتيح هذه الميزة لـ NgRx Data تجنّب إرسال طلب DELETE عندما تحاول حذف entity
أُضيف إلى الـ collection ولم يُحفظ.
فمثل هذا الطلب كان سيفشل على الخادم لأنه لا يوجد entity بهذا الوصف ليُحذف.

انظر صفحة [`EntityChangeTracker`](guide/data/entity-change-tracker) للمزيد عن تتبّع التغييرات.

<a id="entity-cache-actions"></a>

## الـ actions على مستوى EntityCache {#entitycache-level-actions}

تستهدف بعض الـ actions الـ entity cache ككل.

يستبدل `SET_ENTITY_CACHE` الـ cache كله بالكائن (object) الموجود في الـ payload الخاص بالـ action،
فيعيد تهيئة الـ entity cache فعليًا إلى حالة (state) معروفة.

ويستبدل `MERGE_ENTITY_CACHE` الـ entity collections المحددة في الـ entity cache الحالي
بتلك الموجودة في الـ payload الخاص بالـ action،
ويترك بقية الـ collections الحالية كما هي.

تعرّف عليها في وثيقة "[EntityReducer](guide/data/entity-reducer#entity-cache-actions)".
