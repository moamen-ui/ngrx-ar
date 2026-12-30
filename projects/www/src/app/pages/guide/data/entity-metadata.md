<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ Entity Metadata {#entity-metadata}

تحتفظ مكتبة NgRx Data بـ **_cache_** لبيانات الـ entity collections في الـ _store الخاص بـ NgRx_.

تُخبر أنت مكتبة NgRx Data بتلك الـ collections والـ entities التي تحتويها عبر **_entity metadata_**.

تنتمي الـ entities داخل الـ collection إلى **_نوع (type) entity_** واحد.
يظهر كل _نوع entity_ كنسخة مسمّاة من واجهة (interface) [**`EntityMetadata<T>`**](#metadata-properties) في NgRx Data.

يمكنك تحديد الـ metadata لعدة entities في الوقت نفسه داخل **`EntityMetadataMap`**.

إليك مثالًا على `EntityMetadataMap` مشابهًا للموجود في التطبيق التجريبي،
يحدد الـ metadata لـ entities اثنين، هما `Hero` و`Villain`.

<ngrx-code-example header="app-entity-metadata.ts">

```ts
export const appEntityMetadata: EntityMetadataMap = {
  Hero: {
    /* optional settings */
    filterFn: nameFilter,
    sortComparer: sortByName,
  },
  Villain: {
    villainSelectId, // necessary if key is not `id`

    /* optional settings */
    entityName: 'Villain', // optional because same as map key
    filterFn: nameAndSayingFilter,
    entityDispatcherOptions: {
      optimisticAdd: true,
      optimisticUpdate: true,
    },
  },
};
```

</ngrx-code-example>

## تسجيل الـ metadata {#register-metadata}

يجب عليك تسجيل الـ metadata لدى `EntityDefinitionService` الخاص بـ NgRx Data.

أسهل طريقة لتسجيل الـ metadata هي تعريف `EntityMetadataMap` واحد للتطبيق كله وتحديده في المكان الوحيد الذي تهيّئ فيه مكتبة NgRx Data:

```typescript
    EntityDataModule.forRoot({
      ...
      entityMetadata: appEntityMetadata,
      ...
    })
```

إذا عرّفت الـ entities في عدة modules مختلفة من Angular تُحمَّل بصورة _eager_، يمكنك إضافة الـ metadata لكل module باستخدام الـ multi-provider.

```typescript
{ provide: ENTITY_METADATA_TOKEN, multi: true, useValue: someEntityMetadata }
```

لن تنجح هذه الطريقة مع module _lazy-loaded_.
فقد كان الـ provider الخاص بـ `ENTITY_METADATA_TOKEN` قد ضُبط واستُهلك بالفعل عند وصول الـ module الـ _lazy-loaded_.

بدلًا من ذلك، يجب أن يحقن الـ module الـ `EntityDefinitionService`
ويسجّل الـ metadata مباشرةً باستخدام إحدى دوال (functions) التسجيل.

```typescript
@NgModule({...})
class LazyModule {
  constructor(eds: EntityDefinitionService) {
    eds.registerMetadataMap(this.lazyMetadataMap);
  }
  ...
}
```

## خصائص الـ metadata {#metadata-properties}

تصف واجهة (interface) `EntityMetadata<T>` جوانب نوع (type) الـ entity التي تخبر مكتبة NgRx Data بكيفية إدارة الـ collections لبيانات الـ entity من النوع `T`.

النوع `T` هو تمثيل تطبيقك بلغة TypeScript لذلك الـ entity؛ ويمكن أن يكون واجهة أو صنفًا (class).

### _entityName_ {#entityname}

الـ `entityName` الخاص بالنوع هو **الخاصية (property) الوحيدة المطلوبة في الـ metadata**.
وهو المفتاح الفريد لـ metadata نوع الـ entity في الـ cache.

ويجب _تحديده_ لكل نسخة من `EntityMetadata` على حدة.
وإذا حذفته في `EntityMetadataMap`، يصبح _مفتاح_ الـ map هو `entityName` كما في هذا المثال.

```typescript
const map = {
  Hero: {}, // "Hero" becomes the entityName
};
```

تهم تهجئة `entityName` وطريقة كتابة أحرفه (وهي عادةً PascalCase) في اصطلاحات NgRx Data. فهو يظهر في [_entity actions_](guide/data/entity-actions) المولَّدة، وفي رسائل الخطأ، وفي عمليات الحفظ (persistence).

والأهم أن [_entity dataservice_](guide/data/entity-dataservice) الافتراضي ينشئ عناوين URL لموارد HTTP من النسخة ذات الأحرف الصغيرة لهذا الاسم. فمثلًا، إذا كان `entityName` هو "Hero"، فإن الـ data service الافتراضي سيرسل طلب (request) POST إلى URL مثل `'api/hero'`.

<ngrx-docs-alert type="help">

يولّد افتراضيًا _صيغة الجمع_ لاسم الـ entity عند تجهيز URL لمورد الـ _collection_.

لكنه ليس جيدًا في صياغة الجمع.
فسيُنتج `'api/heros'` كـ URL لجلب _كل الـ heroes_ لأنه يضيف `'s'` إلى نهاية اسم الـ entity بالأحرف الصغيرة دون تمييز.

وبالطبع فإن الجمع الصحيح لـ "hero" هو "hero**es**" وليس "hero**s**".
سترى كيف تصحح هذه المشكلة [أدناه](#plurals).

</ngrx-docs-alert>

### _filterFn_ {#filterfn}

تتيح تطبيقات كثيرة للمستخدم تصفية entity collection مخزّن في الـ cache.

في التطبيق التجريبي المرافق، يمكن للمستخدم تصفية الـ _heroes_ بالاسم، وتصفية الـ _villains_ بالاسم أو بـ _saying_ الشرير.

رأينا أن هذا السيناريو الشائع يستحق أن يُبنى داخل مكتبة NgRx Data. لذلك يمكن أن تكون لكل entity دالة (function) تصفية _اختيارية_.

يطبّق الـ selector المسمّى `filteredEntities` في كل collection دالة التصفية على الـ collection، بناءً على معايير التصفية التي يحددها المستخدم، والمحفوظة في الخاصية (property) `filter` في الـ entity collection المخزّن.

وإذا لم توجد دالة تصفية، فإن `filteredEntities` يطابق الـ selector المسمّى `selectAll`، الذي يُرجع كل الـ entities في الـ collection.

تأخذ دالة التصفية (انظر `EntityFilterFn`) entity collection ومعايير التصفية التي يحددها المستخدم (_نمط_ التصفية)، وتُرجع مصفوفة (array) بالـ entities المختارة.

إليك مثالًا يصفّي الـ entities التي لها خاصية `name` تحتوي قيمتها على سلسلة البحث.

```typescript
export function nameFilter(
  entities: { name: string }[],
  search: string
) {
  return entities.filter((e) => -1 < e.name.indexOf(search));
}
```

تتضمن مكتبة NgRx Data دالة مساعدة هي `PropsFilterFnFactory<T>`، تنشئ دالة تصفية للـ entity تعامل مُدخل المستخدم
على أنه تعبير نمطي (regular expression) لا يفرّق بين الأحرف الكبيرة والصغيرة، وتطبّقه على خاصية واحدة أو أكثر من خصائص الـ entity.

يستخدم التطبيق التجريبي هذه الدالة المساعدة لإنشاء دوال تصفية الـ heroes والـ villains. وهكذا ينشئ التطبيق الدالة `nameAndSayingFilter` للـ villains.

```typescript
/**
 * Filter for entities whose name or saying
 * matches the case-insensitive pattern.
 */
export function nameAndSayingFilter(
  entities: Villain[],
  pattern: string
) {
  return (PropsFilterFnFactory<Villain>)[('name', 'saying')](
    entities,
    pattern
  );
}
```

### _selectId_ {#selectid}

يجب أن يكون لكل نوع (type) entity _مفتاح أساسي_ (primary key) قيمته عدد صحيح أو سلسلة نصية (string).

تفترض مكتبة NgRx Data أن للـ entity خاصية (property) `id` قيمتها هي المفتاح الأساسي.

ليس لكل entity خاصية مفتاح أساسي اسمها `id`. فقد يكون المفتاح الأساسي لبعض الـ entities هو القيمة المركّبة من خاصيتين أو أكثر.

في هذه الحالات، تحدد دالة (function) `selectId` تُرجع، عند إعطائها نسخة من الـ entity، قيمة المفتاح الأساسي، وتكون عددًا صحيحًا أو سلسلة نصية.

في [اختبارات](https://github.com/ngrx/platform/blob/main/modules/data/spec/reducers/entity-collection-reducer.spec.ts) الـ _EntityCollectionReducer_،
يملك النوع `Villain` خاصية مفتاح أساسي نصية اسمها `key`.
والدالة `selectorId` هي:

```typescript
selectId: (villain: Villain) => villain.key;
```

### _sortComparer_ {#sortcomparer}

تحتفظ مكتبة NgRx Data بـ entities الـ collection بترتيب معيّن.

<ngrx-docs-alert type="help">

هذه في الواقع ميزة في مكتبة NgRx Entity التي تقوم عليها.

</ngrx-docs-alert>

الترتيب الافتراضي هو الترتيب الذي تصل به الـ entities من الخادم (server).
أما الـ entities التي تضيفها فتُدفع إلى نهاية الـ collection.

قد تفضّل إبقاء الـ collection بترتيب آخر.
وعندما توفّر دالة (function) `sortComparer`، تُبقي مكتبة NgRx الـ collection بالترتيب الذي يحدده الـ comparer الخاص بك.

في التطبيق التجريبي، لا يحتوي الـ metadata الخاص بالـ villains على comparer، لذا تكون الـ entities بالترتيب الافتراضي.

أما الـ metadata الخاص بالـ heroes ففيه comparer اسمه `sortByName` يُبقي الـ collection مرتبًا أبجديًا بحسب `name`.

```typescript
export function sortByName(
  a: { name: string },
  b: { name: string }
): number {
  return a.name.localeCompare(b.name);
}
```

شغّل التطبيق التجريبي وجرّب تغيير أسماء الـ heroes الحاليين أو إضافة heroes جدد.

يمكن لتطبيقك استدعاء الـ selector المسمّى `selectKey` لرؤية خاصية (property) `ids` في الـ collection، التي تُرجع مصفوفة (array) بقيم المفاتيح الأساسية للـ collection مرتبةً.

### _entityDispatcherOptions_ {#entitydispatcheroptions}

تحدد هذه الخيارات السلوك الافتراضي لـ _dispatcher_ الـ collection الذي ينقل الـ actions إلى الـ reducers والـ effects.

يضيف أمر الحفظ في الـ dispatcher إلى الـ collection أو يحذف منه أو يحدّثه
قبل إرسال طلب (request) HTTP المقابل، وهذا هو التحديث المتفائل (optimistic)، أو بعده، وهذا هو التحديث المتحفظ (pessimistic).
ويمكن للمستدعي أن يحدد ذلك في المعامل (parameter) الاختياري `isOptimistic`.
وإذا لم يحدد المستدعي، يختار الـ dispatcher بناءً على الخيارات الافتراضية.

القيم الافتراضية هي الآمنة: متفائل للحذف، ومتحفظ للإضافة والتحديث.
ويمكنك تجاوز هذه الخيارات هنا.

### _additionalCollectionState_ {#additionalcollectionstate}

لكل entity collection في NgRx Data داخل الـ store
[خصائص (properties) محددة مسبقًا](guide/data/entity-collection).

يمكنك إضافة خصائص خاصة بك إلى الـ collection بتعيين الخاصية `additionalCollectionState` إلى كائن (object) يحتوي هذه الخصائص المخصصة للـ collection.

تُوضّح [اختبارات](https://github.com/ngrx/platform/blob/main/modules/data/spec/selectors/entity-selectors.spec.ts) الـ _EntitySelectors_
ذلك بإضافة الخاصيتين `foo` و`bar` إلى الـ collection ضمن metadata الاختبار الخاص بالـ hero.

```typescript
  additionalCollectionState: {
    foo: 'Foo',
    bar: 3.14
  }
```

تصبح قيم هذه الخصائص هي القيم الابتدائية لها في الـ collection عندما ينشئ NgRx Data الـ collection في الـ store لأول مرة.

تولّد مكتبة NgRx Data selectors لهذه الخصائص، لكن لا توجد لديها طريقة لتحديثها. وعليك أن تنشئ reducers أو توسّع الموجودة منها لتفعل ذلك بنفسك.

وإذا كانت الخاصية التي تريد إضافتها قادمة من الـ `backend`، فستحتاج إلى عمل إضافي لتضمن أنه يمكن حفظ الخاصية في الـ store من الـ `Effects` بالشكل الصحيح.

#### الخطوة 1: نفّذ `PersistenceResultHandler` لحفظ البيانات القادمة من الـ backend في action.payload {#step-1-implement-persistenceresulthandler-to-save-data-from-backend-to-action.payload}

أنشئ صنفًا (class) جديدًا اسمه `AdditionalPersistenceResultHandler` `extends DefaultPersistenceResultHandler`، وأعد كتابة الدالة (function) [handleSuccess](https://github.com/ngrx/platform/blob/main/modules/data/src/dataservices/persistence-result-handler.service.ts)؛ والغرض من ذلك تحليل البيانات المستلمة من `DataService`، واستخراج الخاصية (property) الإضافية، ثم حفظها في `action.payload`. لاحظ أن الـ reducer الافتراضي لـ actions النجاح يشترط أن تكون `action.payload.data` مصفوفة (array) من الـ entities أو entity واحدًا. وهذا يجب ضبطه بعد استخراج الخاصية الإضافية، ولم يظهر في المثال أدناه.

```typescript
export class AdditionalPersistenceResultHandler extends DefaultPersistenceResultHandler {
  handleSuccess(originalAction: EntityAction): (data: any) => Action {
    const actionHandler = super.handleSuccess(originalAction);
    // return a factory to get a data handler to
    // parse data from DataService and save to action.payload
    return function (data: any) {
      const action = actionHandler.call(this, data);
      if (action && data && data.foo) {
        // save the data.foo to action.payload.foo
        (action as any).payload.foo = data.foo;
      }
      return action;
    };
  }
}
```

#### الخطوة 2: أعد كتابة `EntityCollectionReducerMethods` لحفظ الخاصية الإضافية من action.payload في نسخة EntityCollection {#step-2-overwrite-entitycollectionreducermethods-to-save-the-additional-property-from-action.payload-to-the-entitycollection-instance}

بعد الخطوة السابقة، أضفنا الخاصية (property) الإضافية إلى `action.payload`. والآن نحتاج إلى تعيينها في نسخة `EntityCollection` داخل الـ reducer. ولتحقيق ذلك، علينا إنشاء صنف (class) اسمه `AdditionalEntityCollectionReducerMethods` يرث `EntityCollectionReducerMethods`. وبالإضافة إلى ذلك، سنحتاج إلى إعادة كتابة الدالة (function) التي تطابق الـ `action` الخاص بك. فمثلًا، إذا كانت الخاصية الإضافية `foo` متاحة فقط في الـ `queryMany action(triggered by EntityCollectionService.getWithQuery)`، فيمكننا اتباع هذا النهج.

```typescript
export class AdditionalEntityCollectionReducerMethods<
  T,
> extends EntityCollectionReducerMethods<T> {
  constructor(
    public entityName: string,
    public definition: EntityDefinition<T>
  ) {
    super(entityName, definition);
  }
  protected queryManySuccess(
    collection: EntityCollection<T>,
    action: EntityAction<T[]>
  ): EntityCollection<T> {
    const ec = super.queryManySuccess(collection, action);
    if ((action.payload as any).foo) {
      // save the foo property from action.payload to entityCollection instance
      (ec as any).foo = (action.payload as any).foo;
    }
    return ec;
  }
}
```

#### الخطوة 3: سجّل `EntityCollectionReducerMethods` المخصص و`AdditionalPersistenceResultHandler`. {#step-3-register-customized-entitycollectionreducermethods-and-additionalpersistenceresulthandler.}

أخيرًا علينا تسجيل `AdditionalPersistenceResultHandler` و`AdditionalEntityCollectionReducerMethods` ليحلّا محل التنفيذ الافتراضي.

سجّل `AdditionalPersistenceResultHandler` في `NgModule`،

```typescript
@NgModule({
  { provide: PersistenceResultHandler, useClass: AdditionalPersistenceResultHandler },
})
```

سجّل `AdditionalEntityCollectionReducerMethods`؛ ولفعل ذلك علينا إنشاء `AdditionalEntityCollectionReducerMethodFactory`، وللتفاصيل انظر [الـ Entity Reducer](guide/data/entity-reducer)

```typescript
@Injectable()
export class AdditionalEntityCollectionReducerMethodsFactory {
  constructor(
    private entityDefinitionService: EntityDefinitionService
  ) {}
  /** Create the  {EntityCollectionReducerMethods} for the named entity type */
  create<T>(entityName: string): EntityCollectionReducerMethodMap<T> {
    const definition =
      this.entityDefinitionService.getDefinition<T>(entityName);
    const methodsClass = new AdditionalEntityCollectionReducerMethods(
      entityName,
      definition
    );
    return methodsClass.methods;
  }
}
```

سجّل `AdditionalEntityCollectionReducerMethodsFactory` في `NgModule`،

```typescript
@NgModule({
  {
    provide: EntityCollectionReducerMethodsFactory,
    useClass: AdditionalEntityCollectionReducerMethodsFactory
  },
})
```

يمكنك الآن الحصول على `foo` من الـ `backend` تمامًا مثل أي خاصية (property) أخرى على مستوى `EntityCollection`.

<a id="plurals"></a>

## صياغة جمع اسم الـ entity {#pluralizing-the-entity-name}

يعتمد [`DefaultDataService`](guide/data/entity-dataservice) في NgRx Data على `HttpUrlGenerator` لإنشاء أسماء موارد HTTP المتعارف عليها (URLs) لكل نوع (type) entity.

بحسب الاصطلاح، يحتوي طلب (request) HTTP الذي يستهدف عنصر entity واحدًا على صيغة المفرد بأحرف صغيرة من اسم نوع الـ entity. فمثلًا، إذا كان `entityName` لنوع الـ entity هو "Hero"، فإن الـ data service الافتراضي سيرسل طلب POST إلى URL مثل `'api/hero'`.

وبحسب الاصطلاح أيضًا، يحتوي طلب HTTP الذي يستهدف عدة entities على صيغة _الجمع_ بأحرف صغيرة من اسم نوع الـ entity. فيجب أن يكون URL طلب GET الذي يجلب كل الـ heroes شيئًا مثل `'api/heroes'`.

لا يستطيع `HttpUrlGenerator` صياغة جمع اسم نوع الـ entity بنفسه. بل يفوّض ذلك إلى صنف (class) محقون لصياغة الجمع، المسمّى `Pluralizer`.

للصنف `Pluralizer` الدالة (function) _pluralize()_ التي تأخذ سلسلة نصية (string) بصيغة المفرد وتُرجع سلسلة نصية بصيغة الجمع.

يعالج الـ `Pluralizer` الافتراضي كثيرًا من قواعد الجمع الإنجليزية الشائعة مثل إلحاق `'s'`.
وهذا مناسب للنوع `Villain` (الذي يصبح "Villains") وحتى للنوع `Company` (الذي يصبح "Companies").

لكنه بعيد عن الكمال. فمثلًا، يحوّل `Hero` خطأً إلى "Heros" بدلًا من "Heroes".

لحسن الحظ، يحقن الـ `Pluralizer` الافتراضي أيضًا map من صيغ المفرد إلى صيغ الجمع (عبر `PLURAL_NAMES_TOKEN`).

تبحث الدالة `pluralize()` عن اسم الـ entity المفرد في ذلك الـ map، وتستخدم قيمة الجمع المقابلة إن وجدتها.
وإلا فإنها تُرجع صيغة الجمع الافتراضية لاسم الـ entity.

إذا كان هذا الأسلوب مناسبًا لك، فأنشئ map من أسماء الـ entities من المفرد إلى الجمع للاستثناءات:

```typescript
export const pluralNames = {
  // Case matters. Match the case of the entity name.
  Hero: 'Heroes',
};
```

ثم حدّد هذا الـ map أثناء ضبط مكتبة NgRx Data.

```typescript
    EntityDataModule.forRoot({
      ...
      pluralNames: pluralNames
    })
```

وإذا عرّفت _نموذج الـ entity_ في modules منفصلة من Angular، فيمكنك إضافة map لأسماء الجمع تدريجيًا باستخدام الـ multi-provider.

```typescript
{ provide: PLURAL_NAMES_TOKEN, multi: true, useValue: morePluralNames }
```

وإذا لم يناسبك هذا الأسلوب، فاستبدل الصنف `Pluralizer` بما تبتكره بنفسك.

```typescript
{ provide: Pluralizer, useClass: MyPluralizer }
```
