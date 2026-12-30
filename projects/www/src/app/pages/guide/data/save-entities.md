<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# حفظ عدة entities {#saving-multiple-entities}

تحتاج تطبيقات كثيرة إلى حفظ عدة entities في الوقت نفسه ضمن معاملة (transaction) واحدة.

حفظ عدة entities ميزة من الدرجة الأولى (first class).
ونقصد بذلك أن NgRx Data تقدّم حلًا مدمجًا لحفظ عدة entities،
ويتسق مع NgRx Data نفسها:

- يعرّف `ChangeSet` الذي يصف `ChangeOperations` المطلوب تنفيذها على عدة entities من أنواع (types) مختلفة.
- فيه مجموعة من الـ actions على مستوى الـ cache هي `SAVE_ENTITIES...`.
- فيه `EntityCacheDispatcher` لعمل dispatch لهذه الـ actions.
- يوفّر `EntityCacheEffects` الذي يرسل طلبات (requests) `SAVE_ENTITIES` غير المتزامنة (asynchronous) إلى الخادم (server)،
  ويُرجع النتائج على هيئة actions من النوع `SAVE_ENTITIES_SUCCESS` أو `SAVE_ENTITIES_ERROR`.
- يوفّر `EntityCacheDataService` افتراضيًا لتنفيذ طلبات http هذه إلى الخادم.
- يتكامل مع تتبّع التغييرات.
- يفوّض كل تغيير على مستوى الـ entity collection إلى `entity-collection-reducer-methods` (القابلة للتخصيص).

<ngrx-docs-alert type="help">

كان يمكنك تنفيذ حفظ عدة entities بنفسك قبل الإصدار 6.1.
فتعرّف بروتوكولًا خاصًا بك وتتعامل مع `EntityCache` مباشرة بعمل dispatch لـ `SET_ENTITY_CACHE`
بعد تحديث نسخة من الـ cache الحالي قبل الحفظ وبعده.
وكانت الـ reducers على مستوى الـ collection في `entity-collection-reducer-methods` و`EntityAdapters` في NgRx ستساعدك.

لن يكون ذلك سهلًا، وفيه خطوات كثيرة يسهل إغفالها. لكن يمكنك فعله.

</ngrx-docs-alert>

### الحفظ باستخدام _EntityCacheDispatcher.saveEntities()_ {#save-with-entitycachedispatcher.saveentities()}

يتضمن هذا الإصدار من NgRx Data الـ `EntityCacheDispatcher` الجديد، وفيه دوال (functions) تسهّل إنشاء كل actions الـ entity cache وعمل dispatch لها.

احفظ مجموعة من تغييرات الـ entities باستدعاء `saveEntities()` من الـ dispatcher.
استدعِها مع URL وكائن (object) `ChangeSet` يصف تغييرات الـ entities التي يجب أن يحفظها الـ API في الخادم (server) عند نقطة نهاية الـ URL.

يعرض التطبيق التجريبي سيناريو بسيطًا لـ `saveEntities`.
فيه زر في صفحة _Villains_ يحذف كل الـ villains.

في المثال التالي نريد إضافة `Hero` وحذف اثنين من `Villains` في المعاملة نفسها.
ونفترض أن لدينا خادمًا جاهزًا للتعامل مع هذا الطلب.

أنشئ أولًا التغييرات (كل منها `ChangeSetItem`) الخاصة بالـ `ChangeSet`.

<ngrx-code-example>

```ts
import { ChangeSetOperation } from '@ngrx/data';
...
const changes: ChangeSetItem[] = [
  {
    op: ChangeSetOperation.Add,
    entityName: 'Hero',
    entities: [hero]
  },
  {
    op: ChangeSetOperation.Delete,
    entityName: 'Villain',
    entities: [2, 3] // delete by their ids
  }
];
```

</ngrx-code-example>

تسهّل `changeSetItemFactory` كتابة هذه التغييرات.

```typescript
import { changeSetItemFactory as cif } from '@ngrx/data';
...
const changes: ChangeSetItem[] = [
  cif.add('Hero', hero),
  cif.delete('Villain', [2, 3])
];
```

اعمل الآن dispatch لـ `saveEntities` مع `ChangeSet` لهذه التغييرات.

```typescript
const changeSet: ChangeSet = { changes, tag: 'Hello World' };

cacheEntityDispatcher
  .saveEntities(changeSet, saveUrl)
  .subscribe((result) => log('Saved ChangeSet'));
```

الدالة `saveEntities(changeSet, saveUrl)` تُرجع `Observable<ChangeSet>`،
يُصدر `ChangeSet` جديدًا بعد أن يُرجع الـ API في الخادم (عند نقطة نهاية `saveUrl`) استجابة ناجحة.

يحتوي الـ `ChangeSet` المُصدَر على البيانات التي أرجعها الخادم لكل الـ entities المتأثرة.

يمكن للتطبيق انتظار انتهاء الـ observable الذي تُرجعه `saveEntities()` (بنجاح أو بخطأ) قبل المتابعة، مثل الانتقال إلى صفحة أخرى.

#### آلية العمل {#how-it-works}

تنشئ الدالة (function) داخليًا action من النوع `SAVE_ENTITIES` يحتوي الـ payload الخاص به على الـ `ChangeSet`.
ويحمل الـ action أيضًا الـ URL الذي يجب إرسال طلب (request) الحفظ إليه، و`correlationId` (انظر أدناه).

تعمل الدالة dispatch لهذا الـ action إلى الـ store، حيث يعالجه `EntityCacheReducer`.
وإذا كان الـ action متفائلًا (optimistic)، يحدّث الـ reducer الـ cache بالتغييرات فورًا.

بعد ذلك يلتقط `EntityCacheEffects` الـ action `SAVE_ENTITIES` ويرسل طلب "حفظ التغييرات" إلى
نقطة نهاية الـ API في الخادم (server) (الـ URL).

إذا نجح الطلب، يُرجع الخادم بيانات كل الـ entities التي تغيّرت (والتي حُذفت).
ويضع `EntityCacheEffects` هذه البيانات في action من النوع `SAVE_ENTITIES_SUCCESS` ويعمل له dispatch إلى الـ store.

يحدّث `EntityCacheReducer` الـ cache عند الـ action `SAVE_ENTITIES_SUCCESS`
ببيانات الـ entities القادمة من الخادم (وقد تكون معدّلة).

في الأثناء، يراقب الـ `Observable<ChangeSet>` الذي تُرجعه `saveEntities()` من الـ dispatcher
الـ stream الخاص بالـ actions التي يُعمل لها dispatch في الـ store.
وعندما يظهر action من النوع `SAVE_ENTITIES_SUCCESS` (أو `SAVE_ENTITIES_ERROR`) و
له `correlationId` نفسه الخاص بالـ action الأصلي `SAVE_ENTITIES`،
يُصدر الـ observable الـ `ChangeSet` (أو الخطأ).

وبذلك يعرف من يعمل subscribe في هذا الـ observable أن طلب _حفظ الـ entities_ هذا قد "انتهى".

<ngrx-docs-alert type="help">

هذه العملية المعقدة هي الأسلوب المعتاد في NgRx. والمطلوب منك فقط أن تعرف أنك تستدعي `saveEntities()` مع الـ `ChangeSet` والـ URL، ثم تنتظر حتى يُصدر الـ observable المُرجَع.

</ngrx-docs-alert>

#### _ChangeSet_ {#changeset}

واجهة (interface) `ChangeSet` بنية بسيطة فيها خاصية (property) واحدة أساسية هي
`changes`، وتحتوي على بيانات الـ entities المراد حفظها.

<ngrx-code-example header="ChangeSet">

```ts
export interface ChangeSet<T = any> {
  /** An array of ChangeSetItems to be processed in the array order */
  changes: ChangeSetItem[];

  /**
   * An arbitrary, serializable object that should travel with the ChangeSet.
   * Meaningful to the ChangeSet producer and consumer. Ignored by NgRx Data.
   */
  extras?: T;

  /** An arbitrary string, identifying the ChangeSet and perhaps its purpose */
  tag?: string;
}
```

</ngrx-code-example>

في صلبها الخاصية `changes`، وهي مصفوفة (array) من `ChangeSetItems` يصف كل عنصر فيها عملية تغيير تُنفَّذ على entity واحد أو أكثر من نوع معيّن.

مثلًا:

- يمكن لـ `ChangeSetAdd` أن يضيف 3 entities جديدة من نوع `Hero` إلى الـ entity collection الخاص بـ `Hero` في الخادم.
- يمكن لـ `ChangeSetUpdate` أن يحدّث اثنين من entities `Villain` الموجودة.
- يمكن لـ `ChangeSetDelete` أن يحذف entity من نوع `SideKick` بمفتاحه الأساسي.
- يمكن لـ `ChangeSetUpsert` أن يضيف entities جديدتين من نوع `SuperPower` ويحدّث entity ثالثًا منها.

هناك أربع `ChangeSetOperations`

<ngrx-code-example header="ChangeSetOperation">

```ts
export enum ChangeSetOperation {
  Add = 'Add',
  Delete = 'Delete',
  Update = 'Update',
  Upsert = 'Upsert',
}
```

</ngrx-code-example>

<ngrx-docs-alert type="help">

الـ `Upsert` طلب للتعامل مع الـ entities في `ChangeSetItem` على أنها إما entities جديدة _أو_ تحديثات لـ entities _موجودة_.

</ngrx-docs-alert>

يتبع كل نوع من `ChangeSetItem` نمطًا مشابهًا لـ `ChangeSetAdd`.

<ngrx-code-example header="ChangeSetAdd">

```ts
export interface ChangeSetAdd<T = any> {
  op: ChangeSetOperation.Add;
  entityName: string;
  entities: T[];
}
```

</ngrx-code-example>

لكل أنواع `ChangeSetItem` الخصائص `op` و`entityName` و`entities`.
ولا تختلف جوهريًا إلا في طبيعة المصفوفة `entities` التي تقابل عملية التغيير:

- Add: الـ entities
- Delete: المفاتيح الأساسية للـ entities المراد حذفها
- Update: كائنات `Update<T>` من NgRx Entity
- Upsert: الـ entities

#### الحفظ المتحفظ / المتفائل {#pessimistic---optimistic-save}

تعمل الدالة `EntityCacheDispatcher.saveEntities` dispatch للـ action `SAVE_ENTITIES` (مع `ChangeSet` الخاص به) إلى الـ store، حيث يعالجه `EntityCacheReducer`.

إذا كان الـ action متحفظًا (pessimistic)، يضبط الـ reducer الـ flags `loading` للـ collection لكنه لا يحدّث الـ entities في الـ cache.
أما الـ reducer الخاص بالـ action `SAVE_ENTITIES_SUCCESS`، الذي يحمل الـ payload الخاص به الـ entities التي حُفظت بنجاح، فيحدّث الـ entities المخزنة في الـ cache.

وإذا كان الـ action متفائلًا (optimistic)، يطبّق الـ reducer التغييرات على الـ cache فورًا، قبل إرسالها إلى الخادم (server).

يمكنك تحديد "optimistic" أو "pessimistic" في المعامل (parameter) `options`.
وإذا لم تحدد هذا الخيار، تستخدم NgRx Data القيمة الافتراضية في
`EntityDispatcherDefaultOptions.optimisticSaveEntities`.
وهي `false` (متحفظ) افتراضيًا.

#### تحديد القيم الافتراضية الخاصة بك {#specify-your-own-defaults}

يمكنك توفير قيم افتراضية بديلة.

```typescript
 {
  provide: EntityDispatcherDefaultOptions,
  useValue: myDispatcherDefaultOptions
}
```

#### الخادم {#server}

يجب أن يكون الـ API في الخادم (server) (المستقبِل المعتاد لـ `ChangeSet`) قادرًا على معالجة الطلب (request).
ولا تعرف NgRx Data إن كان الـ API يستطيع معالجة `ChangeSet` أم لا (ويشمل ذلك قدرته على التعامل مع upserts).

وكما هو الحال دائمًا، احرص على ألا ترسل إلا ما يستطيع الـ API في الخادم التعامل معه.

#### EntityCacheEffects {#entitycacheeffects}

يمكنك التعامل بنفسك مع طلب (request) HTTP غير المتزامن (asynchronous) _لحفظ التغييرات_، بإجراء استدعاءاتك الخاصة إلى الخادم (server) بالطريقة التي تريدها.

يمكن لحلك استخدام `EntityCacheDispacher` لعمل dispatch للـ actions `SAVE_ENTITIES` و`SAVE_ENTITIES_SUCCESS` و`SAVE_ENTITIES_ERROR` من أجل تحديث الـ cache وإدارة `ChangeState` للـ entities الموجودة في `ChangeSet`.

والأفضل ربما أن تترك `EntityCacheEffects` تتولى ذلك عنك بطريقة مشابهة لـ `EntityEffects` في الإصدار 6 لحفظ entity واحد.

يستمع الـ effect `EntityCacheEffects.saveEntities$` إلى `SAVE_ENTITIES` ويرسل طلبًا إلى الـ URL المحدد عبر `EntityCacheDataService` (الجديد).
ثم يأخذ الاستجابة (response) ويعمل dispatch لـ `SAVE_ENTITIES_SUCCESS` أو `SAVE_ENTITIES_ERROR` بحسب الحال.

<ngrx-docs-alert type="help">

إذا فضّلت أن تتولى التواصل مع الخادم بنفسك،
يمكنك تعطيل `EntityCacheEffects` بتوفير تنفيذ فارغ (null) في `NgModule`، مثلًا:

```typescript
{
  provide: EntityCacheEffects: useValue: {
  }
}
```

</ngrx-docs-alert>

#### EntityCacheDataService {#entitycachedataservice}

يبني الـ service `EntityCacheDataService` طلب POST الفعلي ويرسله إلى الـ URL الخاص بالـ API المعطى.

نتوقع ألا يدعم معظم منفذي الـ API في الخادم (server) بنية `Update` الخاصة بـ NgRx Entity داخل `ChangeSet`.
لذلك تستخرج الدالة `EntityCacheDataService.saveEntities()`
الخاصية `changes` من `Updates<T>[]` وترسلها إلى الخادم؛ ثم تعيد بناء `Updates<T>[]` من استجابة (response) الخادم، حتى يرى مستهلك NgRx Data للاستجابة بنى `Update` هذه.

وكما هو الحال دائمًا، يمكنك توفير تنفيذ بديل:

```typescript
{
  provide: EntityCacheDataService: useClass: MyCacheDataService;
}
```

#### تحديث الـ store ببيانات استجابة الخادم {#updating-the-store-with-server-response-data}

إذا كان الحفظ متحفظًا (pessimistic)، يبقى `EntityCache` دون تغيير حتى يستجيب الخادم (server).
وتحتاج إلى النتائج من الخادم لتحديث الـ cache.

<ngrx-docs-alert type="help">

التغييرات موجودة في الـ cache أصلًا مع الحفظ المتفائل (optimistic).
لكن قد يكون الخادم أجرى تغييرات إضافية على البيانات،
وفي هذه الحالة تريد (إعادة) تطبيق بيانات استجابة الخادم على الـ cache.

</ngrx-docs-alert>

يُفترض أن يُرجع الـ API في الخادم بيانات كل الـ entities التي تغيّرت على
هيئة `ChangeSet`.

كثيرًا ما يعالج الخادم الـ entities المحفوظة دون أن يغيّرها،
فلا حاجة فعلية إلى أن يُرجع البيانات.
فالـ `ChangeSet` الأصلي للطلب (request) يحتوي على كل المعلومات اللازمة لتحديث الـ cache.
والرد بـ `"204-No Content"` بدلًا من ذلك يوفّر الوقت وعرض النطاق الترددي والمعالجة.

يمكن للخادم أن يرد بـ `"204-No Content"` ولا يُرجع شيئًا.
ويتعرّف `EntityCacheEffects` على هذه الحالة و
يُرجع action للنجاح _مشتقًا_ من `ChangeSet` الطلب الأصلي.

إذا كان الحفظ متحفظًا، يُرجع action من النوع `SaveEntitiesSuccess` ومعه `ChangeSet` الأصلي في الـ payload.

وإذا كان الحفظ متفائلًا، فالتغييرات موجودة في الـ cache أصلًا ولا فائدة من تحديثه.
وبدلًا من ذلك يُرجع الـ effect observable من نوع merge يزيل الـ flags `loading`
لكل نوع entity في `CacheSet` الأصلي.

#### _EntityOPs_ جديدة لحفظ عدة entities {#new-entityops-for-multiple-entity-save}

عندما يرد الخادم (server) بـ `ChangeSet`، أو يعيد الـ effect استخدام `ChangeSet` الطلب الأصلي، يُرجع الـ effect action من النوع `SAVE_ENTITIES_SUCCESS` ومعه الـ `ChangeSet` في الـ payload.

لهذا الـ `ChangeSet` البنية نفسها الخاصة بالذي في الـ action `SAVE_ENTITIES`، الذي كان مصدر طلب (request) HTTP.

يحوّل `EntityCacheReducer` الخاصية `ChangeSet.changes` إلى
سلسلة من `EntityActions` موجهة إلى الـ reducers الخاصة بالـ entity collection.

لا يرى الـ `store` هذه الاستدعاءات للـ reducer أبدًا (ولن تراها في أدوات redux).
بل تُطبَّق بصورة متزامنة (synchronous) وبالتتابع على نسخة من الكائن (object) `EntityCache`.

بعد اختزال كل `ChangeSet.changes`، يُرجع `EntityCacheReducer` الـ `EntityCache` المحدّث، ويحصل `Store` في NgRx على الـ cache الجديد المحدّث بالكامل دفعة واحدة.

وهذا يعني أن الـ cache يكون في حالة (state) مستقرة، مع تحديث كل العلاقات، قبل أن تعلم أي شيفرة خارج الـ store بالتغييرات.

عندها ستُصدر كل `selectors$` الخاصة بالـ entities المتأثرة.

#### _EntityOPs_ جديدة لحفظ عدة entities {#new-entityops-for-multiple-entity-save}

وكما هو الحال دائمًا، تعرف الـ reducers الخاصة بالـ entity collection ما تفعله بناءً على `EntityAction.entityOp`.

قبل الإصدار 6.1، كانت `EntityOps` الخاصة بـ _save_ تعمل مع entity واحد فقط.
ويضيف هذا الإصدار إلى `EntityOp` actions لحفظ عدة entities:
`SAVE_ADD_MANY...` و`SAVE_DELETE_MANY...` و`SAVE_UPDATE_MANY...` و`SAVE_UPSERT_MANY...`.

<ngrx-docs-alert type="help">

لا توجد `EntityCommands` مقابلة لهذه الـ ops لأن حفظ عدة entities يُعمل له dispatch (عبر الـ actions `SAVE_ENTITIES..`) إلى الـ reducer الخاص بـ `EntityCache`،
وليس إلى reducer خاص بـ collection (على الأقل في هذا الإصدار).

</ngrx-docs-alert>

#### المعاملات {#transactions}

تقع على عاتق الخادم (server) معالجة `ChangeSet` كمعاملة (transaction).
وهذا سهل إذا كان مخزن البيانات في الخادم قاعدة بيانات علائقية.

وإذا كان مخزن البيانات لديك لا يدعم المعاملات، فعليك أن تقرر ما إذا كانت ميزة حفظ عدة entities مناسبة لك.

في عميل (client) NgRx Data تكون "transactional" بمعنى أن النتيجة الناجحة التي يُرجعها الخادم تُطبَّق على الـ cache دفعة واحدة.
وإذا أرجع الخادم نتيجة خطأ فلا يُمس الـ cache.

**_مهم_**: إذا حفظت بصورة متفائلة (optimistic)، تحدّث NgRx Data الـ cache _قبل_ إرسال الطلب (request) إلى الخادم.

_لا تتراجع_ NgRx Data تلقائيًا عن تغييرات `EntityCache` عندما يفشل _الحفظ المتفائل_.

لكن لحسن الحظ، حدّثت الـ reducers الخاصة بالـ collection في NgRx Data الـ `ChangeState` للـ entities المتأثرة _قبل دمج_ التغييرات في الـ cache (انظر `ChangeTracker` في NgRx Data).

لديك خيارات جيدة إذا فشل الحفظ.

- يمكنك _التراجع_ باستخدام `ChangeTracker`.
- يمكنك المحاولة مرة أخرى.
- يمكنك إفشال التطبيق.

دع تحليلك للفشل وقواعد العمل في تطبيقك ترشدان قرارك.

#### الإلغاء {#cancellation}

يمكنك محاولة إلغاء الحفظ بعمل dispatch للـ action `SAVE_ENTITIES_CANCEL` مع
**correlation id** الخاص بـ _action الحفظ_ الذي تريد إلغاءه.

يُخبر الوسيط (argument) الاختياري، وهو مصفوفة (array) `EntityNames`، الـ reducer الخاص بـ `EntityCache` بإيقاف الـ flags `loading`
للـ collections المسمّاة في تلك المصفوفة (وكان `SAVE_ENTITIES` قد شغّلتها).
ويمكنك أيضًا تقديم "سبب" للإلغاء والـ tag المعتاد للـ action.

يراقب الـ effect `EntityCacheEffects.saveEntitiesCancel$` هذا الـ action ويُمرَّر إلى
`EntityCacheEffects.saveEntities$`، حيث يمكنه محاولة إلغاء عملية الحفظ
أو على الأقل منع استجابة (response) الخادم (server) من تحديث الـ cache.

<ngrx-docs-alert type="help">

ليس واضحًا أن هذه فكرة جيدة في أي وقت.
فلا يمكنك أن تطلب من الخادم الإلغاء بهذه الطريقة، ولا أن تعرف هل حفظ الخادم أم لا.
كما لا يمكنك الاعتماد على معالجة طلب الإلغاء قبل أن يستلم العميل استجابة الخادم
ويطبّق التغييرات في الخادم أو على الـ cache.

إذا ألغيت قبل وصول نتائج الخادم، فلن يحاول `EntityCacheEffect` تحديث
الـ cache بنتائج الخادم التي تصل متأخرة.
وبدلًا من ذلك سيُصدر الـ effect الـ action `SAVE_ENTITIES_CANCELED`.
ويتجاهل الـ reducer الخاص بـ `EntityCache` هذا الـ action، لكن يمكنك الاستماع إليه بين الـ actions في الـ store،
وبذلك تعرف أن الإلغاء نفذ في العميل.

</ngrx-docs-alert>
