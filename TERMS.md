# Arabic NgRx docs: rules and terms

Simple, clear Modern Standard Arabic for developers: sentence by sentence, but not word for word. Nothing left out, nothing added. Speak to the reader as «استخدم»، «أنشئ»، «يمكنك».

## The three kinds of words

**1. Technical terms stay in English**, with the Arabic article and no Arabic translation or brackets: «الـ store»، «كل reducer»، «من الـ selectors»، «للـ component».

- NgRx: store, action, action creator, action group, reducer, meta-reducer, effect, selector, props, payload, feature, feature state, state slice, entity, entities, adapter, entity collection, dispatcher, updater, devtools, runtime checks, view model, SignalStore, SignalState
- Angular: component, service, template, directive, pipe, module, decorator, metadata, signal, computed, resource, injector, provider, dependency injection, injection context, router, route, guard, resolver, lifecycle hook, change detection, standalone, lazy loading, schematic
- RxJS and general: observable, stream, operator, callback, hook, side effect, plugin, package, cache, generic, boilerplate, memoized, memoization, mock, marble, root, container component, debounce, eager, lazy, strict mode, dispatch, subscribe, subscription, unsubscribe, immutable, immutability, serializable, serialization, migration, dependency, dependencies, projector, factory, injectable, injection token, memoized value, API, backend, IDE, CLI

Plurals stay in English too: «الـ actions»، «الـ reducers»، «عدة effects». Verbs around them are Arabic.

`dispatch` and `subscribe` as verbs: «يعمل dispatch للـ action»، «اعمل dispatch لـ action جديد»، «يعمل الـ component subscribe في الـ store»، «يلغي الـ subscription» (unsubscribe). For the English passive name who does it, or use the noun: "when an action is dispatched" «عند عمل dispatch لـ action»، "the dispatched action" «الـ action الذي عُمل له dispatch»، "every dispatched action" «كل action بعد الـ dispatch». Never «يرسل»، «إرسال»، «يشترك»، «اشتراك» for them; «يرسل» is right for a request to a server ("send").

`immutable`: «بطريقة immutable»، «كائن immutable»; `serializable`: «الحالة يجب أن تكون serializable»; `migration`: «الـ migration»، "V20 migration guide" «دليل الـ migration إلى V20» (the verb "migrate" is «ينتقل إلى»); `dependency`: «الـ dependency»، «الـ dependencies».

The Arabic equivalents of these words stand only on the page «المصطلحات» (`guide/glossary`).

**2. General programming words are Arabic, with the English in brackets at the first use in each section** (a section is the text under one heading); after that Arabic alone in the same section. Every heading starts a new section, also `###` and `####`. Directly before a name in code («الدالة `on`») the brackets may be left out; they then go on the next use without a name. No brackets in headings, table cells that repeat a word, or a word the page explains in the same sentence.

| English | Arabic |
|---|---|
| state; initial / global / local / shared / derived state | الحالة (state)؛ الحالة الابتدائية / العامة / المحلية / المشتركة / المشتقة |
| function; pure function | دالة، دوال (function)؛ دالة نقية (pure function) |
| class; interface; type | صنف، أصناف (class)؛ واجهة، واجهات (interface)؛ نوع، أنواع (type) |
| method | دالة الصنف، دوال الصنف (method): only for a method of a class or object, and only where the sentence needs the word. It is heavy, so avoid it: name the method in code («استدعِ `dispatch`»، «يُرجع `select`…»، «عند استدعاء `destroy`») or rephrase. When the English says "method" for a plain function (`props`, `provideStore`), write الدالة |
| argument; parameter | وسيط، وسائط (argument)؛ معامل، معاملات (parameter) |
| object; property; array; collection | كائن (object)؛ خاصية (property)؛ مصفوفة (array)؛ مجموعة (collection) |
| variable; constant; string; value | متغير (variable)؛ ثابت (constant)؛ سلسلة نصية (string)؛ قيمة |
| event; event handler; listener | حدث، أحداث (event)؛ معالج الحدث (event handler)؛ مستمع (listener) |
| mutate | يعدّل القيمة نفسها (mutate) |
| optimistic / pessimistic update | تحديث متفائل (optimistic) / متحفظ (pessimistic) |
| lifecycle; runtime; compile time | دورة الحياة (lifecycle)؛ وقت التشغيل (runtime)؛ وقت التصريف (compile time) |
| root state | حالة (state) الـ root |
| request; response; server; client | طلب (request)؛ استجابة (response)؛ الخادم (server)؛ العميل (client) |
| asynchronous; synchronous; concurrent | غير متزامن (asynchronous)؛ متزامن (synchronous)؛ في الوقت نفسه (concurrent) |
| breaking change; deprecated | تغيير كاسر (breaking change)؛ مهمل (deprecated) |
| reactive; declarative; imperative | تفاعلي (reactive)؛ تصريحي (declarative)؛ أمري (imperative) |
| normalized; nested | مسطّحة البنية (normalized)؛ متداخل (nested) |
| type inference; type safety, strongly typed | استنتاج الأنواع (type inference)؛ أمان الأنواع (type safety)، آمن الأنواع (type-safe)، محدد الأنواع (strongly typed) |
| rule (ESLint); command; option; flag | قاعدة؛ أمر؛ خيار؛ خيار سطر الأوامر (flag) |

**3. Ordinary words are Arabic without brackets:** state management إدارة الحالة، application تطبيق، library مكتبة، example مثال، file ملف، folder مجلد، code الشيفرة، test اختبار، error خطأ، default الافتراضي، configuration الإعدادات، configure يضبط، register يسجّل، performance الأداء، feature (of a product) ميزة، instance نسخة، return يُرجع، throw يرمي، reset إعادة ضبط، release تحرير، inject يحقن (the verb; the term dependency injection stays English)، declare يصرّح عن، enable / disable تفعيل / تعطيل، custom مخصص، production / development بيئة الإنتاج / التطوير، debugging تصحيح الأخطاء، side by side with "key" مفتاح، documentation التوثيق، guide الدليل، recipe وصفة.

A word in none of the lists: if developers normally say it in English, leave it in English.

## Fixed texts

| English | Arabic |
|---|---|
| Installation; Getting Started; Introduction; Overview | التثبيت؛ البدء؛ مقدمة؛ نظرة عامة |
| Key Concepts; Usage; Examples; Options; Command | المفاهيم الأساسية؛ الاستخدام؛ أمثلة؛ الخيارات؛ الأمر |
| Installing with `ng add`; Optional `ng add` flags; Manual Installation | التثبيت بالأمر `ng add`؛ خيارات `ng add` الإضافية؛ التثبيت اليدوي |
| Rule Details; Rule Config; Further reading | تفاصيل القاعدة؛ إعداد القاعدة؛ للاستزادة |
| Examples of **incorrect** / **correct** code for this rule: | أمثلة على شيفرة **غير صحيحة** / **صحيحة** حسب هذه القاعدة: |
| Dependencies; Angular CLI update; Breaking changes; Deprecations | الـ dependencies؛ التحديث بـ Angular CLI؛ التغييرات الكاسرة؛ العناصر المهملة |
| BEFORE; AFTER; OR | قبل؛ بعد؛ أو |
| Note; Important; Warning; Tip; For more information, see | ملاحظة؛ مهم؛ تحذير؛ نصيحة؛ للمزيد، انظر |
| Testing; Setup; Next Steps; Recipes; Advanced; Architecture | الاختبار؛ الإعداد؛ الخطوات التالية؛ وصفات؛ مواضيع متقدمة؛ البنية |

Package and product names stay English without «الـ»: NgRx, Angular, Store, Effects, Entity, Data, Component Store, Router Store, Store Devtools, Signals, Operators, Schematics, ESLint Plugin (the package), RxJS, TypeScript, Redux DevTools. Do not confuse the package with the term: «توفّر مكتبة Component» is the package, «الـ component» is an Angular component.

## One wording on all pages

| English | Always |
|---|---|
| SignalStore, SignalState, ComponentStore (names) | without «الـ», masculine: «يوفّر SignalStore…»، «نسخة SignalStore»؛ plural «عدة SignalStores» |
| the service / plugin / selector … called X | «الـ service المسمّى `Events`», masculine, with shadda |
| feature of a SignalStore (`withEntities`, `withReducer`) | الـ feature، الـ features: «الـ feature المسمّى `withReducer`»، «الـ features المخصصة». «ميزة» only for a feature of a product |
| filter | يصفّي، تصفية (not ترشيح) |
| flag that is not a command-line flag | الخاصية or الخيار (not راية) |
| API, APIs; user interface | الـ API، الـ APIs (never واجهة)؛ واجهة المستخدم, without brackets |
| dictionary; compiler; transaction; snapshot | قاموس (dictionary)؛ المصرّف (compiler)؛ معاملة (transaction)؛ لقطة (snapshot) |
| race conditions; rehydrate; replay | حالات التسابق (race conditions)؛ إعادة تحميل (rehydrate)؛ إعادة تشغيل (replay) |
| reactive method; scoped events | دالة تفاعلية (reactive method)؛ الأحداث ذات النطاق (scoped events) |
| helper function | دالة مساعدة، دوال مساعدة |
| unit test; integration test | اختبار الوحدة (unit test)؛ اختبار التكامل (integration test) |
| case reducer, event creator, event bus, state updater, serializer, serializability, instrumentation, facade, alias, domain model, spy | English |
| Tutorial; Included features | الدرس التطبيقي؛ الميزات المتضمنة |
| rule pages: Type, Fixable, Suggestion, Requires type checking, Configurable | النوع؛ قابلة للإصلاح التلقائي؛ تقدّم اقتراحات؛ تتطلب فحص الأنواع؛ قابلة للضبط |
| their values: problem, suggestion, Yes, No | مشكلة؛ اقتراح؛ نعم؛ لا |

## Writing

- Western digits. Arabic punctuation (، ؛ ؟). Prose quotes «…». Tanween before the alif: «تلقائيًا».
- «الـ» and the English word have a space between them: «الـ store»، «بالـ store»، «للـ store». Without an article: «لـ Angular»، «بـ RxJS».
- English terms are masculine (الـ store يحتفظ، الـ reducer يُرجع); their plurals take the feminine singular (الـ actions تصف). «مكتبة»، «حالة» and other Arabic words keep their own gender.
- A sentence or heading should not begin with inline code or an English word when an Arabic word can come first: «يوفّر NgRx…», «الدالة `on`…».
- No direction marks, no «تم + مصدر» chains (write the verb), no English comma after an Arabic word.

## Marks of the kit

- Exactly as in English: lines `⟦CODE 1⟧`, inline `code`, link targets, HTML and component tags with their attributes, table shape, number of list items and paragraphs.
- Translated: link texts, headings, table texts, and the attributes `alt`, `title`, `aria-label`. `header="…"` of a code example stays (it is a file name).
- Do not write heading ids (`{#…}`): the kit adds the English ones, so links keep working.
- Code comments stay English, as in the source.
- `python3 tools/translate.py check <page>` must be clean. Its `hint` lines show first uses in a section that may lack their brackets: look at each one, correct it when it is right; a wrong hint may stay.

## Decided by the owner (2026-12-30)

English only: dispatch, subscribe, subscription, immutable, immutability, serializable, serialization, migration, dependency. «دالة الصنف (method)» stays. The words he left as they were: package, stream, cache, plugin, generic, metadata, module, memoized, boilerplate, mock (English); breaking change, normalized, lifecycle, optimistic / pessimistic (Arabic with the English in brackets).
