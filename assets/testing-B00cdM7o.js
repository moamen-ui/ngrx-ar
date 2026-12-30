const s=`---
undefined
---

<h1 id="testing" data-id="testing">الاختبار</h1>
<h2 id="test-helpers" data-id="test-helpers">دوال مساعدة للاختبار</h2>
<h3 id="providemockactions" data-id="providemockactions"><code>provideMockActions</code></h3>
<p>يعمل الـ effect subscribe في الـ observable <code>Actions</code> لتنفيذ الـ side effects.
توفّر <code>provideMockActions</code> provider وهميًا (mock) للـ observable <code>Actions</code> ليُعمل له subscribe، لكل اختبار على حدة.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideMockActions</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/effects/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">let</span><span style="color:#FFB871;--shiki-light:#986801"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> Observable</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Action</span><span style="color:#ABB2BF;--shiki-light:#383A42">>();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">TestBed.</span><span style="color:#E06C75;--shiki-light:#8A5C00">configureTestingModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideMockActions</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> actions$</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>ثم نُسند في حالات الاختبار المتغير (variable) <code>actions$</code> إلى stream من الـ actions.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// by creating an Observable</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Action One'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// or by using a marble diagram</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'--a-'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Action One'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> } });</span></span></code></pre>
</ngrx-code-example>

<h3 id="effects-with-parameters" data-id="effects-with-parameters">الـ effects ذات المعاملات</h3>
<p>في الـ effects المعتمدة على الوقت، مثل <code>debounceTime</code>، يجب أن نتمكن من استبدال الـ scheduler الافتراضي في RxJS بـ <code>TestScheduler</code> أثناء الاختبار.
لهذا ننشئ الـ effect على شكل دالة (function) لها معاملات (parameters). وبذلك يمكننا إعطاء الـ effect قيمًا افتراضية لمعاملاته، ثم استبدالها لاحقًا في حالات الاختبار.</p><p>وتتيح هذه الممارسة أيضًا إخفاء تفاصيل تنفيذ الـ effect.
ففي اختبار <code>debounceTime</code> يمكننا ضبط مدة الـ debounce على قيمة نتحكم فيها.</p><ngrx-code-example header="my.effects.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">search$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createEffect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // assign default values</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  debounce</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> 300</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  scheduler</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> asyncScheduler</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {}) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  this</span><span style="color:#ABB2BF;--shiki-light:#383A42">.actions$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    ofType</span><span style="color:#ABB2BF;--shiki-light:#383A42">(BookActions.search),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    debounceTime</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">debounce</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">scheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  )</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// override the default values</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">effects.</span><span style="color:#E06C75;--shiki-light:#8A5C00">search$</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  debounce: </span><span style="color:#FFB871;--shiki-light:#986801">30</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  scheduler: </span><span style="color:#E06C75;--shiki-light:#8A5C00">getTestScheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">(),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h2 id="testing-practices" data-id="testing-practices">ممارسات الاختبار</h2>
<h3 id="marble-diagrams" data-id="marble-diagrams">الـ marble diagrams</h3>
<p>يفيد اختبار الـ effects عبر الـ marble diagrams خاصةً عندما يكون الـ effect حساسًا للوقت أو عندما يتضمن سلوكًا كثيرًا.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// create an actions stream to represent a user that is typing</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a-b-'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  a: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Search Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'J'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  b: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Search Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Jes'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// mock the service to prevent an HTTP request to return an array of customers</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">customersServiceSpy.searchCustomers.and.</span><span style="color:#E06C75;--shiki-light:#8A5C00">returnValue</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  cold</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'--a|'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">] })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// expect the first action to debounce and not to dispatch</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// expect the second action to result in a SUCCESS action</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> expected</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-------a'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  a: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers API] Search Customers Success'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    customers: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  effects.</span><span style="color:#E06C75;--shiki-light:#8A5C00">searchCustomers$</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    debounce: </span><span style="color:#FFB871;--shiki-light:#986801">20</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    scheduler: </span><span style="color:#E06C75;--shiki-light:#8A5C00">getTestScheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">(),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBeObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">expected</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<h3 id="with-testscheduler" data-id="with-testscheduler">باستخدام <code>TestScheduler</code></h3>
<p>يمكن تشغيل اختبارات الـ marble باستخدام <a href="https://rxjs.dev/guide/testing/marble-testing"><code>TestScheduler</code> من RxJS</a>.</p><p>لاستخدام <code>TestScheduler</code> علينا أولًا إنشاء نسخة منه،
ويمكن ذلك داخل حالة الاختبار أو داخل كتلة <code>beforeEach</code>.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">TestScheduler</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'rxjs/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">let</span><span style="color:#FFB871;--shiki-light:#986801"> testScheduler</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> TestScheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">beforeEach</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  testScheduler</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> TestScheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">((actual, expected) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">actual</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toEqual</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">expected</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>يوفّر <code>TestScheduler</code> الدالة <code>run</code> التي تتوقع callback، وفيها نكتب اختبار الـ effect.
ويوفّر هذا الـ callback دوال مساعدة لمحاكاة (mock) الـ observable streams، ودوال مساعدة للتحقق من ناتج الـ stream.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// more info about the API can be found at https://rxjs.dev/guide/testing/marble-testing#api</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">testScheduler.</span><span style="color:#E06C75;--shiki-light:#8A5C00">run</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ cold, hot, expectObservable }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // use the \`hot\` and \`cold\` helper methods to create the action and service streams</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a : { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Get Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }});</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customersServiceSpy.getAllCustomers.and.</span><span style="color:#E06C75;--shiki-light:#8A5C00">returnValue</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">cold</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'--a|'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">] }));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // use the \`expectObservable\` helper method to assert if the output matches the expected output</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expectObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(effects.getAll$).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'---c'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    c: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers API] Get Customers Success'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      customers: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>باستخدام <code>TestScheduler</code> يمكننا أيضًا اختبار الـ effects المعتمدة على scheduler.
فبدل إنشاء الـ effect على شكل دالة لاستبدال خصائصه في حالات الاختبار، كما في <a href="#effects-with-parameters">الـ effects ذات المعاملات</a>، يمكننا إعادة كتابة حالة الاختبار باستخدام <code>TestScheduler</code>.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">testScheduler.</span><span style="color:#E06C75;--shiki-light:#8A5C00">run</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ cold, hot, expectObservable }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // create an actions stream to represent a user that is typing</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a-b-'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    a: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Search Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'J'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    b: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Search Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Jes'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  })</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // mock the service to prevent an HTTP request to return an array of customers</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  customersServiceSpy.searchCustomers.and.</span><span style="color:#E06C75;--shiki-light:#8A5C00">returnValue</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    cold</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'--a|'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">] })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // the \`300ms\` is the set debounce time</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // the \`5ms\` represents the time for the actions stream and the service to return a value</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expectObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(effects.searchCustomers).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'300ms 5ms c'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    c: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers API] Search Customers Success'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      customers: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="with-observables" data-id="with-observables">باستخدام الـ observables</h3>
<p>لاختبار الـ effects البسيطة، قد يكون إنشاء observable أسهل من استخدام marble diagram.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// create an actions stream and immediately dispatch a GET action</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Get Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// mock the service to prevent an HTTP request</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">customersServiceSpy.getAllCustomers.and.</span><span style="color:#E06C75;--shiki-light:#8A5C00">returnValue</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">of</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">]));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// subscribe to the Effect stream and verify it dispatches a SUCCESS action</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">effects.getAll$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(action </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toEqual</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers API] Get Customers Success'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    customers: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  done</span><span style="color:#ABB2BF;--shiki-light:#383A42">();</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="with-replaysubject" data-id="with-replaysubject">باستخدام <code>ReplaySubject</code></h3>
<p>يمكن أيضًا استخدام <code>ReplaySubject</code> كبديل.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// create a ReplaySubject</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> ReplaySubject</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// mock the service to prevent an HTTP request</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">customersServiceSpy.getAllCustomers.and.</span><span style="color:#E06C75;--shiki-light:#8A5C00">returnValue</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">of</span><span style="color:#ABB2BF;--shiki-light:#383A42">([</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">]));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// dispatch the GET action</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ReplaySubject</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">next</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Get Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// subscribe to the Effect stream and verify it dispatches a SUCCESS action</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">effects.getAll$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(action </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toEqual</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers API] Get Customers Success'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    customers: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  done</span><span style="color:#ABB2BF;--shiki-light:#383A42">();</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h2 id="examples" data-id="examples">أمثلة</h2>
<h3 id="a-non-dispatching-effect" data-id="a-non-dispatching-effect">الـ effect الذي لا يعمل dispatch</h3>
<p>لم نرَ حتى الآن إلا effects تعمل dispatch لـ action، وتحققنا من الـ action الذي عُمل له dispatch.
أما الـ effect الذي لا يعمل dispatch لـ action، فلا يمكننا التحقق من الـ stream الخاص به.
لكن يمكننا التحقق من أن الـ side effect قد استُدعي.</p><p>ومثال على ذلك التحقق من أننا ننتقل إلى الصفحة الصحيحة.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should navigate to the customers detail page'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Customer Selected'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Bob'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // create a spy to verify the navigation will be called</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  spyOn</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">router</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">'navigateByUrl'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // subscribe to execute the Effect</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  effects.selectCustomer$.</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // verify the navigation has been called</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(router.navigateByUrl).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toHaveBeenCalledWith</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'customers/bob'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="effect-that-uses-state" data-id="effect-that-uses-state">الـ effect الذي يستخدم الحالة</h3>
<p>استفد من <a href="guide/store/testing#using-a-mock-store" dir="ltr"><code>MockStore</code></a> و<a href="guide/store/testing#using-mock-selectors" dir="ltr"><code>MockSelectors</code></a> لاختبار الـ effects التي تختار الـ slices من الحالة (state).</p><p>ومثال على ذلك ألا نجلب entity (العميل في هذه الحالة) إذا كان موجودًا بالفعل في حالة الـ store.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">let</span><span style="color:#FFB871;--shiki-light:#986801"> actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Action</span><span style="color:#ABB2BF;--shiki-light:#383A42">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">TestBed.</span><span style="color:#E06C75;--shiki-light:#8A5C00">configureTestingModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    CustomersEffects</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideMockActions</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> actions$</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // mock the Store and the selectors that are used within the Effect</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    provideMockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      selectors: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">          selector: </span><span style="color:#FFB871;--shiki-light:#986801">selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">          value: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">            Bob: { name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Bob'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">          },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">effects</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> TestBed.</span><span style="color:#E06C75;--shiki-light:#8A5C00">inject</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">CustomersEffects</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span><span style="color:#FFB871;--shiki-light:#986801">CustomersEffects</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should not fetch if the user is already in the store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  actions$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a--'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    a: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Search Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Bob'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // there is no output, because Bob is already in the Store state</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> expected</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'----'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(effects.getByName$).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBeObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">expected</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="setup-without-testbed" data-id="setup-without-testbed">الإعداد دون <code>TestBed</code></h3>
<p>بدل استخدام <code>TestBed</code> من Angular، يمكننا إنشاء نسخة من صنف (class) الـ effect.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should get customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // instead of using \`provideMockActions\`,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // define the actions stream by creating a new \`Actions\` instance</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> actions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> Actions</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a--'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      a: { type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers Page] Get Customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // create the effect</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> effects</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> CustomersEffects</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">actions</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">customersServiceSpy</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> expected</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a--'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    a: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Customers API] Get Customers Success'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      customers: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // expect remains the same</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(effects.getAll$).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBeObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">expected</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span></code></pre>
</ngrx-code-example>

<p>وللـ effect الذي يتفاعل مع الـ store، استخدم <code>createMockStore</code> لإنشاء نسخة جديدة من <code>MockStore</code>.</p><ngrx-code-example header="my.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should get customers'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // create the store, and provide selectors.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createMockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    selectors: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      { selector: </span><span style="color:#FFB871;--shiki-light:#986801">selectCustomers</span><span style="color:#ABB2BF;--shiki-light:#383A42">, value: { Bob: { name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Bob'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> } } },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // instead of using \`provideMockActions\`,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // define the actions stream by creating a new \`Actions\` instance</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> actions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> Actions</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'-a--'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      a: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        type: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'[Search Customers Page] Get Customer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Bob'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // create the effect</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> effects</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> CustomersEffects</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Store</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    actions</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    customersServiceSpy</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // there is no output, because Bob is already in the Store state</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> expected</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> hot</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'----'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(effects.getByName$).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBeObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">expected</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="functional-effects" data-id="functional-effects">الـ functional effects</h3>
<p>يمكن اختبار الـ functional effects مثل أي دالة (function) أخرى. وإذا حقنّا كل الـ dependencies وسائط (arguments) لدالة الـ effect، فلا حاجة إلى <code>TestBed</code> لمحاكاة الـ dependencies. بل يمكننا تمرير نسخ وهمية وسائطَ إدخال للـ functional effect.</p><ngrx-code-example header="actors.effects.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">of</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'rxjs'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">loadActors</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './actors.effects'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ActorsService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './actors.service'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">actorsMock</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './actors.mock'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ActorsPageActions</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './actors-page.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ActorsApiActions</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './actors-api.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'loads actors successfully'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, (done) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> actorsServiceMock</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    getAll</span><span style="color:#ABB2BF;--shiki-light:#383A42">: () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">actorsMock</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  } </span><span style="color:#FFACE6;--shiki-light:#A626A4">as</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ActorsService</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> actionsMock$</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> of</span><span style="color:#ABB2BF;--shiki-light:#383A42">(ActorsPageActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">opened</span><span style="color:#ABB2BF;--shiki-light:#383A42">());</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  loadActors</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">actionsMock$</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">actorsServiceMock</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">((action) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">action</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toEqual</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      ActorsApiActions.</span><span style="color:#E06C75;--shiki-light:#8A5C00">actorsLoadedSuccess</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ actors: </span><span style="color:#FFB871;--shiki-light:#986801">actorsMock</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    done</span><span style="color:#ABB2BF;--shiki-light:#383A42">();</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="help">

<p>يمكنك الاطلاع على تنفيذ الـ effect المسمّى <code>loadActors</code> <a href="guide/effects#functional-effects">هنا</a>.</p></ngrx-docs-alert>
`;export{s as default};
