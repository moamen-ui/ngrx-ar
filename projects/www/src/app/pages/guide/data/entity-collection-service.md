<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# EntityCollectionService {#entitycollectionservice}

الـ **`EntityCollectionService`** هو facade فوق الـ **dispatcher** والـ **selectors$** في NgRx Data، ويدير الـ entity collection الخاص بالنوع `T` والمخزّن في الـ cache داخل الـ _NgRx store_.

يوفّر الـ **_dispatcher_** دوال (functions) **command** تعمل dispatch لـ [_entity actions_](guide/data/entity-actions) إلى الـ _NgRx store_.
تحدّث هذه الـ commands الـ entity collection مباشرة، أو تطلق طلبات (requests) HTTP إلى الخادم (server). وحين يستجيب الخادم، تعمل مكتبة NgRx Data dispatch لـ actions جديدة تحمل بيانات الاستجابة (response)، وتحدّث هذه الـ actions الـ entity collection.

تسرد الواجهة (interface) `EntityCommands` جميع الـ commands وما تفعله.

يستدعي تطبيقك دوال الـ command هذه لتحديث
الـ _cached entity collection_ في الـ _NgRx store_.

أما الـ **_selectors$_** فهي خصائص (properties) تُرجع _selector observables_.
يراقب كل _observable_ تغييرًا محددًا في الـ entity collection المخزّن في الـ cache، ويُصدر القيمة المتغيّرة.

تسرد الواجهة `EntitySelectors$` جميع خصائص الـ _selector observable_ المعرّفة مسبقًا،
وتشرح أي خصائص في الـ entity collection تراقبها.

يعمل تطبيقك subscribe في الـ _selector observables_
لمعالجة الـ entities في الـ entity collection وعرضها.

## أمثلة من التطبيق التجريبي {#examples-from-the-demo-app}

فيما يلي مقتطفات مبسّطة من `HeroesComponent` في التطبيق التجريبي، تُظهر الـ component وهو يستدعي _دوال (functions) الـ command_ ويعمل subscribe في الـ _selector observables_.

```typescript
constructor(EntityCollectionServiceFactory: EntityCollectionServiceFactory) {
  this.heroService = EntityCollectionServiceFactory.create<Hero>('Hero');
  this.filteredHeroes$ = this.heroService.filteredEntities$;
  this.loading$ = this.heroService.loading$;
}

getHeroes() { this.heroService.getAll(); }
add(hero: Hero) { this.heroService.add(hero); }
deleteHero(hero: Hero) { this.heroService.delete(hero.id); }
update(hero: Hero) { this.heroService.update(hero); }
```

### إنشاء الـ _EntityCollectionService_ بواسطة factory {#create-the-entitycollectionservice-with-a-factory}

يحقن الـ component الـ `EntityCollectionServiceFactory` الخاص بـ NgRx Data،
ويُنشئ `EntityCollectionService` لـ entities من النوع `Hero`.

<ngrx-docs-alert type="help">

سنتعمّق في الـ factory [لاحقًا في هذا الدليل](#entitycollectionservicefactory).

</ngrx-docs-alert>

### إنشاء الـ _EntityCollectionService_ كصنف {#create-the-entitycollectionservice-as-a-class}

بدلًا من ذلك، كان بإمكانك إنشاء `HeroEntityService` واحد في مكان آخر، ربما في `AppModule`، وحقنه في الـ constructor الخاص بالـ component.

هناك طريقتان أساسيتان لإنشاء صنف (class) الـ service.

1.  الاشتقاق من `EntityCollectionServiceBase<T>`
1.  كتابة `HeroEntityService` يضم الـ API الذي تحتاجه فقط.

عندما يشتق `HeroEntityService` من `EntityCollectionServiceBase<T>`، يجب أن يحقن `EntityCollectionServiceFactory` في الـ constructor الخاص به.
توجد أمثلة على هذا الأسلوب في التطبيق التجريبي.

وعند تعريف `HeroEntityService` بـ API محدود،
يمكنك أيضًا حقن `EntityCollectionServiceFactory` مصدرًا للوظائف
التي تختار إتاحتها.

دع أسلوبك المفضّل واحتياجات التطبيق يحدّدان أي أسلوب إنشاء تختار.

### ضبط خصائص `selector$` في الـ component {#set-component-selector$-properties}

الخاصية `selector$` هي _observable_ تُصدر قيمة عندما تتغير خاصية (property) _محددة_ من الحالة (state).

<ngrx-docs-alert type="help">

يسمّي بعض المطوّرين هذه الخصائص **state streams**.

</ngrx-docs-alert>

يضم الـ component في المثال خاصيتين كهاتين تكشفان اثنين من الـ _selector observables_ الخاصة بـ `EntityCollectionService`: `filteredEntities$` و`loading$`.

يُنتج الـ _observable_ `filteredEntities$` مصفوفة (array) بالـ entities من النوع `Hero` المخزّنة حاليًا في الـ cache والتي تستوفي معايير التصفية التي يحدّدها المستخدم.
ويُنتج هذا الـ _observable_ مصفوفة جديدة من الـ heroes إذا غيّر المستخدم
معايير التصفية، أو إذا غيّر أي action الـ heroes في الـ collection المخزّن في الـ cache.

يُنتج الـ _observable_ `loading$` القيمة `true` طوال انتظار
[الـ data service](guide/data/entity-dataservice) للـ heroes من الخادم (server)،
ويُنتج `false` عندما يستجيب الخادم.
يعمل التطبيق التجريبي subscribe في `loading$` ليتمكن من تشغيل مؤشر التحميل المرئي وإيقافه.

<ngrx-docs-alert type="help">

تنتهي أسماء خصائص الـ selector هذه في الـ component وفي `EntityCollectionService` بالرمز `'$'`، وهو اصطلاح شائع للخاصية التي تُرجع `Observable`.
وتتبع جميع خصائص الـ _selector observable_ في `EntityCollectionService` هذا الاصطلاح.

</ngrx-docs-alert>

#### الـ _selector observable_ مقابل دالة الـ _selector_ {#the-selector-observable-versus-the-selector-function}

يختلف الـ observable `selector$` (المنتهي بالرمز `'$'`) عن
دالة `selector` المشابهة له في الاسم والوثيقة الصلة به (بلا اللاحقة `'$'`).

الـ `selector` دالة (function) _تختار_ state slice من الـ entity collection.
أما الـ observable `selector$` فيُصدر هذا الـ state slice عندما تتغير الحالة (state).

ينشئ NgRx Data الـ observable `selector$` بتمرير دالة الـ _selector_ إلى الـ operator `select` في NgRx ثم استدعاء pipe على الـ NgRx store، كما في المثال التالي:

```typescript
loading$ = this.store.select(selectLoading);
```

#### استخدام الـ _selectors$_ {#using-selectors$}

لا يعمل صنف (class) الـ component subscribe في خصائص (properties) `selector$` هذه، لكن الـ template الخاص بالـ component يفعل ذلك.

يرتبط الـ template بها ويمرّر الـ _observables_ الخاصة بها إلى `AsyncPipe` في Angular، الذي يعمل subscribe فيها.
فيما يلي مقتطف من الربط (binding) الخاص بـ `filteredHeroes$`.

```html
<div *ngIf="filteredHeroes$ | async as heroes">...</div>
```

### استدعاء دوال الـ _command_ {#call-command-methods}

تفوّض معظم دوال (functions) `HeroesComponent` إلى دوال الـ command في `EntityCollectionService` مثل `getAll()` و`add()`.

هناك نوعان من الـ commands:

1.  commands تطلق طلبات (requests) إلى الخادم (server).
1.  commands تعمل على الـ cache فقط وتحدّث الـ entity collection المخزّن.

الـ commands الخاصة بالخادم أفعال بسيطة مثل "add" و"getAll".
وهي تعمل dispatch لـ actions تطلق طلبات غير متزامنة (asynchronous) إلى خادم بعيد.

أما دوال الـ commands التي تعمل على الـ cache فقط فأفعال أطول مثل "addManyToCache" و"removeOneFromCache"،
وتحتوي أسماؤها جميعًا على كلمة "cache".
وهي تحدّث الـ collection المخزّن فورًا، أي بشكل متزامن (synchronous).

<ngrx-docs-alert type="help">

تستدعي معظم التطبيقات الـ commands الخاصة بالخادم لأنها تريد الاستعلام عن بيانات الـ entity وحفظها.

ونادرًا ما تستدعي التطبيقات الـ commands التي تعمل على الـ cache فقط، لأن التحديثات المباشرة على الـ entity collection
تضيع عند إغلاق التطبيق.

</ngrx-docs-alert>

تأخذ كثير من دوال الـ command في `EntityCollectionService` قيمة (value).
وهذه القيمة لها نوع (type) محدد، وغالبًا `Hero`، فلا تقع في خطأ تمرير قيمة من نوع خاطئ.

داخليًا، تنشئ دالة الـ entity service
[_entity action_](guide/data/entity-actions) تقابل الغرض من الدالة. ويكون الـ _payload_ الخاص بالـ action إما القيمة الممرّرة إلى الدالة وإما مشتقًا مناسبًا منها.

الـ _immutability_ مبدأ أساسي في _نمط redux_.
تأخذ عدة دوال command وسيطًا (argument) من نوع entity مثل `Hero`.
ويجب ألّا يكون وسيط الـ entity **كائنًا (object) من نوع entity مخزّنًا في الـ cache** أبدًا.
يمكن أن يكون _نسخة_ من كائن entity المخزّن في الـ cache، وغالبًا ما يكون كذلك.
ويستدعي التطبيق التجريبي هذه الدوال دائمًا بنسخ من بيانات الـ entity.

تُرجع جميع _دوال الـ command_ القيمة `void` أو `Observable`.
ومن المبادئ الأساسية في _نمط redux_ أن الـ _commands_ لا تُرجع قيمة أبدًا؛ فهي _تفعل أشياء_ لها side effects فحسب.
ولذلك لا يُعمل dispatch للـ action إلا عند استدعاء الـ command،
ولن يؤدي عمل subscribe مرة أخرى في الـ `Observable` الذي تُرجعه الـ command إلى
عمل dispatch لـ action آخر.

بدلًا من انتظار نتيجة من الـ command،
اعمل subscribe في خاصية (property) _selector$_ تعكس
آثار الـ command. فإذا فعلت الـ command شيئًا يهمّك، فينبغي أن تخبرك خاصية _selector$_ بذلك.

## _EntityCollectionServiceFactory_ {#entitycollectionservicefactory}

تُنتج الدالة (function) `create<T>()` في `EntityCollectionServiceFactory` الخاص بـ NgRx Data نسخة جديدة
من الصنف (class) `EntityCollectionServiceBase<T>` الذي يطبّق الواجهة (interface) `EntityCollectionService` لنوع الـ entity `T`.
