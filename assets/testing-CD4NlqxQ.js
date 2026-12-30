const s=`---
undefined
---

<h1 id="testing" data-id="testing">الاختبار</h1>
<h3 id="using-a-mock-store" data-id="using-a-mock-store">استخدام Mock Store</h3>
<p>تسجّل الدالة (function) <code>provideMockStore()</code> providers تتيح لك عمل mock للـ <code>Store</code> عند اختبار وظائف لها dependency على <code>Store</code> دون إعداد reducers.
ويمكنك بسهولة كتابة اختبارات تتحقق من السلوك المقابل للقطة (snapshot) معينة من الحالة (state).</p><ngrx-docs-alert type="help">

<p><strong>ملاحظة:</strong> كل الـ actions التي يُعمل لها dispatch لا تؤثر في الحالة، لكن يمكنك رؤيتها في الـ stream المسمّى <code>scannedActions$</code>.</p></ngrx-docs-alert>

<p>الاستخدام:</p><ngrx-code-example header="auth.guard.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">TestBed</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideMockStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">MockStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">TestScheduler</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'rxjs/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">AuthGuard</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../guards/auth.guard'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">describe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Auth Guard'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  let</span><span style="color:#FFB871;--shiki-light:#986801"> guard</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> AuthGuard</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  let</span><span style="color:#FFB871;--shiki-light:#986801"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  let</span><span style="color:#FFB871;--shiki-light:#986801"> testScheduler</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> TestScheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { loggedIn: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  beforeEach</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    testScheduler</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFACE6;--shiki-light:#A626A4"> new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> TestScheduler</span><span style="color:#ABB2BF;--shiki-light:#383A42">((actual, expected) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      expect</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">actual</span><span style="color:#ABB2BF;--shiki-light:#383A42">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toEqual</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">expected</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    TestBed.</span><span style="color:#E06C75;--shiki-light:#8A5C00">configureTestingModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">        // any modules needed</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      providers: [</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">        AuthGuard</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        provideMockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }),</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">        // other providers</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> TestBed.</span><span style="color:#E06C75;--shiki-light:#8A5C00">inject</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">MockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    guard</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> TestBed.</span><span style="color:#E06C75;--shiki-light:#8A5C00">inject</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">AuthGuard</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should return false if the user state is not logged in'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    testScheduler.</span><span style="color:#E06C75;--shiki-light:#8A5C00">run</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ expectObservable }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      expectObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(guard.</span><span style="color:#E06C75;--shiki-light:#8A5C00">canActivate</span><span style="color:#ABB2BF;--shiki-light:#383A42">()).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'(a|)'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  it</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'should return true if the user state is logged in'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ loggedIn: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    testScheduler.</span><span style="color:#E06C75;--shiki-light:#8A5C00">run</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ expectObservable }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">      expectObservable</span><span style="color:#ABB2BF;--shiki-light:#383A42">(guard.</span><span style="color:#E06C75;--shiki-light:#8A5C00">canActivate</span><span style="color:#ABB2BF;--shiki-light:#383A42">()).</span><span style="color:#E06C75;--shiki-light:#8A5C00">toBe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'(a|)'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, { a: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h3 id="using-mock-selectors" data-id="using-mock-selectors">استخدام Mock Selectors</h3>
<p>يتيح <code>MockStore</code> أيضًا عمل mock لـ selectors منفردة بحيث تُرجع قيمة تمررها، وذلك باستدعاء <code>overrideSelector()</code>. فعندما يستدعي <code>select</code> الـ selector، تُستبدل القيمة المُرجَعة بالقيمة التي مرّرتها، أيًّا كانت الحالة (state) الحالية في الـ store.</p><p>تُرجع <code>overrideSelector()</code> كائنًا (object) من النوع <code>MemoizedSelector</code>. ولتحديث الـ mock selector بحيث يُرجع قيمة مختلفة، استخدم الدالة <code>setResult()</code> الخاصة بالـ <code>MemoizedSelector</code>. وتحديث قيمة الـ mock لـ selector لا يجعله يصدر قيمة تلقائيًا. ولجعل كل الـ selectors تصدر قيمة من جديد استدعِ <code>MockStore.refreshState()</code> بعد تحديث الـ selectors المطلوبة.</p><p>تدعم <code>overrideSelector()</code> عمل mock لـ <code>select</code> (المستخدمة في RxJS pipe) ولدالة <code>select</code> الخاصة بنسخة <code>Store</code>، باستخدام سلسلة نصية (string) أو selector.</p><p>الاستخدام:</p><ngrx-code-example header="src/app/state/books.selectors.ts" path="testing-store/src/app/state/books.selectors.ts">

</ngrx-code-example>

<ngrx-code-example header="src/app/app.component.spec.ts (Using Mock Selectors)" path="testing-store/src/app/app.component.spec.ts" region="mockSelector">

</ngrx-code-example>

<p>في هذا المثال المبني على <a href="guide/store/walkthrough">الدليل التفصيلي</a>، نعمل mock للـ selector المسمّى <code>selectBooks</code> باستخدام <code>overrideSelector</code>، ونمرر إليها الـ selector <code>selectBooks</code> مع قيمة mock افتراضية مُرجَعة هي مصفوفة (array) من الكتب. وبالمثل نعمل mock للـ selector <code>selectBookCollection</code> ونمرره مع مصفوفة أخرى. وفي الاختبار نستخدم <code>setResult()</code> لتحديث الـ mock selectors كي تُرجع مصفوفات جديدة، ثم نستخدم <code>MockStore.refreshState()</code> لجعل الـ selectors <code>selectBooks</code> و<code>selectBookCollection</code> تصدر قيمة من جديد.</p><p>يمكنك إعادة ضبط الـ selectors باستدعاء <code>MockStore.resetSelectors()</code> في الـ hook المسمّى <code>afterEach()</code>.</p><ngrx-code-example header="src/app/app.component.spec.ts (Reset Mock Selector)" path="testing-store/src/app/app.component.spec.ts" region="resetMockSelector">

</ngrx-code-example>

<h3 id="integration-testing" data-id="integration-testing">اختبار التكامل</h3>
<p>يجب أن يتحقق اختبار التكامل (integration test) من أن الـ <code>Store</code> يعمل بتناسق مع الـ components والـ services التي تحقن <code>Store</code>. ولا يعمل اختبار التكامل mock للـ store ولا لـ selectors منفردة كما تفعل اختبارات الوحدة (unit tests)، بل يدمج <code>Store</code> فعليًا باستخدام <code>StoreModule.forRoot</code> في إعدادات <code>TestBed</code>. فيما يلي جزء من اختبار تكامل للـ <code>AppComponent</code> الذي قُدّم في <a href="guide/store/walkthrough">الدليل التفصيلي</a>.</p><ngrx-code-example header="src/app/tests/integration.spec.ts (Integrate Store)" path="testing-store/src/app/integration.spec.ts" region="integrate">

</ngrx-code-example>

<p>يجهّز اختبار التكامل الـ <code>Store</code> المطلوب باستيراد <code>StoreModule</code>. وفي هذا الجزء من المثال نتحقق من أن النقر على الزر <code>add</code> يعمل dispatch للـ action المقابل، وأن الـ selector المسمّى <code>collection</code> يُصدر القيمة الصحيحة.</p><ngrx-code-example header="src/app/tests/integration.spec.ts (addButton Test)" path="testing-store/src/app/integration.spec.ts" region="addTest">

</ngrx-code-example>

<h3 id="testing-selectors" data-id="testing-selectors">اختبار الـ selectors</h3>
<p>يمكنك استخدام دالة (function) الـ projector التي يستخدمها الـ selector بالوصول إلى الخاصية (property) <code>.projector</code>. يختبر المثال التالي الـ selector المسمّى <code>books</code> من <a href="guide/store/walkthrough">الدليل التفصيلي</a>.</p><ngrx-code-example header="src/app/state/books.selectors.spec.ts" path="testing-store/src/app/state/books.selectors.spec.ts">

</ngrx-code-example>

<h3 id="testing-reducers" data-id="testing-reducers">اختبار الـ reducers</h3>
<p>يختبر المثال التالي الـ reducer المسمّى <code>booksReducer</code> من <a href="guide/store/walkthrough">الدليل التفصيلي</a>. في الاختبار الأول نتحقق من أن الحالة (state) تُرجع المرجع نفسه عندما لا يفترض أن يعالج الـ reducer الـ action (action غير معروف). ويتحقق الاختبار الثاني من أن الـ action المسمّى <code>retrievedBookList</code> يحدّث الحالة ويُرجع نسخة جديدة منها.</p><ngrx-code-example header="src/app/state/books.reducer.spec.ts" path="testing-store/src/app/state/books.reducer.spec.ts">

</ngrx-code-example>

<h3 id="testing-without-testbed" data-id="testing-without-testbed">الاختبار بدون <code>TestBed</code></h3>
<p>يمكن أيضًا استخدام الدالة <code>provideMockStore()</code> مع <code>Injector.create</code>:</p><ngrx-code-example header="books.component.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">MockStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">provideMockStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Injector</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">describe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Books Component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  let</span><span style="color:#FFB871;--shiki-light:#986801"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { books: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Book 1'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Book 2'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Book 3'</span><span style="color:#ABB2BF;--shiki-light:#383A42">] };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  beforeEach</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> injector</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> Injector.</span><span style="color:#E06C75;--shiki-light:#8A5C00">create</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideMockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> injector.</span><span style="color:#E06C75;--shiki-light:#8A5C00">get</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">MockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>وثمة خيار آخر لإنشاء <code>MockStore</code> بدون <code>TestBed</code>، وهو استدعاء الدالة <code>createMockStore()</code>:</p><ngrx-code-example header="books.component.spec.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">MockStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">createMockStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store/testing'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">describe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Books Component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  let</span><span style="color:#FFB871;--shiki-light:#986801"> store</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { books: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Book 1'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Book 2'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Book 3'</span><span style="color:#ABB2BF;--shiki-light:#383A42">] };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  beforeEach</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    store</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createMockStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  });</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
