const s=`---
undefined
---

<h1 id="actions" data-id="actions">الـ actions</h1>
<p>الـ actions من اللبنات الأساسية في NgRx. فهي تعبّر عن <em>أحداث (events) فريدة</em> تقع في أنحاء تطبيقك. من تفاعل المستخدم مع الصفحة، إلى التفاعل الخارجي عبر طلبات الشبكة، إلى التفاعل المباشر مع device APIs، تُوصف هذه الأحداث وغيرها بواسطة الـ actions.</p><h2 id="introduction" data-id="introduction">مقدمة</h2>
<p>تُستخدم الـ actions في مجالات كثيرة من NgRx، فهي مدخلات ومخرجات للعديد من الأنظمة فيه. وهي تساعدك على فهم كيفية معالجة الأحداث (events) في تطبيقك. يقدّم هذا الدليل قواعد عامة وأمثلة لكتابة الـ actions في تطبيقك.</p><h2 id="the-action-interface" data-id="the-action-interface">واجهة Action</h2>
<p>يتكوّن <code>Action</code> في NgRx من واجهة (interface) بسيطة:</p><ngrx-code-example header="Action Interface">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Action</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  type</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<p>للواجهة خاصية (property) واحدة فقط هي <code>type</code>، وتُمثَّل بسلسلة نصية (string). تُستخدم الخاصية <code>type</code> لوصف الـ action الذي ستعمل له dispatch في تطبيقك. وتأتي قيمة هذه الخاصية بصيغة <code>[Source] Event</code>، وتُستخدم لتوضيح فئة الـ action والمكان الذي جاء منه الـ dispatch. وتضيف خصائص إلى الـ action لتوفير سياق إضافي أو metadata له.</p><p>فيما يلي أمثلة على actions مكتوبة ككائنات (objects) JavaScript عادية (POJOs):</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">{</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  "type"</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#98C379;--shiki-light:#2F7D2E">"[Auth API] Login Success"</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<p>يصف هذا الـ action حدثًا (event) يُطلَق عند نجاح المصادقة بعد التفاعل مع API في الـ backend.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">{</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  type: '[Login Page] Login',</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  username: string;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  password: string;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<p>يصف هذا الـ action حدثًا يُطلَق عندما ينقر المستخدم زر تسجيل الدخول في صفحة تسجيل الدخول لمحاولة مصادقته. ويُعرَّف اسم المستخدم وكلمة المرور كـ metadata إضافي يأتي من صفحة تسجيل الدخول.</p><h2 id="writing-actions" data-id="writing-actions">كتابة الـ actions</h2>
<p>هناك بضع قواعد لكتابة actions جيدة في تطبيقك.</p><ul>
<li>مسبقًا: اكتب الـ actions قبل تطوير الميزات، لتفهم الميزة التي تُنفَّذ وتكوّن معرفة مشتركة بها.</li>
<li>التقسيم: صنّف الـ actions بحسب مصدر الحدث (event).</li>
<li>الكثرة: كتابة الـ actions قليلة التكلفة، وكلما كتبت منها أكثر عبّرت عن التدفقات في تطبيقك بصورة أفضل.</li>
<li>الاعتماد على الأحداث: التقط <em>الأحداث</em> <strong>لا</strong> <em>الأوامر</em>، لأنك تفصل بين وصف الحدث ومعالجته.</li>
<li>الوصفية: قدّم سياقًا مخصصًا لحدث فريد مع معلومات أكثر تفصيلًا، يمكنك الاستفادة منها في تصحيح الأخطاء باستخدام أدوات المطوّر.</li>
</ul>
<p>اتباع هذه الإرشادات يساعدك على تتبّع كيفية تدفق هذه الـ actions في تطبيقك.</p><p>لنلقِ نظرة على مثال لـ action يبدأ طلب (request) تسجيل الدخول.</p><ngrx-code-example header="login-page.actions.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createAction</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">props</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> login</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  '[Login Page] Login'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  props</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ username</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">; password</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<p>تُرجع الدالة <code>createAction</code> دالة (function) تُرجع عند استدعائها كائنًا (object) له شكل الواجهة (interface) <code>Action</code>. وتُستخدم الدالة <code>props</code> لتعريف أي metadata إضافي يلزم لمعالجة الـ action. وتوفّر الـ action creators طريقة متسقة وآمنة الأنواع (type-safe) لبناء الـ action الذي ستعمل له dispatch.</p><p>استخدم الـ action creator لإرجاع <code>Action</code> عند الـ dispatch.</p><ngrx-code-example header="login-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">onSubmit</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">username</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#FFB871;--shiki-light:#986801">string</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">password</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#FFB871;--shiki-light:#986801">string</span><span style="color:#ABB2BF;--shiki-light:#383A42">) {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">login</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ username: </span><span style="color:#FFB871;--shiki-light:#986801">username</span><span style="color:#ABB2BF;--shiki-light:#383A42">, password: </span><span style="color:#FFB871;--shiki-light:#986801">password</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }));</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span></code></pre>
</ngrx-code-example>

<p>يستقبل الـ action creator المسمّى <code>login</code> كائنًا يحتوي على <code>username</code> و<code>password</code>، ويُرجع كائن JavaScript عاديًا فيه خاصية <code>type</code> قيمتها <code>[Login Page] Login</code>، مع <code>username</code> و<code>password</code> كخاصيتين (properties) إضافيتين.</p><p>يحمل الـ action المُرجَع سياقًا دقيقًا جدًا عن مصدره والحدث الذي وقع.</p><ul>
<li>تُحدَّد فئة الـ action داخل الأقواس المربعة <code>[]</code>.</li>
<li>تُستخدم الفئة لتجميع الـ actions الخاصة بمجال معين، سواء كان صفحة component أو API في الـ backend أو API في المتصفح.</li>
<li>يصف النص <code>Login</code> الذي يلي الفئة الحدث الذي وقع بهذا الـ action. وفي هذه الحالة نقر المستخدم زر تسجيل الدخول في صفحة تسجيل الدخول لمحاولة المصادقة باسم المستخدم وكلمة المرور.</li>
</ul>
<ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> يمكنك أيضًا كتابة الـ actions باستخدام action creators قائمة على الأصناف (classes)، وهي الطريقة التي كانت معتمدة قبل ظهور الـ action creators في NgRx. وإذا كنت تبحث عن أمثلة لـ action creators من هذا النوع، فزر التوثيق الخاص بـ <a href="https://v7.ngrx.io/guide/store/actions">الإصدارات 7.x وما قبلها</a>.</p></ngrx-docs-alert>

<h2 id="dispatching-actions-on-signal-changes" data-id="dispatching-actions-on-signal-changes">عمل dispatch للـ actions عند تغيّر الـ signals</h2>
<p>يمكنك أيضًا عمل dispatch لدوال (functions) تُرجع actions، وتُشتق قيم خصائصها (properties) من الـ signals:</p><ngrx-code-example header="book.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BookComponent {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  bookId </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> input.</span><span style="color:#E06C75;--shiki-light:#8A5C00">required</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">number</span><span style="color:#FFDCBE;--shiki-light:#016A97">>();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadBook</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ id: </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">bookId</span><span style="color:#FFDCBE;--shiki-light:#016A97">() })));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>يُنفَّذ <code>dispatch</code> في البداية وفي كل مرة تتغيّر فيها <code>bookId</code>. وإذا استُدعي <code>dispatch</code> داخل injection context، فإن الـ signal يُتتبَّع حتى يُدمَّر الـ injection context. وفي المثال أعلاه يحدث ذلك عند تدمير <code>BookComponent</code>.</p><p>وعند استدعاء <code>dispatch</code> خارج injection context الخاص بالـ component، يُتتبَّع الـ signal على مستوى التطبيق طوال دورة حياته (lifecycle). ولضمان التنظيف الصحيح في هذه الحالة، مرّر الـ injector الخاص بالـ component إلى <code>dispatch</code>:</p><ngrx-code-example header="book.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BookComponent {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  bookId </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> input.</span><span style="color:#E06C75;--shiki-light:#8A5C00">required</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">number</span><span style="color:#FFDCBE;--shiki-light:#016A97">>();</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  injector </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">Injector</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  store </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // runs outside the injection context</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> loadBook</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ id: </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">bookId</span><span style="color:#FFDCBE;--shiki-light:#016A97">() }), {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      injector: </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.injector,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>عند تمرير دالة إلى <code>dispatch</code>، يُرجع الاستدعاء <code>EffectRef</code>. وللتنظيف اليدوي، استدعِ <code>destroy</code> على الـ <code>EffectRef</code>:</p><ngrx-code-example header="book.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BookComponent {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  bookId </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> input.</span><span style="color:#E06C75;--shiki-light:#8A5C00">required</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#FFB871;--shiki-light:#986801">number</span><span style="color:#FFDCBE;--shiki-light:#016A97">>();</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  loadBookEffectRef</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EffectRef</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#FFDCBE;--shiki-light:#016A97"> undefined;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  store </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">Store</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // uses the injection context of Store, i.e. root injector</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.loadBookEffectRef </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">dispatch</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      loadBook</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ id: </span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">bookId</span><span style="color:#FFDCBE;--shiki-light:#016A97">() })</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnDestroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    if</span><span style="color:#FFDCBE;--shiki-light:#016A97"> (</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.loadBookEffectRef) {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">      // destroys the effect</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.loadBookEffectRef.</span><span style="color:#E06C75;--shiki-light:#8A5C00">destroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">();</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="next-steps" data-id="next-steps">الخطوات التالية</h2>
<p>مسؤولية الـ actions الوحيدة هي التعبير عن الأحداث (events) والنوايا الفريدة. تعرّف على كيفية معالجتها في الأدلة أدناه.</p><ul>
<li><a href="guide/store/reducers">الـ reducers</a></li>
<li><a href="guide/effects">الـ effects</a></li>
</ul>
`;export{s as default};
