# @ngrx/signals {#ngrx-signals}

NgRx Signals مكتبة standalone توفّر حلًا تفاعليًا (reactive) لإدارة الحالة (state)، ومجموعة من الأدوات المساعدة للـ signals في Angular.

## المبادئ الأساسية {#key-principles}

- **بسيطة وبديهية:** صُمّمت NgRx Signals لتكون سهلة الاستخدام، وتوفّر API مباشرًا وبديهيًا يتيح للمطورين العمل بكفاءة مع Angular Signals.
- **خفيفة وسريعة الأداء:** حافظ على حجم تطبيقك مثاليًا بمكتبة خفيفة لا تضيف إلى مشاريعك إلا أقل قدر من العبء، وتعمل بكفاءة.
- **تصريحية (declarative):** بُنيت NgRx Signals حول مفهوم البرمجة التصريحية، مما يضمن شيفرة نظيفة وموجزة.
- **معيارية وقابلة للتوسعة والنمو:** المعيارية وقابلية التوسعة هما المبدآن اللذان تقوم عليهما هذه المكتبة. تتيح NgRx Signals إنشاء لبنات مستقلة يسهل دمجها للحصول على حلول مرنة وقابلة للنمو.
- **ذات رأي، لكن مرنة:** توازن بين المرونة والتوجيه، فتتيح التخصيص حيث يلزم، وتقدّم في الوقت نفسه اصطلاحات مدروسة لتجربة تطوير سلسة.
- **آمنة الأنواع (type-safe):** صُمّمت NgRx Signals مع تركيز كبير على أمان الأنواع (type safety)، لمنع الأخطاء وسوء الاستخدام وقت التصريف (compile time).

## التثبيت {#installation}

تجد تعليمات التثبيت التفصيلية في صفحة [التثبيت](guide/signals/install).

## الميزات الرئيسية {#main-features}

- [SignalStore](guide/signals/signal-store): حل متكامل لإدارة الحالة، يدعم Angular Signals أصلًا ويوفّر طريقة قوية لإدارة حالة التطبيق.
- [SignalState](guide/signals/signal-state): أداة خفيفة لإدارة الحالة المبنية على الـ signals داخل الـ components والـ services في Angular بطريقة موجزة وبسيطة.
- [تكامل RxJS](guide/signals/rxjs-integration): plugin للتكامل الاختياري مع RxJS، يسهّل التعامل مع الـ side effects غير المتزامنة.
- [Entities](guide/signals/signal-store/entity-management): plugin لتعديل مجموعات الـ entities والاستعلام عنها بطريقة بسيطة وسريعة الأداء.
- [Events](guide/signals/signal-store/events): plugin لإدارة الحالة القائمة على الأحداث (events).
