# @ngrx/store {#ngrx-store}

يوفّر Store إدارة للحالة (state) العامة في تطبيقات Angular، مبنية على RxJS ومستوحاة من Redux. وهو حاوية منضبطة للحالة، صُمّمت لتساعدك على كتابة تطبيقات عالية الأداء ومتسقة فوق Angular.

## المفاهيم الأساسية {#key-concepts}

- تصف [الـ actions](guide/store/actions) أحداثًا (events) فريدة، ويأتي الـ dispatch من الـ components والـ services.
- تتولى معالجة تغييرات الحالة (state) دوال نقية (pure functions) تسمى [الـ reducers](guide/store/reducers)، وهي تأخذ الحالة الحالية وآخر action لتحسب حالة جديدة.
- [الـ selectors](guide/store/selectors) دوال نقية تُستخدم لاختيار أجزاء الحالة واشتقاقها وتركيبها.
- يكون الوصول إلى الحالة عبر `Store`، وهو يعمل كـ observable للحالة وكـ observer للـ actions.

## إدارة الحالة المحلية {#local-state-management}

يُستخدم NgRx Store في المقام الأول لإدارة الحالة (state) العامة في التطبيق كله. وإذا احتجت إلى إدارة حالة مؤقتة أو حالة محلية خاصة بـ component، ففكّر في استخدام [NgRx Signals](guide/signals).

## التثبيت {#installation}

تجد تعليمات التثبيت المفصلة في صفحة [التثبيت](guide/store/install).

## المخطط {#diagram}

يمثّل المخطط التالي التدفق العام لحالة (state) التطبيق في NgRx.

<figure>
  <img src="images/guide/store/state-management-lifecycle.png" alt="مخطط دورة حياة إدارة الحالة في NgRx" width="100%" height="100%" />
</figure>

<ngrx-docs-alert type="inform">

**ملاحظة:** كل `Actions` يُعمل لها dispatch داخل حالة التطبيق تعالجها `Reducers` أولًا دائمًا، قبل أن تتعامل معها `Effects` الخاصة بحالة التطبيق.

</ngrx-docs-alert>

## الدرس التطبيقي {#tutorial}

يوضح لك الدرس التالي كيف تدير حالة (state) عدّاد، وكيف تختارها وتعرضها داخل component في Angular.

<ngrx-docs-stackblitz name="store" embedded></ngrx-docs-stackblitz>

1.  أنشئ مشروعًا جديدًا باستخدام <ngrx-docs-stackblitz name="ngrx-start"></ngrx-docs-stackblitz>.

2.  انقر بزر الفأرة الأيمن على المجلد `src` في StackBlitz وأنشئ ملفًا جديدًا باسم `counter.actions.ts` لوصف الـ actions الخاصة بالعدّاد: زيادة قيمته ونقصانها وإعادة ضبطها.

<ngrx-code-example header="src/counter.actions.ts" path="store/src/counter.actions.ts">

</ngrx-code-example>

3.  عرّف دالة (function) reducer تعالج التغييرات في قيمة العدّاد بناءً على الـ actions المُعطاة.

<ngrx-code-example header="src/counter.reducer.ts" path="store/src/counter.reducer.ts">

</ngrx-code-example>

4.  أضف الدالة `provideStore` إلى مصفوفة (array) `providers` في `ApplicationConfig` (داخل `app.config.ts`) مع كائن (object) يحتوي على `count` و`counterReducer` اللذين يديران حالة العدّاد. تسجّل الدالة `provideStore` الـ providers العامة اللازمة للوصول إلى `Store` في أنحاء تطبيقك كله.

<ngrx-code-example header="src/app.config.ts" path="store/src/app.config.ts">

</ngrx-code-example>

5.  أنشئ ملفًا جديدًا باسم `my-counter.component.ts` داخل مجلد باسم `my-counter` في المجلد `app`، يعرّف component جديدًا باسم `MyCounterComponent`. يعرض هذا الـ component أزرارًا تتيح للمستخدم تغيير حالة `count`. أضف أيضًا الـ template بصيغة HTML إلى الـ component باستخدام الخاصية (property) `template`. وإذا فضّلت استخدام ملف HTML خارجي للـ template، فأنشئ ملفًا باسم `my-counter.component.html` في المجلد نفسه وانقل شيفرة الـ template إليه، ثم عدّل الخاصية `templateUrl` في الـ component وفقًا لذلك.

<ngrx-code-example header="src/my-counter/my-counter.component.todo.ts" path="store/src/my-counter/my-counter.component.todo.ts">

</ngrx-code-example>

6.  أضف الـ component الجديد إلى مصفوفة imports في AppComponent وضعه في الـ template:

<ngrx-code-example header="src/app.component.ts" path="store/src/app.component.ts">

</ngrx-code-example>

7.  احقن الـ store في `MyCounterComponent` واربط الـ stream المسمّى `count$` بحالة `count` في الـ store. ثم اكتب محتوى `increment` و`decrement` و`reset`، بحيث تعمل كل منها dispatch لـ action إلى الـ store.

<ngrx-code-example header="src/my-counter/my-counter.component.ts" path="store/src/my-counter/my-counter.component.ts">

</ngrx-code-example>

وهذا كل شيء! انقر أزرار الزيادة والنقصان وإعادة الضبط لتغيير حالة العدّاد.

دعنا نراجع ما فعلته:

- عرّفت actions للتعبير عن الأحداث (events).
- عرّفت دالة reducer لإدارة حالة العدّاد.
- سجّلت حاوية الحالة العامة، لتكون متاحة في أنحاء تطبيقك كله.
- حقنت الـ service المسمّى `Store` لعمل dispatch للـ actions واختيار الحالة الحالية للعدّاد.

## الخطوات التالية {#next-steps}

تعرّف على بنية تطبيق NgRx من خلال [الـ actions](guide/store/actions) و[الـ reducers](guide/store/reducers) و[الـ selectors](guide/store/selectors).
