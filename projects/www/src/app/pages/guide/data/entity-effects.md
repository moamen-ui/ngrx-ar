<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ entity effects {#entity-effects}

**قيد الإنشاء**

**_الـ effects_** وسيلة لإطلاق _side effects_ بواسطة الـ _actions_.

من الـ _side effects_ الشائعة والمرغوبة استدعاء HTTP غير متزامن (asynchronous) إلى الخادم (server) البعيد لجلب بيانات الـ entity أو حفظها.

تنفّذ effect واحدًا أو أكثر بمساعدة مكتبة [Effects](guide/effects) في NgRx.

يمكن للدالة (function) التي تنفّذ الـ effect أن تكتشف الـ _actions_ التي عُمل لها dispatch إلى الـ _NgRx store_ وتعالجها.
وبعد المعالجة، سواء كانت متزامنة (synchronous) أو غير متزامنة، يمكنها أن تعمل dispatch لـ action جديد أو أكثر إلى الـ _store_.

تنفّذ مكتبة NgRx Data effect باسم `persist$` في الصنف (class) `EntityEffects`.

تصفّي الدالة `persist$` قيم `EntityAction.op` معينة.
تتحول هذه القيم إلى طلبات (requests) HTTP من نوع GET وPUT وPOST وDELETE تحمل بيانات الـ entity.
وحين يستجيب الخادم، سواء بنجاح أو بخطأ، تعمل `persist$` dispatch لـ `EntityAction`s جديدة إلى الـ _store_ مع بيانات الاستجابة (response) المناسبة.

#### الإلغاء {#cancellation}

يمكنك محاولة إلغاء عملية حفظ بعمل dispatch لـ `EntityAction` من نوع `CANCEL_PERSIST` مع
**correlation id** الخاص بـ _persistence action_ التي تريد إلغاءها.

يراقب `EntityCache.cancel$` هذا الـ action ويُمرَّر إلى
`EntityCache.persist$`، حيث يمكنه محاولة إلغاء استعلام أو عملية حفظ على الـ entity collection،
أو على الأقل منع استجابة الخادم (server) من تحديث الـ cache.

<ngrx-docs-alert type="help">

ليس واضحًا أن هذه فكرة جيدة أصلًا في عملية حفظ.
فلا يمكنك أن تطلب من الخادم الإلغاء بهذه الطريقة، ولا أن تعرف هل حفظ الخادم أم لم يحفظ.
ولا يمكنك كذلك الاعتماد على أن طلب الإلغاء سيُعالَج قبل أن يستلم العميل (client) استجابة الخادم
ويطبّق التغييرات على الخادم أو على الـ cache.

إذا ألغيت قبل وصول نتائج الخادم، فلن يحاول `EntityEffect` تحديث
الـ collection المخزّن في الـ cache بنتائج الخادم التي تصل متأخرة.
وسيُصدر الـ effect بدلًا من ذلك action باسم `CANCELED_PERSIST`.
يتجاهل الـ reducer الخاص بـ `EntityCollection` هذا الـ action، لكن يمكنك الاستماع إليه بين الـ actions في الـ store
وبذلك تعرف أن الإلغاء تحقق على جانب العميل.

</ngrx-docs-alert>

**_المزيد عن الـ effects قريبًا_**
