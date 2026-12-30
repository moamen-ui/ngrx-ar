<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# نظرة عامة على البنية {#architecture-overview}

ما عليك سوى أن تصف نموذج الـ entity الخاص بك لـ NgRx Data في بضعة أسطر من [الـ metadata الخاصة بالـ entity](guide/data/entity-metadata)، وتترك المكتبة تنجز بقية العمل.

يحقن الـ component الخاص بك **`EntityCollectionService`** من NgRx Data، ويستدعي واحدة أو أكثر من دوال (functions) الأوامر القياسية لعمل dispatch للـ actions.

كما يعمل الـ component subscribe في واحد أو أكثر من الـ selectors من نوع `Observable` في الـ service، ليعالج بطريقة تفاعلية (reactive) تغييرات حالة (state) الـ entity الناتجة عن تلك الأوامر ويعرضها.

NgRx Data هو في حقيقته NgRx من الداخل، وتتدفق البيانات فيه على الطريقة المعتادة في NgRx.
يوضح المخطط التالي رحلة `EntityAction` خاص بالحفظ (persistence)،
مثل `QUERY_ALL` لنوع الـ entity المسمّى `Hero`.

<figure>
  <img src="images/guide/data/action-flow.png" alt="مخطط التدفق">
</figure>

1.  يستدعي الـ view/الـ component الدالة [`EntityCollectionService.getAll()`](guide/data/entity-services)، التي تعمل dispatch للـ [EntityAction](guide/data/entity-actions) المسمّى `QUERY_ALL` الخاص بالـ hero إلى الـ store.

2.  يبدأ NgRx عمله ...
    1.  يقرأ [EntityReducer](guide/data/entity-reducer) في NgRx Data الخاصية `entityName` في الـ action (وهي `Hero` في هذا المثال)، ثم
        يمرّر الـ action وحالة الـ entity collection الحالية إلى `EntityCollectionReducer` الخاص بالـ heroes.

    1.  يختار الـ collection reducer الـ case المناسب في switch بحسب الخاصية `entityOp` (العملية) في الـ action.
        ويعالج ذلك الـ case الـ action وحالة الـ collection لينتج hero collection جديدًا (محدّثًا).

    1.  يحدّث الـ store الـ _entity cache_ في شجرة الحالة بذلك الـ collection المحدَّث.

    1.  تكتشف الـ observable selectors في _NgRx_ التغييرات (إن وُجدت)، وتبلّغ بها الـ subscribers في الـ view.

3.  بعد ذلك ينتقل الـ `EntityAction` الأصلي إلى [EntityEffects](guide/data/entity-effects).

4.  يختار الـ effect الـ [EntityDataService](guide/data/entity-dataservice) الخاص بنوع الـ entity هذا. ويرسل الـ data service طلب (request) HTTP إلى الخادم (server).

5.  يحوّل الـ effect استجابة (response) HTTP إلى action جديد للنجاح (_success_) يحمل الـ heroes، أو إلى action للخطأ (_error_) إذا فشل الطلب.

6.  تعمل _NgRx effects_ dispatch لذلك الـ action إلى الـ store، فتتكرر الخطوة رقم 2 لتحديث الـ collection بالـ heroes وتحديث الـ view.
