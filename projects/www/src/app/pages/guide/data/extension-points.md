<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# نقاط الامتداد {#extension-points}

**قيد الإنجاز**

تسعى مكتبة `NgRx Data` إلى تجربة «_تعمل ببساطة_».
لكن التخصيص ضرورة لا مفرّ منها.

وتدعوك المكتبة إلى تخصيص سلوكها في مواضع كثيرة،
نذكر معظمها هنا.

## التحكم في نوع entity {#take-control-of-an-entity-type}

قد تقرر يومًا أن نوع entity معيّنًا يحتاج إلى معاملة خاصة.
وتريد أن تتولى إدارة هذا النوع كلها أو بعضها بنفسك.

يمكنك ذلك بسهولة دون التخلي عن NgRx Data في بقية نموذج الـ entities.

يمكنك تولّي النوع بالكامل بمجرد حذفه من الـ entity metadata.
أنشئ collection خاصًّا بك وأضفه إلى شجرة الحالة (state-tree) في الـ store كما تفعل في NgRx العادي. وأنشئ الـ actions والـ reducers والـ selectors والـ effects الخاصة بك.
وما دامت الـ actions لديك لا تحمل الخاصية `entityName` ولا الخاصية `entityOp`،
فإن NgRx Data سيتجاهلها.

أو يمكنك إبقاء نوع الـ entity داخل نظام NgRx Data وتولّي السلوكيات التي تهمك.

- أنشئ actions إضافية لهذا النوع. وامنحها أسماء `entityOp` مخصصة تناسب غرضك.

- سجّل `EntityCollectionReducer` بديلًا لهذا النوع عبر `EntityCollectionReducerFactory`. يستطيع الـ reducer المخصص أن يستجيب لـ actions المخصصة، وأن ينفّذ العمليات القياسية بطريقته.

- أنشئ service facade خاصًا بك بديلًا عن `EntityCollectionService`، يعمل dispatch للـ actions التي تهمك
  وتكشف الـ selectors التي يحتاجها نوعك.

- أضف خصائص (properties) إضافية إلى حالة الـ collection عبر الخاصية `EntityMetadata.additionalCollectionState`. وأدر هذه الخصائص بـ reducer actions وselectors مخصصة.

- تجاوز `EntityEffects` تمامًا بألا تعمل dispatch أبدًا لـ action يحمل `entityOp` يعترضه هذا الـ effect.
  وأنشئ _NgRx/effect_ مخصصًا يعالج الـ actions الخاصة بالحفظ (persistence) لديك.

## توفير تنفيذات بديلة للـ services {#provide-alternative-service-implementations}

تتكون مكتبة `NgRx Data` من services كثيرة تؤدي مهام صغيرة.

اطّلع على الـ providers العديدة في `NgRx Data.module.ts`.
وفّر نسختك الخاصة من أي service في `NgRx Data` ما دامت تلتزم بالـ API الخاص بالـ service وتنفّذ السلوك المتوقع.

احرص على اختبار بدائلك.

## الـ _EntityCollectionService_ المخصص {#custom-entitycollectionservice}

## توسيع الـ _EntityCollection_ {#extend-the-entitycollection}

## الـ _EntityActions_ المخصصة {#custom-entityactions}

### إعادة تسمية _type_ الـ entity action المُنشأ {#rename-the-generated-entity-action-type}

تعتمد الدالة `EntityActionFactory.create()` على الدالة `formatActionType()` في
إنتاج السلسلة النصية (string) `Action.type`.

يربط التنفيذ الافتراضي اسم نوع الـ entity بـ `EntityOp`.
فمثلًا ينتج عن الاستعلام عن كل الأبطال (heroes) نوع الـ entity هذا: `[Hero] NgRx Data/query-all`.

وإن لم يعجبك هذا الأسلوب فيمكنك استبدال الدالة `formatActionType()` بمولّد ينتج أسماء أنواع actions أقرب إلى ذوقك.
ولا تتخذ مكتبة NgRx Data أي قرار بناءً على `Action.type`.

## الـ _EntityDispatcher_ المخصص {#custom-entitydispatcher}

### تغيير استراتيجية الحفظ الافتراضية {#change-the-default-save-strategy}

تعمل الدوال `add()` و`update()` و`delete()` في الـ dispatcher
على dispatch لـ actions حفظ _متفائلة (optimistic)_ أو _متحفظة (pessimistic)_ بحسب الإعدادات في `EntityDispatcherOptions`.

تأتي هذه الخيارات من `EntityDispatcherFactory` الذي ينشئ الـ dispatcher.
ويأخذ هذا الـ factory الخيارات من الـ metadata الخاصة بالـ entity.
لكن إذا خلت الـ metadata من الخيارات، فإن الـ factory يعتمد على `defaultDispatcherOptions`.

يمكنك ضبط هذه الخيارات الافتراضية مباشرةً بحقن `EntityDispatcherFactory`
وإعادة تعيين `defaultDispatcherOptions` _قبل_ إنشاء الـ dispatchers
(أو إنشاء `EntityCollectionService` الذي ينشئ dispatcher).

## الـ _effects_ المخصصة {#custom-effects}

تحتوي مكتبة `NgRx Data` على `Effect` واحد من NgRx هو الصنف (class) `EntityEffects`.

يرصد هذا الصنف الـ actions الخاصة بحفظ الـ entities، وينفّذ عملية الحفظ باستدعاء
`EntityDataService`، ثم يمرّر استجابة (response) HTTP عبر
`PersistenceResultHandler` الذي ينتج observable لنتائج الحفظ
يعود إلى الـ store في NgRx.

يعترض الصنف `EntityEffects` الـ actions التي لها خاصية `entityOp` تكون
قيمتها إحدى قيم `persistOps`. أما بقية الـ actions فيتجاهلها هذا الـ effect.

وهو يحاول معالجة أي action له خاصية `entityOp` كهذه بالبحث عن

### اختيار الـ data service للنوع {#choose-data-service-for-the-type}

يصف [_الـ Entity DataService_](guide/data/entity-dataservice)
الـ service الافتراضي، وكيفية توفير data service لنوع entity محدد
أو استبدال الـ service الافتراضي بالكامل.

### استبدال الـ effects العامة (generic) {#replace-the-generic-type-effects}

### معالجة الـ effect لنوع محدد {#handle-effect-for-a-specific-type}

### استبدال معالجة نتائج استدعاء الـ data service {#replace-handling-of-the-results-of-a-data-service-call}

### استبدال EntityEffects بالكامل {#replace-the-entityeffects-entirely}

## الـ _Reducers_ المخصصة {#custom-reducers}

يشرح [دليل _الـ Entity Reducer_](guide/data/entity-reducer#customizing) كيفية
تخصيص الـ reducers الخاصة بالـ entities.

## الـ _Selectors_ المخصصة {#custom-selectors}

### مقدمة {#introduction}

يحتوي `@ngrx/data` على عدة selectors مضمّنة معرّفة في الواجهة (interface) [EntitySelectors](api/data/EntitySelectors). ويمكن استخدامها خارج الـ component.

تستخدم تطبيقات كثيرة `@ngrx/data` مع @ngrx/store، بما في ذلك reducers وactions مكتوبة يدويًا وغيرها. ويمكن استخدام selectors الخاصة بـ `@ngrx/data` لدمج حالة (state) `@ngrx/data` مع حالة التطبيق كله.

### استخدام EntitySelectorsFactory {#using-entityselectorsfactory}

يوفّر [EntitySelectorsFactory](api/data/EntitySelectorsFactory) الدالة `create` التي يمكن استخدامها لإنشاء selectors خارج سياق الـ component، كما في ملف `reducers/index.ts`.

#### مثال {#example}

<ngrx-code-example>

```ts
/* src/app/reducers/index.ts */
import * as fromCat from './cat.reducer';
import { Owner } from '~/app/models';

export const ownerSelectors =
  new EntitySelectorsFactory().create<Owner>('Owner');

export interface State {
  cat: fromCat.State;
}

export const reducers: ActionReducerMap<State> = {
  cat: fromCat.reducer,
};

export const selectCatState = (state: State) => state.cat;

export const { selectAll: selectAllCats } =
  fromCat.adapter.getSelectors(selectCatState);

export const selectedCatsWithOwners = createSelector(
  selectAllCats,
  ownerSelectors.selectEntityMap,
  (cats, ownerEntityMap) =>
    cats.map((c) => ({
      ...c,
      owner: ownerEntityMap[c.owner],
    }))
);
```

</ngrx-code-example>

## الـ data service المخصص {#custom-data-service}

### استبدال الـ data service العام (generic) {#replace-the-generic-type-data-service}

### استبدال الـ data service لنوع محدد {#replace-the-data-service-for-a-specific-type}

## عناوين URL المخصصة لموارد HTTP {#custom-http-resource-urls}

### إضافة صيغ الجمع {#add-plurals}

### استبدال الـ Pluralizer {#replace-the-pluralizer}

### استبدال HttpUrlGenerator {#replace-the-httpurlgenerator}

يستبدل هذا المثال الصنف `DefaultHttpUrlGenerator` بـ `HttpUrlGenerator` مخصص يضع عناوين URL في صيغة الجمع لكل من مورد الـ collection ومورد الـ entity.

والتنفيذ ببساطة يعيد تعريف `DefaultHttpUrlGenerator.getResourceUrls(string, string)`:

```ts
import { Injectable } from '@angular/core';
import {
  DefaultHttpUrlGenerator,
  HttpResourceUrls,
  normalizeRoot,
  Pluralizer,
} from '@ngrx/data';

@Injectable()
export class PluralHttpUrlGenerator extends DefaultHttpUrlGenerator {
  constructor(private myPluralizer: Pluralizer) {
    super(myPluralizer);
  }

  protected getResourceUrls(
    entityName: string,
    root: string
  ): HttpResourceUrls {
    let resourceUrls = this.knownHttpResourceUrls[entityName];
    if (!resourceUrls) {
      const nRoot = normalizeRoot(root);
      const url = `${nRoot}/${this.myPluralizer.pluralize(
        entityName
      )}/`.toLowerCase();
      resourceUrls = {
        entityResourceUrl: url,
        collectionResourceUrl: url,
      };
      this.registerHttpResourceUrls({ [entityName]: resourceUrls });
    }
    return resourceUrls;
  }
}
```

أعد تعريف الـ provider الخاص بـ `HttpUrlGenerator` في `AppModule` الـ root الذي تستورد فيه `EntityDataModule.forRoot()`:

```ts
@NgModule({
  // ...
  imports: [
    // ...
    EntityDataModule.forRoot({}),
  ],
  providers: [
    // ...
    { provide: HttpUrlGenerator, useClass: PluralHttpUrlGenerator },
  ],
})
export class AppModule {}
```

ولاختبار وحدة (unit test) الـ HTTP URL generator المخصص:

<ngrx-code-example>

```ts
import { PluralHttpUrlGenerator } from './plural-http-url-generator';
import { DefaultPluralizer } from '@ngrx/data';

describe('PluralHttpUrlGenerator', () => {
  let generator: PluralHttpUrlGenerator;

  beforeEach(() => {
    generator = new PluralHttpUrlGenerator(new DefaultPluralizer([]));
  });

  it('should be created', () => {
    expect(generator).toBeTruthy();
  });

  it('should pluralize entity resource URLs', () => {
    let url = generator.entityResource('bar', 'https://foo.com/api');
    expect(url).toBe('https://foo.com/api/bars/');
  });

  it('should pluralize collection resource URLs', () => {
    const url = generator.collectionResource(
      'bar',
      'https://foo.com/api'
    );
    expect(url).toBe('https://foo.com/api/bars/');
  });

  it('should cache results (needed for 100% branch coverage)', () => {
    const url = generator.entityResource(
      'bar',
      'https://foo.com/api'
    );
    const cachedUrl = generator.entityResource(
      'bar',
      'https://foo.com/api'
    );
    expect(cachedUrl).toBe(url);
  });
});
```

</ngrx-code-example>

## الـ serialization مع الـ backend {#serialization-with-back-end}

كثيرًا ما لا يطابق شكل بيانات JSON المنتقلة عبر الشبكة من الخادم وإليه
شكل نموذج (أو نماذج) الـ entities في تطبيق العميل.
وقد تحتاج إلى دوال (functions) تحويل _serialization/deserialization_
لمطابقة بيانات الـ entities في العميل مع الصيغ التي تتوقعها الـ web APIs.

لا توجد أي إمكانات لذلك داخل `NgRx Data` نفسه، مع أن
هذا [قيد](guide/data/limitations#serialization) قد نعالجه في إصدار مستقبلي.

أحد الخيارات في الوقت الحالي أن تكتب دوال serialization كهذه
وتحقنها في سلسلة معالجة `HttpClient` عبر [`HttpClient` interceptors](https://angular.dev/guide/http/interceptors).
