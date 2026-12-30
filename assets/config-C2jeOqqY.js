const s=`---
undefined
---

<h1 id="instrumentation-options" data-id="instrumentation-options">خيارات الـ instrumentation</h1>
<p>عند استدعاء الـ instrumentation، يمكنك تمرير كائن (object) إعدادات اختياري. وكما ذُكر، فإن كل خاصية (property) في الكائن الذي تمرره اختيارية.</p><h2 id="configuration-object-properties" data-id="configuration-object-properties">خصائص كائن الإعدادات</h2>
<h3 id="maxage" data-id="maxage"><code>maxAge</code></h3>
<p>عدد (&gt;1) | <code>false</code>: أقصى عدد من الـ actions يُسمح بحفظه في شجرة السجل. تُحذف أقدم الـ actions عند الوصول إلى <code>maxAge</code>. وهذا الخيار مهم جدًا للأداء. القيمة الافتراضية <code>false</code> (بلا حد).</p><h3 id="logonly" data-id="logonly"><code>logOnly</code></h3>
<p>قيمة منطقية: تتصل بإضافة الـ Devtools في وضع التسجيل فقط. القيمة الافتراضية <code>false</code>، وهي تفعّل كل <a href="https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#features">ميزات</a> الإضافة.</p><h3 id="autopause" data-id="autopause"><code>autoPause</code></h3>
<p>قيمة منطقية: توقف تسجيل الـ actions وتغيّرات الحالة (state) عندما تكون نافذة الإضافة غير مفتوحة. القيمة الافتراضية <code>false</code>.</p><h3 id="name" data-id="name"><code>name</code></h3>
<p>سلسلة نصية (string): اسم النسخة الذي يظهر في صفحة الـ monitor. القيمة الافتراضية NgRx Store DevTools.</p><h3 id="monitor" data-id="monitor"><code>monitor</code></h3>
<p>دالة (function): إعداد دالة الـ monitor التي تريد ربطها.</p><h3 id="actionsanitizer" data-id="actionsanitizer"><code>actionSanitizer</code></h3>
<p>دالة (function): تأخذ كائن <code>action</code> ورقم المعرّف (id) وسيطين (arguments)، ويجب أن تُرجع كائن <code>action</code>.</p><h3 id="statesanitizer" data-id="statesanitizer"><code>stateSanitizer</code></h3>
<p>دالة (function): تأخذ كائن <code>state</code> والفهرس (index) وسيطين (arguments)، ويجب أن تُرجع كائن <code>state</code>.</p><h3 id="serialize" data-id="serialize"><code>serialize</code></h3>
<ul>
<li>الخيارات<ul>
<li><code>undefined</code>: يُستخدم <code>JSON.stringify</code> المعتاد لإرسال البيانات</li>
<li><code>false</code>: تُعالَج أيضًا المراجع الدائرية (circular references)</li>
<li><code>true</code>: تُعالَج أيضًا التواريخ والتعابير النمطية (regex) و<code>undefined</code> والأنواع الأولية (primitives) وكائنات (objects) الأخطاء والـ symbols والـ maps والـ sets والدوال (functions)</li>
<li>كائن: يحتوي على المفاتيح <code>date</code> و<code>regex</code> و<code>undefined</code> و<code>NaN</code> و<code>infinity</code> و<code>Error</code> و<code>Symbol</code> و<code>Map</code> و<code>Set</code> و<code>function</code>. يمكنك تحديد ما يجب تضمينه منها بضبطه على <code>true</code>. وفي مفتاح <code>function</code> يمكنك أيضًا تحديد دالة مخصصة تتولى الـ serialization.</li>
</ul>
</li>
</ul>
<p>لمزيد من التفاصيل، انظر <a href="https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#serialize" dir="ltr">Redux DevTools Serialize</a></p><h3 id="actionssafelist---actionsblocklist" data-id="actionssafelist---actionsblocklist"><code>actionsSafelist</code> / <code>actionsBlocklist</code></h3>
<p>مصفوفة (array) من السلاسل النصية (strings) بصيغة regex: أنواع الـ actions التي تُخفى أو تُعرض في الـ monitors، <a href="https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#actionsblacklist--actionswhitelist">مزيد من المعلومات هنا</a>.</p><h3 id="predicate" data-id="predicate"><code>predicate</code></h3>
<p>دالة (function): تُستدعى لكل action قبل الإرسال، وتأخذ الحالة (state) وكائن (object) الـ action، وتُرجع <code>true</code> إذا سمحت بإرسال البيانات الحالية إلى الـ monitor، <a href="https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#predicate">مزيد من المعلومات هنا</a>.</p><h3 id="actioncreators" data-id="actioncreators"><code>actionCreators</code></h3>
<p>مصفوفة (array) أو كائن (object) من الـ action creators تُتاح في الـ dispatcher الخاص بالإضافة، فيمكن عمل dispatch للـ actions يدويًا من الإضافة، <a href="https://github.com/reduxjs/redux-devtools/blob/main/extension/docs/API/Arguments.md#actioncreators">مزيد من المعلومات هنا</a>.</p><p>عند تمرير مصفوفة، تُدرج الـ creators في الـ dispatcher تحت نوع الـ action الخاص بها. وعند تمرير كائن (مثل action group أُنشئ بالدالة <code>createActionGroup</code>)، تُدرج الـ creators تحت مفاتيحها.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> bookRented</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  '[Books] Rent'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  props</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> bookReturned</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createAction</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  '[Books] Return'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  props</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">provideStoreDevtools</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // listed as '[Books] Rent' and '[Books] Return'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  actionCreators: [</span><span style="color:#FFB871;--shiki-light:#986801">bookRented</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">bookReturned</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">provideStoreDevtools</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // listed as 'rentBook' and 'returnBook'</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  actionCreators: { rentBook: </span><span style="color:#FFB871;--shiki-light:#986801">bookRented</span><span style="color:#ABB2BF;--shiki-light:#383A42">, returnBook: </span><span style="color:#FFB871;--shiki-light:#986801">bookReturned</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
<h3 id="connectinzone" data-id="connectinzone"><code>connectInZone</code></h3>
<p>قيمة منطقية: تحدد هذه الخاصية (property) ما إذا كان الاتصال بالإضافة يُنشأ داخل الـ zone الخاص بـ Angular أم لا. عندما تكون <code>false</code> يُنشأ الاتصال خارج الـ zone الخاص بـ Angular لتجنب دورات change detection غير الضرورية. القيمة الافتراضية <code>false</code>.</p><h3 id="features" data-id="features"><code>features</code></h3>
<p>كائن إعدادات (object): يحتوي على خصائص (properties) للميزات التي يمكن تفعيلها أو تعطيلها في إضافة المتصفح Redux DevTools. تُمرَّر هذه الخيارات إلى إضافة المتصفح كما هي حرفيًا. وبشكل افتراضي تكون كل الميزات مفعّلة. لمزيد من المعلومات زر <a href="https://github.com/zalmoxisus/redux-devtools-extension/blob/master/docs/API/Arguments.md#features">توثيق Redux DevTools</a></p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">features: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  pause: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// start/pause recording of dispatched actions</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  lock: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// lock/unlock dispatching actions and side effects</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  persist: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// persist states on page reloading</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  export</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// export history of actions in a file</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  import: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'custom'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// import history of actions from a file</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  jump: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// jump back and forth (time travelling)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  skip: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// skip (cancel) actions</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  reorder: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// drag and drop actions in the history list</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  dispatch: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// dispatch custom actions or action creators</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  test: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic"> // generate tests for the selected actions</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">},</span></span></code></pre>
<h2 id="example-object-as-provided-in-module-imports" data-id="example-object-as-provided-in-module-imports">مثال على الكائن عند تمريره في imports الخاصة بالـ module</h2>
<ngrx-code-example header="app.config.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> appConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ApplicationConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideStoreDevtools</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      maxAge: </span><span style="color:#FFB871;--shiki-light:#986801">25</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      logOnly: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      autoPause: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      features: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        pause: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        lock: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        persist: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="help">

<p>يتوفر مثال على إعداد <code>@ngrx/store-devtools</code> في التطبيقات القائمة على الـ modules عبر <a href="https://v17.ngrx.io/guide/store-devtools">الرابط التالي</a>.</p></ngrx-docs-alert>
`;export{s as default};
