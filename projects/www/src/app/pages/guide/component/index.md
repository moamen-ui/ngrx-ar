<ngrx-docs-alert type="error">

الـ package `@ngrx/component` في <a href="https://github.com/ngrx/platform/issues/4872" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# @ngrx/component {#ngrx-component}

Component مكتبة لبناء templates تفاعلية (reactive) في Angular.
توفّر مجموعة من العناصر القابلة للتصريح (declarables) التي تعمل مع `zone.js` أو بدونه.
وتمنحك تحكمًا أكبر في العرض، وتزيد من تفاعلية تطبيقات Angular.

## المفاهيم الأساسية {#key-concepts}

- عرض أحداث (events) الـ observable بطريقة عالية الأداء.
- عرض محتوى مختلف بحسب الحالة (state) الحالية لـ observable.
- دمج عدة observables في الـ template.
- كتابة templates مقروءة باستخدام aliases للخصائص (properties) المتداخلة (nested).
- بناء تطبيقات Angular تفاعلية بالكامل، سواء وُجد `zone.js` أم لا.

## التثبيت {#installation}

يمكنك العثور على تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/component/install).

## الميزات المتاحة {#available-features}

لمعرفة المزيد عن الميزات التي توفرها مكتبة `@ngrx/component`، انظر توثيق [الـ directive `*ngrxLet`](guide/component/let)
و[الـ pipe `ngrxPush`](guide/component/push).
