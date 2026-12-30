const e=`---
undefined
---

<h1 id="why-use-ngrx-store-for-state-management?" data-id="why-use-ngrx-store-for-state-management?">لماذا نستخدم NgRx Store لإدارة الحالة؟</h1>
<p>يوفّر NgRx Store إدارة للحالة (state) لبناء تطبيقات قابلة للصيانة وصريحة، باستخدام حالة واحدة وactions للتعبير عن تغييرات الحالة. وفي الحالات التي لا تحتاج فيها إلى حل عام على مستوى التطبيق لإدارة الحالة، فكّر في استخدام <a href="guide/signals" dir="ltr">NgRx Signals</a> الذي يوفّر حلًا لإدارة الحالة المحلية.</p><h2 id="when-should-i-use-ngrx-store-for-state-management?" data-id="when-should-i-use-ngrx-store-for-state-management?">متى أستخدم NgRx Store لإدارة الحالة؟</h2>
<p>قد تستخدم NgRx تحديدًا عندما تبني تطبيقًا فيه تفاعلات كثيرة من المستخدمين ومصادر بيانات متعددة، أو عندما لا تكفي إدارة الحالة داخل الـ services.</p><p>ومن الإرشادات الجيدة التي قد تساعد في الإجابة عن السؤال «هل أحتاج إلى NgRx Store؟» مبدأ
<a href="https://youtu.be/omnwu_etHTY" target="_blank"><strong>SHARI</strong></a>:</p><ul>
<li><p><strong>S</strong>hared (مشتركة): حالة (state) يصل إليها كثير من الـ components والـ services.</p></li>
<li><p><strong>H</strong>ydrated (محمّلة): حالة تُحفظ وتُعاد تحميلها (rehydrate) من تخزين خارجي.</p></li>
<li><p><strong>A</strong>vailable (متاحة): حالة يجب أن تكون متاحة عند العودة إلى الـ routes.</p></li>
<li><p><strong>R</strong>etrieved (مجلوبة): حالة يجب جلبها بواسطة side effect.</p></li>
<li><p><strong>I</strong>mpacted (متأثرة): حالة تتأثر بـ actions من مصادر أخرى.</p></li>
</ul>
<p>لكن من المهم أيضًا إدراك أن استخدام NgRx Store له مقايضات. فهو لا يهدف إلى أن يكون أقصر طريقة أو أسرعها لكتابة الشيفرة، كما أنه يشجع على استخدام ملفات كثيرة.</p><p>ومن المهم كذلك مراعاة الأنماط (patterns) التي يطبقها NgRx Store. وسيفيدك كثيرًا فهم جيد لـ <a href="https://rxjs.dev" dir="ltr"><code>RxJS</code></a> ولـ <a href="https://redux.js.org/" dir="ltr"><code>Redux</code></a> قبل تعلّم استخدام NgRx Store ومكتبات إدارة الحالة الأخرى.</p><h2 id="key-concepts" data-id="key-concepts">المفاهيم الأساسية</h2>
<h3 id="type-safety" data-id="type-safety">أمان الأنواع</h3>
<p>يُعزَّز أمان الأنواع (type safety) في البنية كلها بالاعتماد على مصرّف TypeScript لضمان صحة البرنامج. وإضافةً إلى ذلك، فإن صرامة NgRx في أمان الأنواع واستخدامه للأنماط يساعدان على إنتاج شيفرة أعلى جودة.</p><h3 id="immutability-and-performance" data-id="immutability-and-performance">الـ Immutability والأداء</h3>
<p>يقوم <a href="guide/store" dir="ltr">Store</a> على بنية بيانات واحدة immutable، مما يجعل change detection مهمة سهلة نسبيًا باستخدام استراتيجية <a href="https://angular.dev/api/core/ChangeDetectionStrategy#OnPush" dir="ltr"><code>OnPush</code></a>. كما يوفّر NgRx Store واجهات (APIs) لإنشاء دوال (functions) selectors من نوع memoized تحسّن جلب البيانات من الحالة (state).</p><h3 id="encapsulation" data-id="encapsulation">التغليف</h3>
<p>باستخدام NgRx <a href="guide/effects" dir="ltr">Effects</a> و<a href="guide/store" dir="ltr">Store</a> يمكن عزل أي تفاعل مع موارد خارجية، من side effects مثل طلبات الشبكة أو web sockets، وكذلك أي منطق عمل، عن واجهة المستخدم. ويتيح هذا العزل components أنقى وأبسط، ويحافظ على مبدأ المسؤولية الواحدة.</p><h3 id="serializability" data-id="serializability">الـ Serializability</h3>
<p>يوفّر NgRx الـ serializability بتوحيد تغييرات الحالة (state) ومرورها عبر observables، ويضمن تخزين الحالة بطريقة يمكن التنبؤ بها. وهذا يتيح حفظ الحالة في تخزين خارجي مثل <code>localStorage</code>.</p><p>ويتيح هذا أيضًا فحص الـ actions وتنزيلها ورفعها وعمل dispatch لها، كل ذلك من <a href="guide/store-devtools" dir="ltr">Store Devtools</a>.</p><h3 id="testable" data-id="testable">قابلية الاختبار</h3>
<p>لأن <a href="guide/store" dir="ltr">Store</a> يستخدم دوال نقية (pure functions) لتغيير البيانات في الحالة (state) واختيارها منها، ويتيح عزل الـ side effects عن واجهة المستخدم، يصبح الاختبار مباشرًا جدًا.
كما يوفّر NgRx موارد اختبار مثل <code>provideMockStore</code> و<code>provideMockActions</code> لاختبارات معزولة وتجربة اختبار أفضل عمومًا.</p>`;export{e as default};
