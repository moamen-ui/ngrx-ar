# لماذا نستخدم NgRx Store لإدارة الحالة؟ {#why-use-ngrx-store-for-state-management?}

يوفّر NgRx Store إدارة للحالة (state) لبناء تطبيقات قابلة للصيانة وصريحة، باستخدام حالة واحدة وactions للتعبير عن تغييرات الحالة. وفي الحالات التي لا تحتاج فيها إلى حل عام على مستوى التطبيق لإدارة الحالة، فكّر في استخدام [NgRx Signals](guide/signals) الذي يوفّر حلًا لإدارة الحالة المحلية.

## متى أستخدم NgRx Store لإدارة الحالة؟ {#when-should-i-use-ngrx-store-for-state-management?}

قد تستخدم NgRx تحديدًا عندما تبني تطبيقًا فيه تفاعلات كثيرة من المستخدمين ومصادر بيانات متعددة، أو عندما لا تكفي إدارة الحالة داخل الـ services.

ومن الإرشادات الجيدة التي قد تساعد في الإجابة عن السؤال «هل أحتاج إلى NgRx Store؟» مبدأ
<a href="https://youtu.be/omnwu_etHTY" target="_blank">**SHARI**</a>:

- **S**hared (مشتركة): حالة (state) يصل إليها كثير من الـ components والـ services.

- **H**ydrated (محمّلة): حالة تُحفظ وتُعاد تحميلها (rehydrate) من تخزين خارجي.

- **A**vailable (متاحة): حالة يجب أن تكون متاحة عند العودة إلى الـ routes.

- **R**etrieved (مجلوبة): حالة يجب جلبها بواسطة side effect.

- **I**mpacted (متأثرة): حالة تتأثر بـ actions من مصادر أخرى.

لكن من المهم أيضًا إدراك أن استخدام NgRx Store له مقايضات. فهو لا يهدف إلى أن يكون أقصر طريقة أو أسرعها لكتابة الشيفرة، كما أنه يشجع على استخدام ملفات كثيرة.

ومن المهم كذلك مراعاة الأنماط (patterns) التي يطبقها NgRx Store. وسيفيدك كثيرًا فهم جيد لـ [`RxJS`](https://rxjs.dev) ولـ [`Redux`](https://redux.js.org/) قبل تعلّم استخدام NgRx Store ومكتبات إدارة الحالة الأخرى.

## المفاهيم الأساسية {#key-concepts}

### أمان الأنواع {#type-safety}

يُعزَّز أمان الأنواع (type safety) في البنية كلها بالاعتماد على مصرّف TypeScript لضمان صحة البرنامج. وإضافةً إلى ذلك، فإن صرامة NgRx في أمان الأنواع واستخدامه للأنماط يساعدان على إنتاج شيفرة أعلى جودة.

### الـ Immutability والأداء {#immutability-and-performance}

يقوم [Store](guide/store) على بنية بيانات واحدة immutable، مما يجعل change detection مهمة سهلة نسبيًا باستخدام استراتيجية [`OnPush`](https://angular.dev/api/core/ChangeDetectionStrategy#OnPush). كما يوفّر NgRx Store واجهات (APIs) لإنشاء دوال (functions) selectors من نوع memoized تحسّن جلب البيانات من الحالة (state).

### التغليف {#encapsulation}

باستخدام NgRx [Effects](guide/effects) و[Store](guide/store) يمكن عزل أي تفاعل مع موارد خارجية، من side effects مثل طلبات الشبكة أو web sockets، وكذلك أي منطق عمل، عن واجهة المستخدم. ويتيح هذا العزل components أنقى وأبسط، ويحافظ على مبدأ المسؤولية الواحدة.

### الـ Serializability {#serializability}

يوفّر NgRx الـ serializability بتوحيد تغييرات الحالة (state) ومرورها عبر observables، ويضمن تخزين الحالة بطريقة يمكن التنبؤ بها. وهذا يتيح حفظ الحالة في تخزين خارجي مثل `localStorage`.

ويتيح هذا أيضًا فحص الـ actions وتنزيلها ورفعها وعمل dispatch لها، كل ذلك من [Store Devtools](guide/store-devtools).

### قابلية الاختبار {#testable}

لأن [Store](guide/store) يستخدم دوال نقية (pure functions) لتغيير البيانات في الحالة (state) واختيارها منها، ويتيح عزل الـ side effects عن واجهة المستخدم، يصبح الاختبار مباشرًا جدًا.
كما يوفّر NgRx موارد اختبار مثل `provideMockStore` و`provideMockActions` لاختبارات معزولة وتجربة اختبار أفضل عمومًا.
