const t=`---
undefined
---

<h1 id="glossary" data-id="glossary">المصطلحات</h1>
<p>تبقى المصطلحات التقنية في هذا التوثيق بالإنجليزية، أما كلمات البرمجة العامة فتُكتب بالعربية مع الإنجليزية بين قوسين عند أول استخدام لها في كل قسم. تعطيك هذه الصفحة المقابل العربي للنوعين مع معنى مختصر لكل مصطلح، لتربط المصطلح الذي اعتدت عليه بكلمته العربية.</p><p>هذه الصفحة جزء من الترجمة العربية وليست من توثيق NgRx الأصلي.</p><h2 id="ngrx-terms" data-id="ngrx-terms">مصطلحات NgRx</h2>
<table>
<thead>
<tr>
<th>المصطلح</th>
<th>المقابل العربي</th>
<th>المعنى</th>
</tr>
</thead>
<tbody><tr>
<td>action</td>
<td>إجراء</td>
<td>كائن يصف حدثًا وقع في التطبيق ويُرسل إلى الـ store.</td>
</tr>
<tr>
<td>action creator</td>
<td>دالة منشئة للـ action</td>
<td>دالة تُرجع action جاهزًا بنوعه وبياناته.</td>
</tr>
<tr>
<td>action group</td>
<td>مجموعة actions</td>
<td>تعريف عدة actions مرتبطة بمصدر واحد في استدعاء واحد.</td>
</tr>
<tr>
<td>adapter</td>
<td>مهايئ</td>
<td>كائن يوفّر دوالًا جاهزة لإدارة الـ entities في الحالة.</td>
</tr>
<tr>
<td>devtools</td>
<td>أدوات المطوّر</td>
<td>أدوات تعرض الـ actions والحالة وتسمح بالتنقل بينها.</td>
</tr>
<tr>
<td>dispatcher</td>
<td>مرسل</td>
<td>كائن يستقبل الـ actions ويمررها إلى الـ reducers.</td>
</tr>
<tr>
<td>effect</td>
<td>تأثير</td>
<td>منطق يستجيب لـ action ويتعامل مع العمليات الخارجية كطلبات الخادم.</td>
</tr>
<tr>
<td>entity</td>
<td>كيان</td>
<td>كائن له معرّف فريد، مثل مستخدم أو منتج.</td>
</tr>
<tr>
<td>entity collection</td>
<td>مجموعة كيانات</td>
<td>الـ entities من نوع واحد مع بيانات مساعدة كالتحميل والتصفية.</td>
</tr>
<tr>
<td>feature</td>
<td>ميزة</td>
<td>جزء مستقل من التطبيق له حالته الخاصة.</td>
</tr>
<tr>
<td>feature state</td>
<td>حالة الميزة</td>
<td>الجزء من حالة التطبيق الذي تملكه feature واحدة.</td>
</tr>
<tr>
<td>meta-reducer</td>
<td>مخفّض فوقي</td>
<td>دالة تلتف حول الـ reducers وتعالج كل action قبل وصوله إليها.</td>
</tr>
<tr>
<td>payload</td>
<td>حمولة</td>
<td>البيانات الإضافية التي يحملها الـ action.</td>
</tr>
<tr>
<td>props</td>
<td>خصائص</td>
<td>دالة تحدد شكل البيانات الإضافية التي يحملها الـ action.</td>
</tr>
<tr>
<td>reducer</td>
<td>مخفّض</td>
<td>دالة نقية تأخذ الحالة الحالية والـ action وتُرجع الحالة الجديدة.</td>
</tr>
<tr>
<td>runtime checks</td>
<td>فحوصات وقت التشغيل</td>
<td>فحوصات تكشف أخطاء الحالة، مثل التعديل المباشر، أثناء التطوير.</td>
</tr>
<tr>
<td>selector</td>
<td>محدِّد</td>
<td>دالة نقية تستخرج جزءًا من الحالة وتحفظ نتيجتها مؤقتًا.</td>
</tr>
<tr>
<td>SignalState</td>
<td>حالة الإشارات</td>
<td>دالة تنشئ حالة خفيفة مبنية على الـ signals دون store.</td>
</tr>
<tr>
<td>SignalStore</td>
<td>مخزن الإشارات</td>
<td>store مبني على الـ signals يجمع الحالة والـ computed والدوال.</td>
</tr>
<tr>
<td>state slice</td>
<td>شريحة الحالة</td>
<td>جزء من الحالة الكاملة يخص مجالًا واحدًا.</td>
</tr>
<tr>
<td>store</td>
<td>مخزن</td>
<td>الحاوية التي تحفظ حالة التطبيق في مكان واحد.</td>
</tr>
<tr>
<td>updater</td>
<td>دالة تحديث</td>
<td>دالة تغيّر الحالة في الـ ComponentStore.</td>
</tr>
<tr>
<td>view model</td>
<td>نموذج العرض</td>
<td>كائن يجمع البيانات التي يحتاجها الـ component ليعرضها.</td>
</tr>
</tbody></table>
<h2 id="angular-terms" data-id="angular-terms">مصطلحات Angular</h2>
<table>
<thead>
<tr>
<th>المصطلح</th>
<th>المقابل العربي</th>
<th>المعنى</th>
</tr>
</thead>
<tbody><tr>
<td>change detection</td>
<td>اكتشاف التغييرات</td>
<td>آلية Angular لتحديث الواجهة عند تغيّر البيانات.</td>
</tr>
<tr>
<td>component</td>
<td>مكوّن</td>
<td>وحدة واجهة لها template وسلوك.</td>
</tr>
<tr>
<td>computed</td>
<td>قيمة محسوبة</td>
<td>signal يُحسب من signals أخرى ويتحدث تلقائيًا.</td>
</tr>
<tr>
<td>decorator</td>
<td>مزخرف</td>
<td>علامة بصيغة @ تضيف معلومات إلى صنف أو خاصية.</td>
</tr>
<tr>
<td>dependency injection</td>
<td>حقن الاعتماديات</td>
<td>نمط يوفّر فيه Angular الكائنات التي يحتاجها الصنف.</td>
</tr>
<tr>
<td>directive</td>
<td>توجيه</td>
<td>صنف يضيف سلوكًا إلى عنصر في الـ template.</td>
</tr>
<tr>
<td>guard</td>
<td>حارس</td>
<td>دالة تقرر هل يُسمح بالانتقال إلى route.</td>
</tr>
<tr>
<td>injection context</td>
<td>سياق الحقن</td>
<td>المكان في الشيفرة الذي يسمح باستدعاء inject.</td>
</tr>
<tr>
<td>injector</td>
<td>حاقن</td>
<td>كائن ينشئ الـ dependencies ويوفّرها.</td>
</tr>
<tr>
<td>lazy loading</td>
<td>تحميل كسول</td>
<td>تحميل جزء من التطبيق عند الحاجة فقط.</td>
</tr>
<tr>
<td>lifecycle hook</td>
<td>خطّاف دورة الحياة</td>
<td>دالة يستدعيها Angular في مراحل حياة الـ component.</td>
</tr>
<tr>
<td>metadata</td>
<td>بيانات وصفية</td>
<td>بيانات تصف الصنف، كإعدادات الـ decorator.</td>
</tr>
<tr>
<td>module</td>
<td>وحدة</td>
<td>صنف يجمع الـ components والـ services وغيرها في مجموعة.</td>
</tr>
<tr>
<td>pipe</td>
<td>أنبوب</td>
<td>دالة تحوّل قيمة قبل عرضها في الـ template.</td>
</tr>
<tr>
<td>provider</td>
<td>مزوّد</td>
<td>تعريف يوضح لـ Angular كيف ينشئ dependency معينة.</td>
</tr>
<tr>
<td>resolver</td>
<td>محلِّل</td>
<td>دالة تجلب البيانات قبل تفعيل الـ route.</td>
</tr>
<tr>
<td>resource</td>
<td>مورد</td>
<td>تحمّل بيانات غير متزامنة وتعرض نتيجتها وحالتها كـ signals.</td>
</tr>
<tr>
<td>route</td>
<td>مسار</td>
<td>عنوان في التطبيق مرتبط بـ component.</td>
</tr>
<tr>
<td>router</td>
<td>موجّه</td>
<td>الجزء الذي ينقل المستخدم بين الصفحات حسب الـ routes.</td>
</tr>
<tr>
<td>schematic</td>
<td>مولّد شيفرة</td>
<td>أمر يولّد ملفات أو يعدّل المشروع تلقائيًا.</td>
</tr>
<tr>
<td>service</td>
<td>خدمة</td>
<td>صنف يحمل منطقًا مشتركًا ويُحقن عند الحاجة.</td>
</tr>
<tr>
<td>signal</td>
<td>إشارة</td>
<td>قيمة تفاعلية تُعلم من يعتمد عليها عند تغيّرها.</td>
</tr>
<tr>
<td>standalone</td>
<td>مستقل</td>
<td>component أو directive أو pipe لا يحتاج إلى module ليعمل.</td>
</tr>
<tr>
<td>template</td>
<td>قالب</td>
<td>شيفرة HTML التي تحدد واجهة الـ component.</td>
</tr>
</tbody></table>
<h2 id="rxjs-and-general-terms" data-id="rxjs-and-general-terms">مصطلحات RxJS ومصطلحات عامة</h2>
<table>
<thead>
<tr>
<th>المصطلح</th>
<th>المقابل العربي</th>
<th>المعنى</th>
</tr>
</thead>
<tbody><tr>
<td>API</td>
<td>واجهة برمجية</td>
<td>مجموعة دوال وقواعد يستخدمها برنامج للتعامل مع آخر.</td>
</tr>
<tr>
<td>backend</td>
<td>الخلفية</td>
<td>الجزء من النظام الذي يعمل على الخادم.</td>
</tr>
<tr>
<td>boilerplate</td>
<td>شيفرة متكررة</td>
<td>شيفرة جاهزة تتكرر في أماكن كثيرة دون إضافة منطق جديد.</td>
</tr>
<tr>
<td>cache</td>
<td>ذاكرة مؤقتة</td>
<td>مكان يحفظ نتائج جاهزة لتسريع الوصول إليها.</td>
</tr>
<tr>
<td>callback</td>
<td>دالة رد النداء</td>
<td>دالة تُمرَّر إلى دالة أخرى لتستدعيها لاحقًا.</td>
</tr>
<tr>
<td>CLI</td>
<td>واجهة سطر الأوامر</td>
<td>أداة تُستخدم بكتابة الأوامر في الطرفية.</td>
</tr>
<tr>
<td>container component</td>
<td>مكوّن حاوٍ</td>
<td>component يجلب البيانات ويمررها إلى components العرض.</td>
</tr>
<tr>
<td>debounce</td>
<td>تأخير الإطلاق</td>
<td>تأجيل التنفيذ حتى تتوقف الأحداث المتتابعة.</td>
</tr>
<tr>
<td>dependency</td>
<td>اعتمادية</td>
<td>شيء يحتاجه جزء من البرنامج ليعمل، كمكتبة أو service.</td>
</tr>
<tr>
<td>dispatch</td>
<td>إرسال</td>
<td>إرسال action إلى الـ store.</td>
</tr>
<tr>
<td>eager</td>
<td>فوري</td>
<td>ينفَّذ أو يُحمَّل مباشرة دون انتظار الحاجة.</td>
</tr>
<tr>
<td>factory</td>
<td>مصنع</td>
<td>دالة تنشئ كائنًا أو قيمة جاهزة.</td>
</tr>
<tr>
<td>generic</td>
<td>نوع عام</td>
<td>نوع يقبل نوعًا آخر كمعامل، مثل <code>Array<T></code>.</td>
</tr>
<tr>
<td>hook</td>
<td>خطّاف</td>
<td>نقطة يمكن ربط شيفرتك بها لتُنفَّذ في وقت معين.</td>
</tr>
<tr>
<td>IDE</td>
<td>بيئة تطوير متكاملة</td>
<td>برنامج لكتابة الشيفرة وتشغيلها وتصحيحها.</td>
</tr>
<tr>
<td>immutability</td>
<td>عدم القابلية للتغيير</td>
<td>ألا تتغير القيمة بعد إنشائها.</td>
</tr>
<tr>
<td>immutable</td>
<td>غير قابل للتغيير</td>
<td>لا يمكن تعديله بعد إنشائه.</td>
</tr>
<tr>
<td>injectable</td>
<td>قابل للحقن</td>
<td>صنف يمكن لـ Angular حقنه في أماكن أخرى.</td>
</tr>
<tr>
<td>injection token</td>
<td>رمز الحقن</td>
<td>مفتاح يعرّف dependency ليست صنفًا.</td>
</tr>
<tr>
<td>lazy</td>
<td>كسول</td>
<td>لا ينفَّذ أو يُحمَّل إلا عند الحاجة.</td>
</tr>
<tr>
<td>marble</td>
<td>رسم الكرات</td>
<td>رسم نصي يمثل تدفق القيم عبر الزمن في اختبارات RxJS.</td>
</tr>
<tr>
<td>memoization</td>
<td>التخزين المؤقت للنتائج</td>
<td>حفظ نتيجة الدالة لإعادة استخدامها عند تكرار المدخلات.</td>
</tr>
<tr>
<td>memoized</td>
<td>مخزَّن النتيجة</td>
<td>دالة تحفظ نتيجة آخر استدعاء لتعيدها عند تكرار المدخلات.</td>
</tr>
<tr>
<td>memoized value</td>
<td>قيمة مخزَّنة النتيجة</td>
<td>قيمة حُسبت مرة وحُفظت لإعادة استخدامها.</td>
</tr>
<tr>
<td>migration</td>
<td>ترحيل</td>
<td>الانتقال من إصدار أو بنية إلى أحدث منها.</td>
</tr>
<tr>
<td>mock</td>
<td>كائن محاكاة</td>
<td>كائن بديل يحاكي جزءًا حقيقيًا في الاختبار.</td>
</tr>
<tr>
<td>observable</td>
<td>قابل للملاحظة</td>
<td>كائن يبث قيمًا عبر الزمن لمن يشترك فيه.</td>
</tr>
<tr>
<td>operator</td>
<td>مشغِّل</td>
<td>دالة تحوّل الـ observable أو تدمجه أو تصفّيه.</td>
</tr>
<tr>
<td>package</td>
<td>حزمة</td>
<td>مكتبة تُثبَّت من مدير الحزم.</td>
</tr>
<tr>
<td>plugin</td>
<td>إضافة</td>
<td>برنامج يضيف إمكانات إلى أداة موجودة.</td>
</tr>
<tr>
<td>projector</td>
<td>دالة الإسقاط</td>
<td>دالة في الـ selector تحسب النتيجة من نتائج الـ selectors الأخرى.</td>
</tr>
<tr>
<td>root</td>
<td>الجذر</td>
<td>المستوى الأعلى في التطبيق أو الشجرة.</td>
</tr>
<tr>
<td>serializable</td>
<td>قابل للتسلسل</td>
<td>يمكن تحويله إلى نص وإعادته كما كان.</td>
</tr>
<tr>
<td>serialization</td>
<td>التسلسل</td>
<td>تحويل البيانات إلى نص لحفظها أو نقلها.</td>
</tr>
<tr>
<td>side effect</td>
<td>أثر جانبي</td>
<td>عمل يغيّر شيئًا خارج الدالة، كطلب شبكة.</td>
</tr>
<tr>
<td>stream</td>
<td>تدفق</td>
<td>تتابع قيم تصل عبر الزمن.</td>
</tr>
<tr>
<td>strict mode</td>
<td>الوضع الصارم</td>
<td>إعدادات تفرض فحوصات أشد على الشيفرة.</td>
</tr>
<tr>
<td>subscribe</td>
<td>يشترك</td>
<td>يبدأ استقبال القيم من observable.</td>
</tr>
<tr>
<td>subscription</td>
<td>اشتراك</td>
<td>الاتصال الذي ينشئه subscribe ويمكن إلغاؤه.</td>
</tr>
<tr>
<td>unsubscribe</td>
<td>يلغي الاشتراك</td>
<td>يوقف استقبال القيم من observable.</td>
</tr>
</tbody></table>
<h2 id="programming-words" data-id="programming-words">كلمات البرمجة العامة</h2>
<table>
<thead>
<tr>
<th>المصطلح</th>
<th>المقابل العربي</th>
<th>المعنى</th>
</tr>
</thead>
<tbody><tr>
<td>argument</td>
<td>وسيط</td>
<td>قيمة تُمرَّر إلى دالة عند استدعائها.</td>
</tr>
<tr>
<td>array</td>
<td>مصفوفة</td>
<td>قائمة مرتبة من القيم.</td>
</tr>
<tr>
<td>asynchronous</td>
<td>غير متزامن</td>
<td>ينفَّذ دون أن يوقف باقي البرنامج عن العمل.</td>
</tr>
<tr>
<td>breaking change</td>
<td>تغيير كاسر</td>
<td>تغيير قد يعطّل شيفرة تعمل مع الإصدار السابق.</td>
</tr>
<tr>
<td>class</td>
<td>صنف</td>
<td>قالب لإنشاء كائنات بخصائص ودوال.</td>
</tr>
<tr>
<td>client</td>
<td>العميل</td>
<td>البرنامج الذي يطلب الخدمة، كالمتصفح.</td>
</tr>
<tr>
<td>collection</td>
<td>مجموعة</td>
<td>عناصر مجمّعة معًا في وحدة واحدة.</td>
</tr>
<tr>
<td>command</td>
<td>أمر</td>
<td>تعليمة تُكتب في الطرفية لتنفيذ مهمة.</td>
</tr>
<tr>
<td>compile time</td>
<td>وقت التصريف</td>
<td>المرحلة التي تُحوَّل فيها الشيفرة قبل تشغيلها.</td>
</tr>
<tr>
<td>concurrent</td>
<td>في الوقت نفسه</td>
<td>يعمل مع غيره في الفترة نفسها.</td>
</tr>
<tr>
<td>constant</td>
<td>ثابت</td>
<td>اسم لقيمة لا تتغير.</td>
</tr>
<tr>
<td>declarative</td>
<td>تصريحي</td>
<td>يصف النتيجة المطلوبة لا خطوات الوصول إليها.</td>
</tr>
<tr>
<td>deprecated</td>
<td>مهمل</td>
<td>لا يُنصح باستخدامه وقد يُحذف لاحقًا.</td>
</tr>
<tr>
<td>derived state</td>
<td>الحالة المشتقة</td>
<td>حالة تُحسب من حالة أخرى.</td>
</tr>
<tr>
<td>event</td>
<td>حدث</td>
<td>شيء يقع ويمكن للبرنامج الاستجابة له.</td>
</tr>
<tr>
<td>event handler</td>
<td>معالج الحدث</td>
<td>دالة تُنفَّذ عند وقوع حدث.</td>
</tr>
<tr>
<td>flag</td>
<td>خيار سطر الأوامر</td>
<td>علامة تُضاف إلى الأمر لتغيير سلوكه.</td>
</tr>
<tr>
<td>function</td>
<td>دالة</td>
<td>كتلة شيفرة تُستدعى لتنفيذ مهمة.</td>
</tr>
<tr>
<td>global state</td>
<td>الحالة العامة</td>
<td>حالة يصل إليها التطبيق كله.</td>
</tr>
<tr>
<td>imperative</td>
<td>أمري</td>
<td>يصف خطوات التنفيذ واحدة بعد الأخرى.</td>
</tr>
<tr>
<td>initial state</td>
<td>الحالة الابتدائية</td>
<td>الحالة عند بدء التطبيق قبل أي تغيير.</td>
</tr>
<tr>
<td>interface</td>
<td>واجهة</td>
<td>تعريف يحدد شكل كائن دون تنفيذه.</td>
</tr>
<tr>
<td>lifecycle</td>
<td>دورة الحياة</td>
<td>مراحل وجود الكائن من إنشائه حتى إزالته.</td>
</tr>
<tr>
<td>listener</td>
<td>مستمع</td>
<td>دالة تنتظر حدثًا لتستجيب له.</td>
</tr>
<tr>
<td>local state</td>
<td>الحالة المحلية</td>
<td>حالة يملكها جزء واحد من التطبيق.</td>
</tr>
<tr>
<td>method</td>
<td>دالة الصنف</td>
<td>دالة تنتمي إلى صنف أو كائن.</td>
</tr>
<tr>
<td>mutate</td>
<td>يعدّل القيمة نفسها</td>
<td>يغيّر القيمة الأصلية بدل إنشاء نسخة جديدة.</td>
</tr>
<tr>
<td>nested</td>
<td>متداخل</td>
<td>موجود داخل بنية أخرى من النوع نفسه.</td>
</tr>
<tr>
<td>normalized</td>
<td>مسطّحة البنية</td>
<td>بيانات مخزنة دون تداخل ومربوطة بمعرّفات.</td>
</tr>
<tr>
<td>object</td>
<td>كائن</td>
<td>مجموعة خصائص ودوال في وحدة واحدة.</td>
</tr>
<tr>
<td>optimistic update</td>
<td>تحديث متفائل</td>
<td>تحديث الواجهة فورًا قبل تأكيد الخادم للنجاح.</td>
</tr>
<tr>
<td>option</td>
<td>خيار</td>
<td>إعداد يغيّر سلوك أداة أو دالة.</td>
</tr>
<tr>
<td>parameter</td>
<td>معامل</td>
<td>اسم في تعريف الدالة يستقبل القيمة الممررة.</td>
</tr>
<tr>
<td>pessimistic update</td>
<td>تحديث متحفظ</td>
<td>تحديث الواجهة بعد تأكيد الخادم للنجاح.</td>
</tr>
<tr>
<td>property</td>
<td>خاصية</td>
<td>قيمة مسماة داخل كائن.</td>
</tr>
<tr>
<td>pure function</td>
<td>دالة نقية</td>
<td>دالة تُرجع النتيجة نفسها للمدخلات نفسها ولا تُحدث أثرًا جانبيًا.</td>
</tr>
<tr>
<td>reactive</td>
<td>تفاعلي</td>
<td>يستجيب تلقائيًا لتغيّر البيانات.</td>
</tr>
<tr>
<td>request</td>
<td>طلب</td>
<td>رسالة يرسلها العميل إلى الخادم.</td>
</tr>
<tr>
<td>response</td>
<td>استجابة</td>
<td>ما يردّ به الخادم على الطلب.</td>
</tr>
<tr>
<td>root state</td>
<td>حالة الـ root</td>
<td>الحالة الكاملة للتطبيق في أعلى المستوى.</td>
</tr>
<tr>
<td>rule</td>
<td>قاعدة</td>
<td>شرط تتحقق منه أداة مثل ESLint.</td>
</tr>
<tr>
<td>runtime</td>
<td>وقت التشغيل</td>
<td>المرحلة التي يعمل فيها البرنامج فعليًا.</td>
</tr>
<tr>
<td>server</td>
<td>الخادم</td>
<td>البرنامج الذي يستقبل الطلبات ويردّ عليها.</td>
</tr>
<tr>
<td>shared state</td>
<td>الحالة المشتركة</td>
<td>حالة يستخدمها عدة أجزاء من التطبيق.</td>
</tr>
<tr>
<td>state</td>
<td>الحالة</td>
<td>البيانات التي تصف التطبيق في لحظة معينة.</td>
</tr>
<tr>
<td>string</td>
<td>سلسلة نصية</td>
<td>قيمة تمثل نصًا.</td>
</tr>
<tr>
<td>strongly typed</td>
<td>محدد الأنواع</td>
<td>كل قيمة فيه لها نوع واضح تتحقق منه الأداة.</td>
</tr>
<tr>
<td>synchronous</td>
<td>متزامن</td>
<td>ينفَّذ خطوة بعد أخرى وينتظر كل خطوة.</td>
</tr>
<tr>
<td>type</td>
<td>نوع</td>
<td>يحدد ما تحمله القيمة، كنص أو رقم.</td>
</tr>
<tr>
<td>type inference</td>
<td>استنتاج الأنواع</td>
<td>استنتاج المترجم للنوع دون كتابته.</td>
</tr>
<tr>
<td>type safety</td>
<td>أمان الأنواع</td>
<td>منع أخطاء استخدام القيم بنوع خاطئ.</td>
</tr>
<tr>
<td>type-safe</td>
<td>آمن الأنواع</td>
<td>لا يسمح باستخدام قيمة بنوع خاطئ.</td>
</tr>
<tr>
<td>value</td>
<td>قيمة</td>
<td>البيانات التي يحملها متغير أو خاصية.</td>
</tr>
<tr>
<td>variable</td>
<td>متغير</td>
<td>اسم يحمل قيمة قابلة للتغيير.</td>
</tr>
</tbody></table>
`;export{t as default};
