# الـ reducers {#reducers}

الـ reducers في NgRx مسؤولة عن معالجة الانتقال من حالة (state) إلى الحالة التالية في تطبيقك. وتعالج دوال (functions) الـ reducer هذه الانتقالات بتحديد أي [الـ actions](guide/store/actions) ستعالجها، بناءً على نوع الـ action.

## مقدمة {#introduction}

الـ reducers دوال نقية (pure functions)، أي أنها تُنتج المخرجات نفسها للمدخلات نفسها. وهي بلا side effects، وتعالج كل انتقال في الحالة (state) بشكل متزامن (synchronous). تأخذ كل دالة reducer آخر `Action` أُرسل والحالة الحالية، وتحدد هل تُرجع حالة جديدة معدّلة أم الحالة الأصلية. يوضح لك هذا الدليل كيف تكتب دوال الـ reducer وتسجّلها في `Store` وتركّب الـ feature states.

## دالة الـ reducer {#the-reducer-function}

هناك بضعة أجزاء ثابتة في كل جزء من الحالة (state) تديره دالة (function) reducer.

- واجهة (interface) أو نوع (type) يحدد شكل الحالة.
- الوسائط (arguments)، وتشمل الحالة الابتدائية أو الحالة الحالية، والـ action الحالي.
- الدوال التي تعالج تغييرات الحالة للـ action أو الـ actions المرتبطة بها.

فيما يلي مثال على مجموعة من الـ actions لمعالجة حالة لوحة النتائج،
ودالة الـ reducer المرتبطة بها.

أولًا، عرّف بعض الـ actions للتفاعل مع جزء من الحالة.

<ngrx-code-example header="scoreboard-page.actions.ts">

```ts
import { createAction, props } from '@ngrx/store';

export const homeScore = createAction('[Scoreboard Page] Home Score');
export const awayScore = createAction('[Scoreboard Page] Away Score');
export const resetScore = createAction(
  '[Scoreboard Page] Score Reset'
);
export const setScores = createAction(
  '[Scoreboard Page] Set Scores',
  props<{ game: Game }>()
);
```

</ngrx-code-example>

بعد ذلك، أنشئ ملف reducer يستورد الـ actions، وعرّف
شكلًا لجزء الحالة.

### تحديد شكل الحالة {#defining-the-state-shape}

كل دالة reducer مستمع (listener) للـ actions. وتصف الـ actions الخاصة بلوحة النتائج المعرّفة أعلاه الانتقالات الممكنة التي يعالجها الـ reducer. استورد عدة مجموعات من الـ actions لمعالجة انتقالات حالة (state) إضافية داخل الـ reducer.

<ngrx-code-example header="scoreboard.reducer.ts">

```ts
import { Action, createReducer, on } from '@ngrx/store';
import * as ScoreboardPageActions from '../actions/scoreboard-page.actions';

export interface State {
  home: number;
  away: number;
}
```

</ngrx-code-example>

تحدد شكل الحالة بحسب ما تريد حفظه، سواء كان نوعًا (type) واحدًا مثل رقم، أو كائنًا (object) أكثر تعقيدًا بخصائص (properties) متعددة.

### تحديد الحالة الابتدائية {#setting-the-initial-state}

تمنح الحالة الابتدائية (initial state) الحالة قيمة أولية، أو توفّر قيمة إذا كانت الحالة الحالية `undefined`. وتحدد الحالة الابتدائية بقيم افتراضية لخصائص (properties) الحالة المطلوبة.

أنشئ متغيرًا (variable) وصدّره لحفظ الحالة الابتدائية بقيمة افتراضية واحدة أو
أكثر.

<ngrx-code-example header="scoreboard.reducer.ts">

```ts
export const initialState: State = {
  home: 0,
  away: 0,
};
```

</ngrx-code-example>

القيمتان الابتدائيتان للخاصيتين `home` و`away` في الحالة هما 0.

### إنشاء دالة الـ reducer {#creating-the-reducer-function}

مسؤولية دالة (function) الـ reducer هي معالجة انتقالات الحالة (state) دون تعديل القيمة نفسها (immutable). أنشئ دالة reducer تعالج الـ actions الخاصة بإدارة حالة لوحة النتائج باستخدام الدالة `createReducer`.

<ngrx-code-example header="scoreboard.reducer.ts">

```ts
export const scoreboardReducer = createReducer(
  initialState,
  on(ScoreboardPageActions.homeScore, (state) => ({
    ...state,
    home: state.home + 1,
  })),
  on(ScoreboardPageActions.awayScore, (state) => ({
    ...state,
    away: state.away + 1,
  })),
  on(ScoreboardPageActions.resetScore, (state) => ({
    home: 0,
    away: 0,
  })),
  on(ScoreboardPageActions.setScores, (state, { game }) => ({
    home: game.home,
    away: game.away,
  }))
);
```

</ngrx-code-example>

في المثال أعلاه يعالج الـ reducer أربعة actions هي: `[Scoreboard Page] Home Score` و`[Scoreboard Page] Away Score` و`[Scoreboard Page] Score Reset` و`[Scoreboard Page] Set Scores`. وكل action محدد الأنواع (strongly typed). وكل action يعالج انتقال الحالة دون تعديل القيمة نفسها، أي أن انتقالات الحالة لا تعدّل الحالة الأصلية، بل تُرجع كائن (object) حالة جديدًا باستخدام عامل الانتشار (spread operator). وتنسخ صيغة الانتشار الخصائص (properties) من الحالة الحالية إلى الكائن، فتنشئ مرجعًا (reference) جديدًا. وهذا يضمن إنتاج حالة جديدة مع كل تغيير، مع الحفاظ على نقاء التغيير. كما يعزز سلامة المراجع، إذ يضمن التخلص من المرجع القديم عند حدوث تغيير في الحالة.

<ngrx-docs-alert type="inform">

**ملاحظة:** لا ينسخ [عامل الانتشار](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) إلا نسخًا سطحيًا (shallow copy)، ولا يتعامل مع الكائنات المتداخلة بعمق. عليك نسخ كل مستوى في الكائن لضمان ثبات البيانات (immutability). وهناك مكتبات تتولى النسخ العميق، منها [lodash](https://lodash.com) و[immer](https://github.com/mweststrate/immer).

</ngrx-docs-alert>

عندما يُرسَل (dispatch) action، تستقبله _كل الـ reducers المسجّلة_. ويتحدد ما إذا كانت ستعالجه بحسب الدوال `on` التي تربط action واحدًا أو أكثر بتغيير معين في الحالة.

<ngrx-docs-alert type="inform">

**ملاحظة:** يمكنك أيضًا كتابة الـ reducers باستخدام عبارات switch، وهي الطريقة التي كانت معتمدة قبل ظهور reducer creators في NgRx. وإذا كنت تبحث عن أمثلة لـ reducers تستخدم عبارات switch، فزر التوثيق الخاص بـ [الإصدارات 7.x وما قبلها](https://v7.ngrx.io/guide/store/reducers).

</ngrx-docs-alert>

## تسجيل حالة الـ root {#registering-root-state}

تُعرَّف حالة تطبيقك ككائن (object) واحد كبير. وتسجيل دوال (functions) الـ reducer لإدارة أجزاء من الحالة (state) لا يفعل أكثر من تعريف مفاتيح لها قيم مرتبطة داخل هذا الكائن. ولتسجيل الـ `Store` العام في تطبيقك، استخدم دالة الصنف (method) `StoreModule.forRoot()` مع خريطة من أزواج المفتاح/القيمة التي تحدد حالتك. وتسجّل `StoreModule.forRoot()` الـ providers العامة لتطبيقك، ومنها الـ service `Store` الذي تحقنه في الـ components والـ services لإرسال الـ actions واختيار أجزاء من الحالة.

<ngrx-code-example header="app.module.ts">

```ts
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { scoreboardReducer } from './reducers/scoreboard.reducer';

@NgModule({
  imports: [StoreModule.forRoot({ game: scoreboardReducer })],
})
export class AppModule {}
```

</ngrx-code-example>

يضمن تسجيل الحالات باستخدام `StoreModule.forRoot()` أن تكون الحالات معرّفة عند بدء التطبيق. وبوجه عام، تسجّل حالات الـ root التي يجب أن تكون متاحة فورًا ودائمًا لكل أجزاء تطبيقك.

### استخدام الـ Standalone API {#using-the-standalone-api}

يمكنك أيضًا تسجيل الـ root store والحالة (state) باستخدام standalone APIs إذا كنت تشغّل تطبيق Angular باستخدام ميزات standalone.

<ngrx-code-example header="main.ts">

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore, provideState } from '@ngrx/store';

import { AppComponent } from './app.component';
import { scoreboardReducer } from './reducers/scoreboard.reducer';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(),
    provideState({ name: 'game', reducer: scoreboardReducer }),
  ],
});
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

**ملاحظة:** رغم أنه يمكنك تسجيل الـ reducers في الدالة `provideStore()`، فإننا نوصي بترك `provideStore()` فارغة واستخدام الدالة `provideState()` لتسجيل الـ feature states في مصفوفة (array) `providers` على مستوى الـ root.

</ngrx-docs-alert>

## تسجيل الـ feature state {#registering-feature-state}

تعمل الـ feature states بالطريقة نفسها التي تعمل بها حالات (states) الـ root، لكنها تتيح لك تعريفها ضمن مجالات الميزات المحددة في تطبيقك. فحالتك كائن (object) واحد كبير، وتسجّل الـ feature states مفاتيح وقيمًا إضافية في هذا الكائن.

بالنظر إلى مثال لكائن حالة، ترى كيف تتيح الـ feature state بناء حالتك تدريجيًا. لنبدأ بكائن حالة فارغ.

<ngrx-code-example header="app.module.ts">

```ts
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';

@NgModule({
  imports: [StoreModule.forRoot({})],
})
export class AppModule {}
```

</ngrx-code-example>

باستخدام الـ Standalone API:

<ngrx-code-example header="main.ts">

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';

import { AppComponent } from './app.component';

bootstrapApplication(AppComponent, {
  providers: [provideStore()],
});
```

</ngrx-code-example>

يسجّل هذا تطبيقك بكائن فارغ كحالة الـ root.

```json
{}
```

استخدم الآن الـ reducer المسمّى `scoreboard` مع `NgModule` خاص بالـ feature باسم `ScoreboardModule` لتسجيل حالة إضافية.

<ngrx-code-example header="scoreboard.reducer.ts">

```ts
export const scoreboardFeatureKey = 'game';
```

</ngrx-code-example>

<ngrx-code-example header="scoreboard.module.ts">

```ts
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import {
  scoreboardFeatureKey,
  scoreboardReducer,
} from './reducers/scoreboard.reducer';

@NgModule({
  imports: [
    StoreModule.forFeature(scoreboardFeatureKey, scoreboardReducer),
  ],
})
export class ScoreboardModule {}
```

</ngrx-code-example>

### استخدام الـ Standalone API {#using-the-standalone-api}

تُسجَّل الـ feature states في مصفوفة (array) `providers` ضمن إعدادات الـ route.

<ngrx-code-example header="game-routes.ts">

```ts
import { Route } from '@angular/router';
import { provideState } from '@ngrx/store';

import {
  scoreboardFeatureKey,
  scoreboardReducer,
} from './reducers/scoreboard.reducer';

export const routes: Route[] = [
  {
    path: 'scoreboard',
    providers: [
      provideState({
        name: scoreboardFeatureKey,
        reducer: scoreboardReducer,
      }),
    ],
  },
];
```

</ngrx-code-example>

<ngrx-docs-alert type="inform">

**ملاحظة:** يُوصى بوضع مفتاح الـ feature في ثابت (constant) لتجنب كتابة السلاسل النصية (strings) مباشرة عند تسجيل الـ feature state واستدعاء `createFeatureSelector`. وبدلًا من ذلك، يمكنك استخدام [Feature Creator](guide/store/feature-creators) الذي يولّد تلقائيًا الـ selectors الخاصة بالـ feature state.

</ngrx-docs-alert>

أضف `ScoreboardModule` إلى `AppModule` لتحميل الحالة (state) بشكل eager.

<ngrx-code-example header="app.module.ts">

```ts
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { ScoreboardModule } from './scoreboard/scoreboard.module';

@NgModule({
  imports: [StoreModule.forRoot({}), ScoreboardModule],
})
export class AppModule {}
```

</ngrx-code-example>

وباستخدام الـ Standalone API، سجّل الـ feature state عند تشغيل التطبيق:

<ngrx-code-example header="main.ts">

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';

import { AppComponent } from './app.component';
import {
  scoreboardFeatureKey,
  scoreboardReducer,
} from './reducers/scoreboard.reducer';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore({ [scoreboardFeatureKey]: scoreboardReducer }),
  ],
});
```

</ngrx-code-example>

بعد تحميل الـ feature، يصبح المفتاح `game` خاصية (property) في الكائن (object) ويُدار الآن في الحالة.

```json
{
  "game": { "home": 0, "away": 0 }
}
```

يعتمد تحميل الـ feature states بشكل eager أو lazy على احتياجات تطبيقك. وتستخدم الـ feature states لبناء كائن الحالة بمرور الوقت وعبر مجالات الميزات المختلفة.

## الـ Standalone API في التطبيقات القائمة على الـ modules {#standalone-api-in-module-based-apps}

إذا كان تطبيق Angular الذي لديك قائمًا على الـ modules، فلا يزال بإمكانك استخدام الـ standalone components. وتدعم standalone APIs في NgRx أسلوب العمل هذا أيضًا.

في التطبيقات القائمة على الـ modules، يكون `StoreModule.forRoot({...})` مُدرجًا في مصفوفة (array) `imports` في `AppModule`، وهو يسجّل الـ root store من أجل dependency injection. أما الـ standalone components فتبحث عن injection token مختلف لا يمكن توفيره إلا بالدالة `provideStore({...})` الموضحة أعلاه. ولاستخدام NgRx في standalone component، يجب أولًا إضافة الدالة `provideStore({...})` إلى مصفوفة `providers` في `AppModule` بالإعدادات نفسها الموجودة داخل `forRoot({...})`. وفي التطبيقات القائمة على الـ modules التي تستخدم standalone components، سيكون لديك الاثنان معًا.

<ngrx-code-example header="app.module.ts">

```ts
import { NgModule } from '@angular/core';
import { StoreModule, provideStore } from '@ngrx/store';
import { scoreboardReducer } from './reducers/scoreboard.reducer';

@NgModule({
  imports: [StoreModule.forRoot({ game: scoreboardReducer })],
  providers: [provideStore({ game: scoreboardReducer })],
})
export class AppModule {}
```

</ngrx-code-example>

ملاحظة: وبالمثل، إذا كنت تستخدم effects، فستحتاج إلى تسجيل كل من `EffectsModule.forRoot([...])` و`provideEffects([...])`. للمزيد، انظر [Effects](guide/effects).

## الخطوات التالية {#next-steps}

الـ reducers مسؤولة فقط عن تحديد انتقالات الحالة (state) التي يجب أن تحدث لـ action معين.

وتحتاج التطبيقات أيضًا إلى معالجة actions غير نقية، مثل طلبات (requests) AJAX، ونسمّيها في NgRx [Effects](guide/effects).
