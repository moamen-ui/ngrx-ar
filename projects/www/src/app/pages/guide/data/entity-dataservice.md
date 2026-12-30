<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# Entity DataService {#entity-dataservice}

تتوقع مكتبة NgRx Data أن تحفظ بيانات الـ entity عبر استدعاءات إلى web API على نمط REST تتوفر فيه endpoints لكل نوع (type) من الـ entities.

يحتفظ `EntityDataService` بسجل (registry) لأصناف (classes) الـ service المخصصة لحفظ البيانات لنوع entity محدد.

وحين ترى مكتبة NgRx Data action خاصًا بـ _عملية حفظ_ (persistence operation) لـ entity، تطلب من `EntityDataService` الـ data service المسجّل الذي ينفّذ استدعاءات HTTP لذلك النوع، وتستدعي الدالة (function) المناسبة فيه.

الـ data service نسخة (instance) من صنف ينفّذ `EntityCollectionDataService`.
وتدعم هذه الواجهة (interface) مجموعة أساسية من عمليات CRUD على الـ entity.
وكل دالة منها تُرجع `Observables`:

| الدالة                                                                                               | المعنى                                    | طريقة HTTP مع الـ endpoint       |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------------------- |
| `add(entity: T): Observable<T>, httpOptions?: HttpOptions`                                           | إضافة entity جديد                         | `POST` /api/hero/                |
| `delete(id: number` &#x7c; `string, httpOptions?: HttpOptions): Observable<number` &#x7c; `string>`  | حذف entity بقيمة المفتاح الأساسي          | `DELETE` /api/hero/5             |
| `getAll(httpOptions?: HttpOptions): Observable<T[]>`                                                 | جلب كل نسخ هذا النوع من الـ entity        | `GET` /api/heroes/               |
| `getById(id: number` &#x7c; `string, httpOptions?: HttpOptions): Observable<T>`                      | جلب entity بمفتاحه الأساسي                | `GET` /api/hero/5                |
| `getWithQuery(queryParams: QueryParams` &#x7c; `string, httpOptions?: HttpOptions): Observable<T[]>` | جلب الـ entities التي تستوفي الاستعلام    | `GET` /api/heroes/?name=bombasto |
| `update(update: Update<T>, httpOptions?: HttpOptions): Observable<T>`                                | تحديث entity موجود                        | `PUT` /api/hero/5                |
| `upsert(entity: T, httpOptions?: HttpOptions): Observable<T>`                                        | عمل upsert لـ entity (إذا كان الـ API يدعمه) | `POST` /api/hero/5            |

<ngrx-docs-alert type="help">

الـ `QueryParams` خريطة من _اسم المعامل (parameter) إلى قيمته_.
ويمكنك أيضًا تمرير سلسلة الاستعلام (query string) نفسها.
ويرمّز `HttpClient` كليهما بأمان إلى سلسلة استعلام مرمّزة.

الـ `Update<T>` كائن (object) يضم مجموعة جزئية صارمة من خصائص (properties) الـ entity.
ويجب أن يتضمن الخصائص التي تشارك في المفتاح الأساسي (مثل `id`).
وقيم خصائص التحديث هي _الخصائص المراد تحديثها_؛
أما الخصائص غير المذكورة فتحتفظ بقيمها الحالية.

الـ `HttpOptions` كائن يحتوي على خصائص تُمرَّر إلى
طلبات http الخاصة بالـ data service. يستخدم `DefaultDataService` هذه البيانات لإنشاء `HttpHeaders` و`HttpParams`
ليمرّرهما إلى طلبات `HttpClient`. ويتيح هذا ضبط معاملات استعلام Http و/أو
ترويسات Http من واجهة `EntityCollectionDataService`.

</ngrx-docs-alert>

تُرجع دوال الـ data service الافتراضية الـ `Observables` التي تُرجعها دوال `HttpClient` المقابلة في Angular.

ينبغي أن يُرجع الـ API الخاص بك كائنًا بشكل نوع الإرجاع لكل دالة في الـ data service. فمثلًا: عند استدعاء `.add(entity)` ينبغي أن ينشئ الـ API
الـ entity ثم يُرجع الـ entity كاملًا بما يطابق `T`، لأنه القيمة التي ستُضبط سجلًّا في الـ store للمفتاح الأساسي
لذلك الـ entity. والدالة الوحيدة التي تختلف عن الباقي هي `delete`؛ فهي تتطلب نوع استجابة (response) هو المفتاح الأساسي للـ entity، أي `string | number`، بدلًا من الكائن الكامل `T` الذي حُذف.

<ngrx-docs-alert type="help">

إذا أنشأت بدائل خاصة بك للـ data service، فينبغي أن تُرجع `Observables` مشابهة.

</ngrx-docs-alert>

## تسجيل الـ data services {#register-data-services}

سجل `EntityDataService` فارغ افتراضيًا.

يمكنك إضافة data services مخصصة إليه بإنشاء نسخ (instances) من أصنافها (classes) وتسجيلها في `EntityDataService` بإحدى طريقتين.

1.  تسجيل data service واحد باسم الـ entity بالدالة `registerService()`.

2.  تسجيل عدة data services دفعة واحدة باستدعاء `registerServices` مع خريطة _اسم الـ entity/الـ service_.

<ngrx-docs-alert type="help">

يمكنك إنشاء module واستيراده لتسجيل الـ data services المخصصة لديك، كما هو موضح في [اختبارات](https://github.com/ngrx/platform/blob/main/modules/data/spec/dataservices/entity-data.service.spec.ts) الـ _EntityDataService_

</ngrx-docs-alert>

إذا قررت تسجيل data service لـ entity، فاحرص على فعل ذلك _قبل_ أن تطلب من NgRx Data تنفيذ عملية حفظ لذلك الـ entity.

وإلا فستنشئ مكتبة NgRx Data نسخة من الـ data service الافتراضي `DefaultDataService<T>` لذلك النوع من الـ entity وتسجّلها.

## الـ _DefaultDataService_ {#the-defaultdataservice}

لا يسجّل التطبيق التجريبي أي data services للـ entity.
بل يعتمد كليًا على `DefaultDataService` الذي ينشئه `DefaultDataServiceFactory` المحقون لكل نوع entity.

ينفّذ `DefaultDataService<T>` استدعاءات على نمط REST إلى web API الخاص بالخادم (server) بواسطة `HttpClient` في Angular.

وهو يركّب عناوين HTTP URLs من مسار _root_ (انظر ["الإعدادات"](#configuration) أدناه) واسم الـ entity.

فمثلًا،

- إذا كانت عملية الحفظ هي حذف hero معرّفه id=42 _و_
- كان مسار الـ root هو `'api'` _و_
- كان اسم الـ entity هو `'Hero'`، _فإن_
- عنوان طلب (request) الـ DELETE سيكون `'api/hero/42'`.

وحين تتعلق عملية الحفظ بعدة entities، يستبدل `DefaultDataService` اسم المورد (resource) بصيغة الجمع من اسم نوع الـ entity.

فالـ action `QUERY_ALL` لجلب كل الـ heroes ينتج عنه طلب HTTP GET إلى العنوان `'api/heroes'`.

لا يعرف `DefaultDataService` كيف يحوّل اسم نوع الـ entity إلى صيغة الجمع.
ولا يعرف حتى كيف ينشئ أسماء الموارد الأساسية.

إنه يعتمد على service محقون هو `HttpUrlGenerator` لإنتاج الـ endpoints المناسبة.
والتنفيذ الافتراضي لـ `HttpUrlGenerator` يعتمد بدوره على
service اسمه `Pluralizer` لإنتاج أسماء موارد الـ collection بصيغة الجمع.

يشرح دليل [_Entity Metadata_](guide/data/entity-metadata#plurals)
كيفية ضبط الـ `Pluralizer` الافتراضي.

<a id="configuration"></a>

### ضبط الـ _DefaultDataService_ {#configure-the-defaultdataservice}

تبني الـ data services على مستوى الـ collection عناوين URL الخاصة بها لاستدعاءات HTTP. وهي تعتمد عادةً على معلومات إعدادات مشتركة، مثل جذر (root) عنوان كل مورد.

القيم المشتركة للإعدادات خاصة بالتطبيق في الغالب، وقد تختلف بحسب بيئة وقت التشغيل (runtime).

تعرّف مكتبة NgRx Data الـ `DefaultDataServiceConfig`
لنقل الإعدادات المشتركة إلى data service الخاص بـ entity collection.

أهم خاصية (property) إعداد هي `root`، وهي تُرجع _جذر_ كل عنوان web API، أي الأجزاء التي تسبق اسم مورد الـ entity. وإذا كنت تستخدم API بعيدًا، فيمكن أن تتضمن هذه القيمة البروتوكول والنطاق والمنفذ ومسار الجذر، مثل `https://my-api-domain.com:8000/api/v1`.

القيمة الافتراضية لـ `DefaultDataService<T>` هي `'api'`، فتنتج عناوين مثل `api/heroes`.

تحدد الخاصية `timeout` أقصى مدة (بالميلي ثانية) قبل أن تفقد عملية الحفظ في _ng-lib_ الأمل في وصول رد من الخادم (server) وتلغي العملية. والقيمة الافتراضية هي `0`، أي أن الطلبات (requests) لا تنتهي مهلتها.

يحدد الخيار `delete404OK` ما يفعله الـ data service إذا ردّ الخادم على طلب DELETE بالرمز `404 - Not Found`.

عمومًا، عدم العثور على المورد المراد حذفه غير ضار،
ويمكنك توفير عناء تجاهل خطأ DELETE 404
بضبط هذا الخيار على `true`، وهي القيمة الافتراضية في `DefaultDataService<T>`.

عند تشغيل تطبيق تجريبي محليًا، قد يستجيب الخادم أسرع مما سيفعل في بيئة الإنتاج. ويمكنك محاكاة العالم الحقيقي بضبط الخاصيتين `getDelay` و`saveDelay`.

#### توفير إعدادات مخصصة {#provide-a-custom-configuration}

أنشئ أولًا كائن (object) إعدادات مخصصًا من النوع `DefaultDataServiceConfig`:

```typescript
const defaultDataServiceConfig: DefaultDataServiceConfig = {
  root: 'https://my-api-domain.com:8000/api/v1',
  timeout: 3000, // request timeout
};
```

ثم وفّره في `NgModule` يُحمَّل بنمط eager مثل `EntityStoreModule` في التطبيق النموذجي:

```typescript
@NgModule({
  providers: [{ provide: DefaultDataServiceConfig, useValue: defaultDataServiceConfig }]
})
```

## الـ _EntityDataService_ المخصص {#custom-entitydataservice}

بينما توفّر مكتبة NgRx Data كائنًا (object) للإعدادات لتعديل جوانب معينة من _DefaultDataService_،
قد ترغب في مزيد من التخصيص لما يحدث عند حفظ بيانات collection معينة أو جلبها.

فمثلًا، قد تحتاج إلى تعديل الـ entities المجلوبة لتحويل السلاسل النصية (strings) إلى تواريخ، أو لإضافة خصائص (properties) إضافية إلى entity.

يمكنك فعل ذلك بإنشاء data service مخصص وتسجيله في `EntityDataService`.

ولتوضيح ذلك، يضيف التطبيق النموذجي الخاصية `dateLoaded` إلى الـ entity `Hero` لتسجيل وقت تحميل hero من الخادم (server) إلى الـ cache الخاص بالـ entities في الـ _NgRx store_.

```typescript
export class Hero {
  readonly id: number;
  readonly name: string;
  readonly saying: string;
  readonly dateLoaded: Date;
}
```

ولدعم هذه الميزة، سننشئ صنف (class) `HeroDataService` يطبّق الواجهة (interface) `EntityCollectionDataService<T>`.

في التطبيق النموذجي يشتق `HeroDataService` من `DefaultDataService<T>` في NgRx Data للاستفادة من وظائفه الأساسية.
ولا يتجاوز (override) إلا ما يحتاجه فعلًا.

<ngrx-code-example header="store/entity/hero-data-service.ts">

```ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  EntityCollectionDataService,
  DefaultDataService,
  HttpUrlGenerator,
  Logger,
  QueryParams,
} from '@ngrx/data';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Hero } from '../../core';

@Injectable()
export class HeroDataService extends DefaultDataService<Hero> {
  constructor(
    http: HttpClient,
    httpUrlGenerator: HttpUrlGenerator,
    logger: Logger
  ) {
    super('Hero', http, httpUrlGenerator);
    logger.log('Created custom Hero EntityDataService');
  }

  getAll(): Observable<Hero[]> {
    return super
      .getAll()
      .pipe(
        map((heroes) => heroes.map((hero) => this.mapHero(hero)))
      );
  }

  getById(id: string | number): Observable<Hero> {
    return super.getById(id).pipe(map((hero) => this.mapHero(hero)));
  }

  getWithQuery(params: string | QueryParams): Observable<Hero[]> {
    return super
      .getWithQuery(params)
      .pipe(
        map((heroes) => heroes.map((hero) => this.mapHero(hero)))
      );
  }

  private mapHero(hero: Hero): Hero {
    return { ...hero, dateLoaded: new Date() };
  }
}
```

</ngrx-code-example>

يتدخل `HeroDataService` هذا في عمليات الـ _get_ لضبط `Hero.dateLoaded` على الـ entities من نوع hero المجلوبة.
كما يخبر الـ logger عند إنشائه (انظر مخرجات الـ console في التطبيق النموذجي أثناء تشغيله).

وأخيرًا، يجب أن نخبر NgRx Data بهذا الـ data service الجديد.

يوفّر التطبيق النموذجي `HeroDataService` ويسجّله باستدعاء الدالة `registerService()` على `EntityDataService` في _entity store module_ الخاص بالتطبيق:

<ngrx-code-example header="store/entity-store.module.ts">

```ts
import { EntityDataService } from '@ngrx/data'; // <-- import the NgRx Data data service registry

import { HeroDataService } from './hero-data-service';

@NgModule({
  imports: [ ... ],
  providers: [ HeroDataService ] // <-- provide the data service
})
export class EntityStoreModule {
  constructor(
    entityDataService: EntityDataService,
    heroDataService: HeroDataService,
  ) {
    entityDataService.registerService('Hero', heroDataService); // <-- register it
  }
}
```

</ngrx-code-example>

### الـ _DataService_ المخصص بالكامل {#a-custom-dataservice}

لا يلزمك تجاوز أعضاء (members) `DefaultDataService`.
يمكنك كتابة بديل مخصص بالكامل يستعلم عن
الـ entities ويحفظها بأي آلية تختارها.

ويمكنك تسجيله بالطريقة نفسها ما دام يلتزم بالواجهة (interface).

```typescript
// Register custom data service
entityDataService.registerService('Hero', peculiarHeroDataService);
```
