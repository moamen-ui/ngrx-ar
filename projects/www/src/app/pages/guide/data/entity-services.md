<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ EntityServices {#entityservices}

`EntityServices` هي facade فوق خدمات NgRx Data والـ `EntityCache` الخاص بـ NgRx Data.

## سجل الـ _EntityCollectionServices_ {#registry-of-entitycollectionservices}

هي في الأساس سجل لـ [EntityCollectionServices](guide/data/entity-collection-service).

استدعِ `EntityServices.getEntityCollectionService(entityName)` للحصول على الـ singleton من `EntityCollectionService` لنوع (type) الـ entity ذاك.

هذا component يفعل ذلك.

<ngrx-code-example header="heroes-component.ts">

```ts
import { EntityCollectionService, EntityServices } from '@ngrx/data';
import { Hero } from '../../model';

@Component({...})
export class HeroesComponent implements OnInit {
  heroesService: EntityCollectionService<Hero>;

  constructor(entityServices: EntityServices) {
    this.heroesService = entityServices.getEntityCollectionService('Hero');
  }
}
```

</ngrx-code-example>

إذا لم يكن الـ `EntityCollectionService` موجودًا بعد، ينشئ `EntityServices` نسخة افتراضية من ذلك الـ service
ويسجّل تلك النسخة للرجوع إليها لاحقًا.

## إنشاء _EntityCollectionService_ مخصص {#create-a-custom-entitycollectionservice}

ستنشئ في كثير من الأحيان أصنافًا (classes) مخصصة من `EntityCollectionService` بقدرات إضافية وأعضاء مساعدة،
كما هو موضّح في دليل [EntityCollectionService](guide/data/entity-collection-service).

إليك مثالًا.

<ngrx-code-example header="heroes.service.ts">

```ts
import { Injectable } from '@angular/core';
import {
  EntityCollectionServiceBase,
  EntityCollectionServiceElementsFactory,
} from '@ngrx/data';

import { Hero } from '../model';

@Injectable()
export class HeroesService extends EntityCollectionServiceBase<Hero> {
  constructor(
    elementsFactory: EntityCollectionServiceElementsFactory
  ) {
    super('Hero', elementsFactory);
  }

  // ... your special sauce here
}
```

</ngrx-code-example>

بالطبع عليك توفير الـ service المخصص قبل استخدامه، وعادةً يكون ذلك في `NgModule` الخاص بـ Angular.

<ngrx-code-example header="heroes.module.ts">

```ts
...
import { HeroesService } from './heroes.service';

@NgModule({
  imports: [...],
  declarations: [...],
  providers: [HeroesService]
})
export class HeroesModule {}
```

</ngrx-code-example>

يستخدم المثال البديل التالي **الأسلوب المفضّل `Injectable()` القابل للـ tree-shaking**
لتوفير الـ service في الـ root module.

```javascript
@Injectable({ providedIn: 'root' })
export class HeroesService extends EntityCollectionServiceBase<Hero> {
  ...
}
```

يمكنك حقن ذلك الـ service المخصص مباشرةً في الـ component.

<ngrx-code-example header="heroes.component.ts (v2)">

```ts
@Component({...})
export class HeroesComponent {
  heroes$: Observable<Hero[]>;
  loading$: Observable<boolean>;

  constructor(public heroesService: HeroesService) {
    this.heroes$ = this.heroesService.entities$;
    this.loading$ = this.heroesService.loading$;
  }
  ...
}
```

</ngrx-code-example>

لا جديد حتى الآن.
لكننا نريد أن نتمكن من الحصول على `HeroesService` من `EntityServices.getEntityCollectionService()`
تمامًا كما نحصل على الـ collection services الافتراضية.

وسيؤتي هذا الاتساق ثماره عندما يحتوي التطبيق على الكثير من الـ collection services.

## تسجيل _EntityCollectionService_ المخصص {#register-the-custom-entitycollectionservice}

عندما تسجّل نسخة من `EntityCollectionService` مخصص لدى `EntityServices`، فإن أي جهة أخرى
تستدعي `EntityServices.getEntityCollectionService()` تحصل على نسخة الـ service المخصص تلك.

ستحتاج إلى فعل ذلك قبل أن يحاول أي شيء الحصول عليه عبر `EntityServices`.

أحد الحلول أن تحقن الـ collection services المخصصة في الـ constructor الخاص بالـ module الذي يوفّرها،
وتسجّلها هناك.

يوضّح المثال التالي ذلك.

<ngrx-code-example header="app.module.ts">

```ts
@NgModule({ ... })
export class AppModule {
  // Inject the service to ensure it registers with EntityServices
  constructor(
    entityServices: EntityServices,
    // custom collection services
    hs: HeroesService,
    vs: VillainsService
    ){
    entityServices.registerEntityCollectionServices([hs, vs]);
  }
}
```

</ngrx-code-example>

## إنشاء صنف فرعي من _EntityServices_ لتسهيل العمل في التطبيق {#sub-class-entityservices-for-application-class-convenience}

حل آخر مفيد هو إنشاء صنف (class) فرعي من `EntityServices`
يحقن الـ collection services المخصصة
ويضيف أعضاء مساعدة خاصة بتطبيقك.

يوضّح `AppEntityServices` التالي ذلك.

<ngrx-code-example header="app-entity-services.ts">

```ts
import { Injectable } from '@angular/core';
import {
  EntityServicesBase,
  EntityServicesElements,
} from '@ngrx/data';

import { SideKick } from '../../model';
import { HeroService, VillainService } from '../../services';

@Injectable()
export class AppEntityServices extends EntityServicesBase {
  constructor(
    elements: EntityServicesElements,

    // Inject custom services, register them with the EntityServices, and expose in API.
    readonly heroesService: HeroesService,
    readonly villainsService: VillainsService
  ) {
    super(elements);
    this.registerEntityCollectionServices([
      heroesService,
      villainsService,
    ]);
  }

  /** get the (default) SideKicks service */
  get sideKicksService() {
    return this.getEntityCollectionService<SideKick>('SideKick');
  }
}
```

</ngrx-code-example>

يحقن `AppEntityService` أولًا الـ helper المسمّى `EntityServicesElements` ويمرّره مباشرةً إلى الـ constructor الخاص بالصنف الأساسي.
تضم هذه "العناصر" كل ما يحتاجه الصنف الأساسي لإنشاء وإدارة الـ entities التي وصفتها في الـ metadata.

ثم يحقن الـ collection services المخصصة لديك، وهما `HeroesService` و`VillainsService`،
ويعرضهما مباشرةً للمستهلكين كخصائص (properties) مساعدة للوصول إلى تلك الـ services.

في هذا المثال لا نحتاج إلى collection service مخصص للـ entity `SideKick`.
فالـ service الافتراضي يكفي.

ومع ذلك نضيف خاصية `sideKicksService` تحصل على service افتراضي لـ `SideKick` أو تنشئه.
سيجد المستهلكون هذا أسهل اكتشافًا وأيسر استدعاءً من `getEntityCollectionService()`.

وبالطبع تظل أعضاء الصنف الأساسي `EntityServices`، مثل `getEntityCollectionService()` و`entityCache$`
و`registerEntityCollectionService()`، متاحة جميعها.

بعد ذلك وفّر `AppEntityServices` في `NgModule` الخاص بـ Angular بوصفه نفسه (`AppEntityServices`)
وبوصفه alias لـ `EntityServices`.

بهذه الطريقة يشير أي صنف في التطبيق إلى نسخة الـ service `AppEntityServices` نفسها،
سواء حقن `AppEntityServices` أو `EntityServices`.

شاهد ذلك هنا في التطبيق التجريبي.

<ngrx-code-example header="store/entity/entity-module">

```ts
@NgModule({
  imports: [ ... ],
  providers: [
    AppEntityServices,
    { provide: EntityServices, useExisting: AppEntityServices },
    ...
  ]
})
export class EntityStoreModule { ... }
```

</ngrx-code-example>

## الوصول إلى عدة _EntityCollectionServices_ {#access-multiple-entitycollectionservices}

قد يحتاج الـ component المعقد إلى الوصول إلى عدة entity collections.
يجعل سجل `EntityServices` ذلك سهلًا،
حتى عندما تكون الـ `EntityCollectionServices` مخصصة لكل نوع (type) من الـ entity.

ستحتاج فقط إلى **معامل (parameter) واحد محقون في الـ constructor**، وهو `EntityServices`.

<ngrx-code-example header="character-container.component.ts">

```ts
import { EntityCollectionService, EntityServices } from '@ngrx/data';
import { SideKick } from '../../model';
import { HeroService, VillainService } from '../../services';

@Component({...})
export class CharacterContainerComponent implements OnInit {
  heroesService: HeroService;
  sideKicksService: EntityCollectionService<SideKick>;
  villainService: VillainService;

  heroes$: Observable<Hero>;
  ...
  constructor(entityServices: EntityServices) {
    this.heroesService = entityServices.getEntityCollectionService('Hero');
    this.sidekicksService = entityServices.getEntityCollectionService('SideKick');
    this.villainService = entityServices.getEntityCollectionService('Villain');

    this.heroes$ = this.heroesService.entities$;
    ...
  }
  ...
}
```

</ngrx-code-example>

صنف (class) فرعي من `EntityServices` خاص بالتطبيق، مثل `AppEntityServices` أعلاه،
يجعل هذا أجمل قليلًا.

<ngrx-code-example header="character-container.component.ts (with AppEntityServices)">

```ts
import { AppEntityServices } from '../../services';

@Component({...})
export class CharacterContainerComponent implements OnInit {

  heroes$: Observable<Hero>;
  ...
  constructor(private appEntityServices: AppEntityServices) {
    this.heroes$ = appEntityServices.heroesService.entities$;
    ...
  }
  ...
}
```

</ngrx-code-example>
