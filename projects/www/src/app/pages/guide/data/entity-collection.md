<ngrx-docs-alert type="error">

الـ package `@ngrx/data` في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.

</ngrx-docs-alert>

# الـ entity collection {#entity-collection}

تحتفظ مكتبة NgRx Data بـ _cache_ (`EntityCache`) يضم الـ _entity collections_ لكل _نوع entity_ في الـ _NgRx store_.

يطبّق الـ _entity collection_ واجهة (interface) `EntityCollection` لنوع الـ entity.

| الخاصية      | المعنى                                                                                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------- |
| `ids`         | قيم المفتاح الأساسي بترتيب الفرز الافتراضي                                                                  |
| `entities`    | خريطة من المفتاح الأساسي إلى قيم بيانات الـ entity                                                          |
| `filter`      | معايير التصفية التي يحددها المستخدم                                                                         |
| `loaded`      | هل مُلئت المجموعة (collection) بواسطة QueryAll؛ تُفرض القيمة false بعد المسح                                       |
| `loading`     | هل يجري حاليًا انتظار وصول نتائج الاستعلام من الخادم (server)                                                    |
| `changeState` | عند تفعيل [تتبّع التغييرات](guide/data/entity-change-tracker)، تكون `ChangeStates` الخاصة بالـ entities غير المحفوظة |

يمكنك توسيع أنواع الـ entity بـ _خصائص (properties) إضافية_ عبر
[بيانات الـ entity الوصفية (metadata)](guide/data/entity-metadata#additionalcollectionstate).
