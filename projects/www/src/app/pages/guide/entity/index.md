# @ngrx/entity {#ngrx-entity}

Entity State adapter لإدارة مجموعات (collections) السجلات.

يوفّر Entity الـ API للتعامل مع مجموعات الـ entities والاستعلام عنها.

- يقلل الـ boilerplate عند إنشاء reducers تدير مجموعة من النماذج (models).
- يوفّر عمليات CRUD عالية الأداء لإدارة مجموعات الـ entities.
- adapters قابلة للتوسعة وآمنة الأنواع (type-safe) لاختيار معلومات الـ entities.

## التثبيت {#installation}

تجد تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/entity/install).

## الـ entity ونسخ الأصناف {#entity-and-class-instances}

يشجّع Entity على استخدام كائنات (objects) JavaScript العادية عند إدارة المجموعات. _تُحوَّل نسخ أصناف (classes) ES6 إلى كائنات JavaScript عادية عند إدارة الـ entities في مجموعة_. وهذا يمنحك بعض الضمانات عند إدارة هذه الـ entities:

1. ضمان ألا تحتوي بنى البيانات الموجودة في الحالة (state) على منطق بنفسها، مما يقلل احتمال أن تعدّل قيمها بنفسها (mutate).
2. ستكون الحالة دائمًا serializable، مما يتيح لك تخزينها وإعادة تحميلها من آليات تخزين المتصفح مثل local storage.
3. يمكن فحص الحالة عبر Redux Devtools.

وهذا أحد [المبادئ الأساسية](guide/store/why) في NgRx. كما يقدّم [توثيق Redux](https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state) مزيدًا من التوضيح لهذا القيد.
