<ngrx-docs-alert type="help">

**<a href="/guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.**

يوصي فريق NgRx باستخدام مكتبة `@ngrx/signals` لإدارة الحالة المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام `@ngrx/signals` في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.

</ngrx-docs-alert>

# @ngrx/component-store {#ngrx-component-store}

مكتبة ComponentStore مستقلة (stand-alone) تساعد في إدارة الحالة المحلية، أي حالة الـ component. وهي بديل لأسلوب "الـ service مع الـ Subject" التفاعلي (reactive) القائم على الدفع (push-based).

## المفاهيم الأساسية {#key-concepts}

- يجب تهيئة الحالة المحلية (local state)، لكن يمكن أن يتم ذلك بشكل كسول (lazily).
- ترتبط الحالة المحلية عادةً بدورة حياة (lifecycle) component معيّن، وتُنظَّف عند تدمير ذلك الـ component.
- يمكن لمستخدمي ComponentStore تحديث الحالة عبر `setState` أو `updater`، سواء بشكل أمري (imperatively) أو بتمرير observable.
- يمكن لمستخدمي ComponentStore قراءة الحالة عبر `select` أو عبر `state$` في المستوى الأعلى. والـ selectors عالية الأداء.
- يمكن لمستخدمي ComponentStore بدء الـ side effects عبر `effect`، المتزامنة وغير المتزامنة، وتغذيتها بالبيانات بشكل أمري أو تفاعلي.

تجد تفاصيل [التهيئة](guide/component-store/initialization) و[الكتابة](guide/component-store/write) و[القراءة](guide/component-store/read) من الحالة،
وإدارة [الـ side effects](guide/component-store/effect) في الأقسام المقابلة من البنية.

## التثبيت {#installation}

تجد تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/component-store/install).

## الاختيار بين @ngrx/store و@ngrx/component-store {#ngrx-store-or-ngrx-component-store?}

صُمّم الـ Global Store والـ Component Store لحل مشكلات مختلفة، ويمكن استخدام كل منهما بمعزل عن الآخر. تجد المقارنة التفصيلية في قسم [مقارنة بين ComponentStore وStore](guide/component-store/comparison).
