<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# EntityChangeTracker {#entitychangetracker}

يتتبّع NgRx Data تغييرات الـ entity التي لم تُحفظ بعد على الخادم (server).
كما يحتفظ بـ"القيم الأصلية" لهذه التغييرات، ويمكنك التراجع عنها بواسطة _undo actions_.

يُعدّ تتبّع التغييرات والـ _undo_ مهمين للتطبيقات التي تجري _عمليات حفظ متفائلة_ (optimistic saves).

## الحفظ المتفائل مقابل الحفظ المتحفظ {#optimistic-versus-pessimistic-save}

يخزّن _الحفظ المتفائل_ (optimistic save) entity جديدًا أو معدَّلًا في الـ cache _قبل إرسال طلب (request) الحفظ إلى الخادم (server)_.
كما يزيل entity من الـ store _قبل إرسال طلب الحذف إلى الخادم_.

<ngrx-docs-alert type="help">

الخيار `EntityAction.isOptimistic` أحد خيارات `EntityActionOptions`. اضبطه لتجاوز السلوك المتفائل أو المتحفظ الافتراضي للـ action.

</ngrx-docs-alert>

يسهل بناء كثير من التطبيقات عندما تكون عمليات الحفظ "متفائلة"، لأن
التغييرات تصبح متاحة فورًا لشيفرة التطبيق التي تراقب selectors الـ entity collection.
فلا يضطر التطبيق إلى انتظار تأكيد نجاح عملية الـ entity على الخادم.

أما _الحفظ المتحفظ_ (pessimistic save) فلا يحدّث الـ store حتى يؤكد الخادم نجاح الحفظ،
ثم يحوّل NgRx Data هذا التأكيد إلى action من نوع "SUCCESS" يحدّث الـ entity collection.
ومع الحفظ _المتحفظ_ لن تكون التغييرات متاحة في الـ store قبل وصول هذا التأكيد.

قد تستغرق دورة التأكيد هذه (وغالبًا ستستغرق) وقتًا طويلًا، ولا بد أن يراعي التطبيق هذه الفجوة بطريقة ما.
يمكن للتطبيق أن "يجمّد" تجربة المستخدم (UX) (ربما بـ spinner من نوع modal وبـ guards للتنقل) حتى تكتمل دورة التأكيد.
وهذه شيفرة صعبة الكتابة، والـ race conditions فيها حتمية.
ومن الصعب أيضًا إخفاء هذه الفجوة عن المستخدم والحفاظ على استجابة تجربة المستخدم.

لا تظهر هذه المشكلة مع الحفظ المتفائل لأن البيانات المتغيرة تكون متاحة في الـ store فورًا.

<ngrx-docs-alert type="help">

يملك المطوّر دائمًا خيار انتظار تأكيد الحفظ المتفائل.
لكن بيانات الـ entity المتغيرة ستكون موجودة في الـ store أثناء ذلك الانتظار.

</ngrx-docs-alert>

### أخطاء الحفظ {#save-errors}

الجانب السلبي للحفظ المتفائل أن _الحفظ قد يفشل_ لأسباب كثيرة، منها انقطاع الاتصال
وانتهاء المهلة ورفض الخادم (server) للطلب.

عندما يرفض العميل (client) أو الخادم طلب الحفظ،
يعمل `EntityEffect.persist$` في NgRx dispatch لـ action خطأ ينتهي بـ `_ERROR`.

**لا تفعل دوال (functions) الـ entity reducer الافتراضية أي شيء عند أخطاء الحفظ.**

لا توجد مشكلة إذا كانت العملية _متحفظة_.
فالـ entity collection لم يُحدَّث، ولا يوجد تعارض واضح بين حالة (state) الـ entity
في الـ collection وحالته على الخادم.

أما إذا كانت العملية _متفائلة_، فقد أُضيف الـ entity في الـ collection المخزّن في الـ cache أو أُزيل منه أو حُدّث.
ولم يعد الـ entity والـ collection متسقين مع الحالة على الخادم.

قد تكون هذه مشكلة لتطبيقك.
فإذا فشل الحفظ، لم يعد الـ entity في الـ cache يعكس بدقة حالة الـ entity على الخادم.
وقد يحدث ذلك لأسباب أخرى (مثل أن يغيّر مستخدم آخر البيانات نفسها)،
لكنك عند حدوث خطأ في الحفظ تكون على الأرجح غير متطابق مع الخادم، وينبغي أن تتمكن من فعل شيء حيال ذلك.

يمنح تتبّع التغييرات المطوّر خيار الاستجابة لخطأ الخادم
بعمل dispatch لـ _undo action_ للـ entity (أو الـ entities)،
وبذلك يعيد الـ entity (أو الـ entities) إلى آخر حالة معروفة على الخادم.

الـ _undo_ **ليس** تلقائيًا.
فقد تكون لديك استراتيجيات أخرى للتعافي من أخطاء الحفظ تحافظ على
التغييرات غير المحفوظة للمستخدم.
والأمر متروك لك في تحديد هل تعمل dispatch لأحد actions `UNDO_...` ومتى.

## تتبّع التغييرات {#change-tracking}

يتتبّع NgRx Data حالة (state) تغيّر الـ entity في الخاصية `changeState` الخاصة بالـ entity collection.

عندما يكون تتبّع التغييرات مفعّلًا (وهذا هو الافتراضي)، تكون `changeState` _خريطة من المفتاح الأساسي إلى_ `changeState`.

<ngrx-docs-alert type="help">

يمكنك تعطيل تتبّع التغييرات لـ action بعينه أو للـ entity collection كله، كما هو
موضح [أدناه](#disable-change-tracking).

</ngrx-docs-alert>

### _ChangeState_ {#changestate}

تلتزم خريطة `changeState` بالواجهة (interface) التالية:

<ngrx-code-example header="ChangeState">

```ts
export interface ChangeState<T> {
  changeType: ChangeType;
  originalValue: T | undefined;
}

export enum ChangeType {
  Unchanged, // the entity has not been changed.
  Added, // the entity was added to the collection
  Updated, // the entity in the collection was updated
  Deleted, // the entity is scheduled for delete and was removed from collection.
}
```

</ngrx-code-example>

يصف _ChangeState_ entity تغيّر منذ آخر قيمة معروفة له من الخادم.
وتخبرك الخاصية (property) `changeType` كيف تغيّر.

<ngrx-docs-alert type="help">

الحالة (state) `Unchanged` حالة _ضمنية_.
فلا تُسجَّل في الخاصية `changeState` الخاصة بالـ entity collection إلا الـ entities التي تغيّرت.
وإذا لم يكن مفتاح الـ entity موجودًا، فافترض أنه `Unchanged` وأنه لم يتغير منذ آخر مرة
استُرجع فيها من الخادم أو حُفظ عليه بنجاح.

</ngrx-docs-alert>

_القيمة الأصلية_ هي آخر قيمة معروفة من الخادم.
يحتفظ الكائن (object) `changeState` بـ_القيمة الأصلية_ للـ entity في حالتين (_اثنتين_) من هذه الحالات: _Updated_ و_Deleted_.
أما الـ entity الـ _Unchanged_ فقيمته الحالية هي قيمته الأصلية، فلا حاجة إلى تكرارها.
وقد لا تكون هناك قيمة أصلية لـ entity أُضيف إلى الـ entity collection ولم يُحفظ بعد.

## الـ EntityActions وتتبّع التغييرات {#entityactions-and-change-tracking.}

يُنشأ الـ entity collection بخريطة `changeState` فارغة.

### تسجيل حالة التغيّر {#recording-a-change-state}

تسجّل كثير من دوال (functions) الـ reducer الخاصة بـ _EntityOp_ حالة (state) تغيّر الـ entity.
وبعد تسجيل الـ entity في `changeState`، لا يتغير عادةً `changeType` ولا `originalValue`.
فبعد أن يصبح الـ entity "added" أو "deleted" أو "updated" يبقى
كذلك حتى يُعمل له commit أو undo.

الحذف (remove) حالة خاصة لها قواعد خاصة.
[انظر أدناه](#delete).

فيما يلي أهم الـ `EntityOps` التي تسجّل entity في خريطة `changeState`:

<ngrx-code-example>

```ts
// Save operations when isOptimistic flag is true
SAVE_ADD_ONE;
SAVE_ADD_MANY;
SAVE_DELETE_ONE;
SAVE_DELETE_MANY;
SAVE_UPDATE_ONE;
SAVE_UPDATE_MANY;
SAVE_UPSERT_ONE;
SAVE_UPSERT_MANY;

// Cache operations
ADD_ONE;
ADD_MANY;
REMOVE_ONE;
REMOVE_MANY;
UPDATE_ONE;
UPDATE_MANY;
UPSERT_ONE;
UPSERT_MANY;
```

</ngrx-code-example>

### إزالة entity من خريطة _changeState_ {#removing-an-entity-from-the-changestate-map.}

يُفترض أن الـ entity الذي لا يوجد له إدخال في خريطة `ChangeState` لم يتغير.

تزيل عمليتا الـ _commit_ والـ _undo_ إدخالات من `ChangeState`، ما يعني فعليًا أنها تصبح "unchanged".

تزيل عمليات الـ **commit** الـ entities من `changeState` فحسب.
وليس لها أي تأثير آخر على الـ entity collection.

أما [عمليات الـ **undo**](#undo) فتستبدل الـ entities في الـ entity collection اعتمادًا على
المعلومات في خريطة `changeState`، فتعيدها إلى آخر حالة (state) معروفة لها على جانب الخادم، وتزيلها من خريطة `changeState`.
وتصبح هذه الـ entities "unchanged".

يتوقف الـ entity عن كونه في حالة تغيّر عندما يُرجع الخادم نسخة جديدة منه.
والعمليات التي تضع ذلك الـ entity في الـ store تزيله أيضًا من خريطة `changeState`.

فيما يلي العمليات التي تزيل entity محددًا أو أكثر من خريطة `changeState`.

<ngrx-code-example>

```ts
QUERY_ALL_SUCCESS;
QUERY_BY_KEY_SUCCESS;
QUERY_LOAD_SUCCESS;
QUERY_MANY_SUCCESS;
SAVE_ADD_ONE_SUCCESS;
SAVE_ADD_MANY_SUCCESS;
SAVE_DELETE_ONE_SUCCESS;
SAVE_DELETE_MANY_SUCCESS;
SAVE_UPDATE_ONE_SUCCESS;
SAVE_UPDATE_MANY_SUCCESS;
SAVE_UPSERT_ONE_SUCCESS;
SAVE_UPSERT_MANY_SUCCESS;
COMMIT_ONE;
COMMIT_MANY;
UNDO_ONE;
UNDO_MANY;
```

</ngrx-code-example>

### العمليات التي تفرّغ خريطة _changeState_ {#operations-that-clear-the-changestate-map.}

تعيد الـ `EntityOps` التي تستبدل كل entity في الـ entity collection أو تزيله ضبط `changeState` إلى كائن (object) فارغ أيضًا.
وتصبح كل الـ entities في الـ entity collection (إن وجدت) "unchanged".

<ngrx-code-example>

```ts
ADD_ALL;
QUERY_LOAD_SUCCESS;
REMOVE_ALL;
COMMIT_ALL;
UNDO_ALL;
```

</ngrx-code-example>

قد تفاجئك اثنتان منها.

1.  تُفسَّر `ADD_ALL` على أنها تحميل للـ cache من حالة (state) معروفة.
    ويُفترض أن هذه الـ entities _لم تتغير_.
    وإذا كان قصدك غير ذلك، فاستخدم `ADD_MANY`.

2.  تُفسَّر `REMOVE_ALL` على أنها مسح للـ cache دون شيء للحفظ. وإذا كان قصدك غير ذلك، فاستخدم _removeMany_.

يمكنك ضبط `changeState` (أو إعادة ضبطه) على أي قيمة بالعملية `EntityOp.SET_CHANGE_STATE`.

هذه عملية قوية جدًا ينبغي ألا تنفّذها إلا نادرًا.
وتفيد أكثر ما تفيد إذا أنشأت entity action خاصًا بك وكنت
تعدّل الـ entity collection بطريقة فريدة.

<a id="undo"></a>

## الـ _undo_ (التراجع) عن تغيير لم يُحفظ {#undo-(revert)-an-unsaved-change}

أمامك خيارات كثيرة للتعامل مع خطأ حفظ متفائل.
أحدها التراجع عن تغيير الـ entity إلى آخر حالة (state) معروفة له على الخادم بعمل dispatch لـ action من نوع _undo_.

هناك ثلاث عمليات `EntityOps` من نوع _undo_ تعيد الـ entities إلى حالتها السابقة:
`UNDO_ONE` و`UNDO_MANY` و`UNDO_ALL`.

في `UNDO_ONE` و`UNDO_MANY`، توجد معرّفات (ids) الـ entities المراد إعادتها في الـ payload الخاص بالـ action.

تعيد `UNDO_ALL` كل entity في خريطة `changeState`.

يُعاد كل entity على النحو التالي:

- `ADDED` - يُزال من الـ entity collection ويُهمل

- `DELETED` - تُضاف _القيمة الأصلية_ للـ entity المحذوف إلى الـ entity collection.
  وإذا كان الـ entity collection مرتبًا، فسيوضع في مكانه المناسب.
  وإذا لم يكن مرتبًا، فيُضاف إلى نهايته.

- `UPDATED` - يُحدَّث الـ entity collection بـ_القيمة الأصلية_ للـ entity.

إذا حاولت عمل undo أو إعادة لـ entity ليس معرّفه في خريطة `changeState`، فإن الـ action يُتجاهل بصمت.

<a id="delete"></a>

### حذف الـ entities وإزالتها {#deleting-removing-entities}

هناك قواعد خاصة لتتبّع التغييرات عند حذف entity من الـ entity collection أو إزالته منه

#### الـ entities المضافة {#added-entities}

عندما تزيل أو تحذف entity "added"، يزيل متتبّع التغييرات هذا الـ entity من خريطة `changeState`، لأنه لا توجد حالة (state) على الخادم (server) يمكن إعادته إليها.

ينبغي أن تزيل دوال (functions) الـ reducer التي تحذف الـ entities وتزيلها الـ _entity المضاف_ من الـ entity collection فورًا.

<ngrx-docs-alert type="help">

تزيل دوال الـ reducer الافتراضية للحذف والإزالة هذه الـ entities فورًا.

</ngrx-docs-alert>

وينبغي ألا ترسل طلبات HTTP DELETE إلى الخادم لأن هذه الـ entities غير موجودة عليه.

<ngrx-docs-alert type="help">

لا يرسل الـ effect الافتراضي `EntityEffects.persist$` طلبات HTTP DELETE لهذه الـ entities.

</ngrx-docs-alert>

#### الـ entities المحدَّثة {#updated-entities}

الـ entity المسجّل في خريطة `changeState` على أنه "updated"
يُعاد تصنيفه إلى "deleted".
وتبقى قيمة `originalValue` كما هي.
والتراجع عن التغيير يعيد الـ entity إلى الـ entity collection بحالته قبل التحديث.

<a id="merge-strategy"></a>

### استراتيجيات الدمج {#merge-strategies}

يمكنك تحديد كيفية دمج NgRx Data للـ entities بعد استعلام أو حفظ أو عملية على الـ cache،
بضبط الخاصية (property) الاختيارية `mergeStrategy` في الـ entity action على واحدة من قيم الـ enum الثلاث التالية:

1. `IgnoreChanges` - تحديث الـ entities في الـ entity collection مع تجاهل تتبّع التغييرات كله في هذه العملية. ولا يُمسّ `changeState` الخاص بكل entity.

2. `PreserveChanges` - تحدّث القيم الحالية للـ entities غير المتغيرة.
   وفي كل entity متغير تحافظ على القيمة الحالية وتستبدل `originalValue` بالـ entity المدموج.
   وهذا هو الافتراضي عند نجاح الاستعلام.

3. `OverwriteChanges` - تستبدل الـ entities الحالية في الـ entity collection.
   وفي كل entity مدموج تتخلص من `changeState` وتضبط `changeType` على "unchanged".
   وهذا هو الافتراضي عند نجاح الحفظ.

تعطيل تتبّع التغييرات بـ `IgnoreChanges` هو الخيار الأكثر شيوعًا.

<a id="disable-change-tracking"></a>

### تعطيل تتبّع التغييرات {#disable-change-tracking}

يمكنك إلغاء تتبّع التغييرات للـ entity collection كله بضبط الخاصية (property) `noChangeTracking` للـ collection على `true` في `entityMetadata`.
وعندما تكون `true`، لا يتتبّع NgRx Data أي تغييرات لهذا الـ entity collection
وتبقى الخاصية `EntityCollection.changeState` كائنًا (object) فارغًا.

ويمكنك إلغاء تتبّع التغييرات لـ entity action _معيّن_ بتمرير `mergeStrategy` في `EntityActionOptions` الاختيارية التي يمكنك تمريرها في الـ payload الخاص بالـ action.

> إذا لم تحدّد `MergeStrategy`، يستخدم NgRx Data القيمة الافتراضية لذلك الـ action.

إذا كنت تعمل dispatch لـ action بواسطة `EntityDispatcher` ولا تريد تتبّع التغييرات فيه، فيمكنك كتابة شيء كهذا:

```typescript
const hero: Hero = { id: 42, name: 'Francis' };

dispatcher.addOneToCache(hero, {
  mergeStrategy: MergeStrategy.IgnoreChanges,
});
```

ويمكنك أيضًا تمرير هذا الخيار إلى دوال (functions) facade مفيد من نوع `EntityCollectionService`، مثل `HeroService` المخصص لديك:

```typescript
const hero: Hero = { id: 42, name: 'Francis' };

heroService.addOneToCache(hero, {
  mergeStrategy: MergeStrategy.IgnoreChanges,
});
```

وإذا أعددت الـ `EntityAction` مباشرة بواسطة `EntityActionFactory`، فقد يبدو الأمر هكذا:

```typescript
const hero: Hero = { id: 42, name: 'Francis' };

const payload: EntityActionPayload = {
  entityName: 'Hero',
  entityOp: EntityOp.ADD_ONE,
  data: hero,
  mergeStrategy: MergeStrategy.IgnoreChanges,
  // .. other options ..
};

const action = factory.create(payload);
```
