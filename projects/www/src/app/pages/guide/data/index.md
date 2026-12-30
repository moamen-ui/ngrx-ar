<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# @ngrx/data {#ngrx-data}

NgRx Data امتداد يقدّم مدخلًا سلسًا إلى NgRx، إذ يبسّط إدارة **بيانات الـ entities (entity data)** ويقلّل من الحاجة إلى كتابة كل شيء بصورة صريحة.

## مقدمة {#introduction}

لدى كثير من التطبيقات _domain models_ ضخمة تضم عشرات أو مئات من أنواع الـ entities.

تقوم هذه التطبيقات عادةً بإنشاء بيانات الـ entities وقراءتها وتعديلها وحذفها، وهذه البيانات «محفوظة» (persisted) في قاعدة بيانات من نوع ما، مستضافة على خادم (server) بعيد.

أما المطورون الذين يبنون هذه التطبيقات باستخدام مكتبات [Store](guide/store) و[Effects](guide/effects) و[Entity](guide/entity) في NgRx وحدها، فيميلون إلى كتابة عدد كبير من الـ _actions_ والـ _action creators_ والـ _reducers_ والـ _effects_ والـ _dispatchers_ والـ _selectors_، إضافةً إلى دوال (functions) HTTP GET وPUT وPOST وDELETE، _لكل نوع entity_.
وهذا يعني شيفرة كثيرة مكررة يجب إنشاؤها وصيانتها واختبارها.
وكلما زاد عدد الـ entities في نموذجك زاد التحدي.

مع NgRx Data يمكنك تطوير نماذج entities كبيرة بسرعة وبشيفرة قليلة جدًا،
ودون أن تعرف الكثير عن NgRx أصلًا.
ومع ذلك يبقى NgRx بكامله متاحًا لك متى أردت وإن أردت.

NgRx Data طبقة تجريد (abstraction) فوق Store وEffects وEntity، وهي تقلّل كثيرًا
من حجم الشيفرة التي ستكتبها.
وكما هو الحال مع أي تجريد، فإنك تكسب البساطة،
لكنك تفقد الوضوح الذي يوفّره التعامل المباشر مع مكتبات NgRx الداعمة.

## المفاهيم الأساسية {#key-concepts}

#### NgRx Data {#ngrx-data}

- يؤتمت إنشاء الـ actions والـ reducers والـ effects والـ dispatchers والـ selectors لكل نوع entity.
- يوفّر دوال (functions) HTTP GET وPUT وPOST وDELETE افتراضية لكل نوع entity.
- يحتفظ ببيانات الـ entities على شكل collections داخل cache هو جزء من حالة (state) الـ store في NgRx.
- يدعم استراتيجيات الحفظ المتفائلة (optimistic) والمتحفظة (pessimistic).
- يتيح حفظ عدة entities من أنواع متعددة حفظًا transactional في الطلب (request) نفسه.
- يتخذ خيارات تنفيذ افتراضية معقولة.
- يقدّم نقاط امتداد (extension points) كثيرة لتغيير هذه السلوكيات الافتراضية أو تعزيزها.

يستهدف NgRx Data إدارة _بيانات الـ entities المحفوظة_، مثل _العملاء (Customers)_ و_الطلبات (Orders)_، التي تستعلم عنها تطبيقات كثيرة وتحفظها في تخزين بعيد. وهذا هو مجاله الأمثل.

وهو غير مناسب لبيانات _غير الـ entities_.
فالأنواع القيمية (value types) والـ enumerations وبيانات الجلسة (session) والبيانات الفريدة جدًا تُدار بصورة أفضل بـ NgRx القياسي.
وستستفيد التطبيقات الواقعية من مزيج من تقنيات NgRx، وتتشارك كلها store واحدًا.

#### الـ entity {#entity}

الـ **entity** كائن (object) تُقرأ قيمه من قاعدة بيانات وتُكتب فيها، وهي قيم طويلة العمر. ويشير الـ entity إلى «شيء» ما في مجال التطبيق. ومن أمثلته _Customer_ و_Order_ و_LineItem_ و_Product_ و_Person_ و_User_.

والـ **entity** نوع محدد من البيانات، وهو كائن تحدّده _سلسلة من الاستمرارية والهوية_.

نلمس هذه «الاستمرارية» حين نخزّن كائنات الـ entities ونسترجعها («نحفظها» persisting) في مخزن دائم على الخادم، مثل قاعدة بيانات. فسواء استرجعنا الـ entity المسمّى «Sally» اليوم أو غدًا أو بعد أسبوع، فإننا «نقصد» أننا نحصل على «Sally» نفسها من الناحية المفاهيمية، مهما تغيّرت سماتها.

وفي NgRx Data نحافظ على هوية كائن الـ entity عبر **المفتاح الأساسي (primary key)**. يجب أن يكون لكل entity في NgRx Data _مفتاح أساسي_. وهو في الغالب سمة واحدة من سمات الكائن. فمثلًا قد تكون الـ entity «Sally» نسخة (instance) من النوع «Customer»، وهي نسخة مفتاحها الأساسي الدائم الثابت هو الخاصية `id` وقيمتها `42`.

ولا يلزم أن يكون المفتاح الأساسي سمة واحدة. فيمكن أن يتكوّن من عدة سمات في الكائن إذا احتجت إلى ذلك. المهم أن يحدّد المفتاح الأساسي هوية الكائن _بصورة فريدة_ داخل مجموعة (collection) دائمة من الـ entities من النوع نفسه. فلا يمكن أن يوجد إلا entity واحد من النوع `Customer` بالقيمة `id: 42`، وهذا الـ entity هو «Sally».

### الـ entity collection {#entity-collection}

مفهوم _الـ entity collection_ أساسي كذلك في NgRx Data. فكل الـ entities تنتمي إلى collection من نوع الـ entity نفسه. فالـ entity من النوع `Customer` ينتمي إلى collection اسمه `Customers`.

وحتى لو لم يكن لديك سوى نسخة واحدة من نوع entity، فيجب حفظها داخل entity collection، ولو كان collection ذا عنصر واحد.

## تعريف الـ entities {#defining-the-entities}

يخبر `EntityMetadataMap` مكتبة NgRx Data بالـ entities الخاصة بك. أضف خاصية (property) إلى المجموعة لكل اسم entity.

<ngrx-code-example header="entity-metadata.ts">

```ts
import { EntityMetadataMap } from '@ngrx/data';

const entityMetadata: EntityMetadataMap = {
  Hero: {},
  Villain: {},
};

// because the plural of "hero" is not "heros"
const pluralNames = { Hero: 'Heroes' };

export const entityConfig = {
  entityMetadata,
  pluralNames,
};
```

</ngrx-code-example>

صدّر إعدادات الـ entities لتُستخدم عند تسجيلها في `AppModule`.

## تسجيل الـ entity store {#registering-the-entity-store}

بعد إنشاء إعدادات الـ entities، عليك وضعها في الـ root store الخاص بـ NgRx. وذلك باستيراد `entityConfig` ثم تمريره إلى الدالة `EntityDataModule.forRoot()`.

<ngrx-code-example header="app.module.ts">

```ts
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import {
  DefaultDataServiceConfig,
  EntityDataModule,
} from '@ngrx/data';
import { entityConfig } from './entity-metadata';

@NgModule({
  imports: [
    HttpClientModule,
    StoreModule.forRoot({}),
    EffectsModule.forRoot([]),
    EntityDataModule.forRoot(entityConfig),
  ],
})
export class AppModule {}
```

</ngrx-code-example>

### استخدام الـ Standalone API {#using-the-standalone-api}

يمكن أيضًا تسجيل بيانات الـ entities في الـ root باستخدام الـ standalone APIs إذا كنت تشغّل تطبيق Angular بميزات standalone.

<ngrx-code-example header="main.ts">

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideEntityData, withEffects } from '@ngrx/data';

import { AppComponent } from './app.component';
import { entityConfig } from './entity-metadata';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideStore(),
    provideEffects(),
    provideEntityData(entityConfig, withEffects()),
  ],
});
```

</ngrx-code-example>

## إنشاء الـ services الخاصة ببيانات الـ entities {#creating-entity-data-services}

يتولى NgRx Data إنشاء البيانات واسترجاعها وتحديثها وحذفها على خادمك عندما يرث صنف (class) الـ service الذي تكتبه من `EntityCollectionServiceBase`.

<ngrx-code-example header="hero.service.ts">

```ts
import { Injectable } from '@angular/core';
import {
  EntityCollectionServiceBase,
  EntityCollectionServiceElementsFactory,
} from '@ngrx/data';
import { Hero } from '../core';

@Injectable({ providedIn: 'root' })
export class HeroService extends EntityCollectionServiceBase<Hero> {
  constructor(
    serviceElementsFactory: EntityCollectionServiceElementsFactory
  ) {
    super('Hero', serviceElementsFactory);
  }
}
```

</ngrx-code-example>

## استخدام NgRx Data في الـ components {#using-ngrx-data-in-components}

للوصول إلى بيانات الـ entities، ينبغي أن تحقن الـ components الـ services الخاصة ببيانات الـ entities.

<ngrx-code-example header="heroes.component.ts">

```ts
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Hero } from '../../core';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-heroes',
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.scss'],
})
export class HeroesComponent implements OnInit {
  loading$: Observable<boolean>;
  heroes$: Observable<Hero[]>;

  constructor(private heroService: HeroService) {
    this.heroes$ = heroService.entities$;
    this.loading$ = heroService.loading$;
  }

  ngOnInit() {
    this.getHeroes();
  }

  add(hero: Hero) {
    this.heroService.add(hero);
  }

  delete(hero: Hero) {
    this.heroService.delete(hero.id);
  }

  getHeroes() {
    this.heroService.getAll();
  }

  update(hero: Hero) {
    this.heroService.update(hero);
  }
}
```

</ngrx-code-example>

في هذا المثال تحتاج إلى الاستماع إلى الـ stream الخاص بالأبطال (heroes). فالخاصية `heroes$` تشير إلى الـ observable المسمّى `heroService.entities$`. وعندما تتغيّر الحالة (state) نتيجة طلب HTTP ناجح (يبدأه `getAll()` مثلًا)، تُصدر الخاصية `heroes$` أحدث مصفوفة (array) من الأبطال (Hero).

وبصورة افتراضية يتضمن الـ service الـ observable المسمّى `loading$` الذي يدل على ما إذا كان طلب HTTP قيد التنفيذ. وهذا يساعد التطبيقات على إدارة حالات التحميل.
