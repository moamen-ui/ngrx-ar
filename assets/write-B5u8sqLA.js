const s=`---
undefined
---

<ngrx-docs-alert type="help">

<p><strong><a href="guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.</strong></p><p>يوصي فريق NgRx باستخدام مكتبة <code>@ngrx/signals</code> لإدارة الحالة (state) المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام <code>@ngrx/signals</code> في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.</p></ngrx-docs-alert>

<h1 id="updating-state" data-id="updating-state">تحديث الحالة</h1>
<p>يمكن تحديث ComponentStore بثلاث طرق:</p><ul>
<li>باستدعاء <code>setState</code>.</li>
<li>باستدعاء <code>patchState</code>.</li>
<li>بإنشاء <code>updater</code> وتمرير المدخلات عبره.</li>
</ul>
<h2 id="updater-method" data-id="updater-method">الدالة <code>updater</code></h2>
<p>تصف الدالة <code>updater</code> كيف تتغير الحالة (state). وهي تأخذ دالة نقية (pure function) تستقبل الحالة الحالية والقيمة كوسيطين (arguments)،
ويجب أن تُرجع الحالة الجديدة محدّثة بطريقة immutable.</p><p>قد يوجد عدة updaters داخل ComponentStore واحد. وهي تشبه عبارات &quot;CASE&quot; أو الدوال <code>on()</code> في الـ reducer الخاص بـ <code>@ngrx/store</code>.</p><ngrx-docs-alert type="help">

<p>يتيح استخدام الدالة <code>updater</code> للمطوّرين نقل منطق الأعمال من الـ components إلى الـ services،
مما يجعل الـ components أسهل في القراءة والاختبار.</p></ngrx-docs-alert>

<ngrx-code-example header="movies.store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesStore </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ movies: [] });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> addMovie </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">updater</span><span style="color:#FFDCBE;--shiki-light:#016A97">((state, movie</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> ({</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    movies: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFDCBE;--shiki-light:#016A97">state.movies, </span><span style="color:#FFB871;--shiki-light:#986801">movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">],</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>يمكن بعد ذلك استدعاء الـ updater بالقيم بأسلوب أمري (imperative)، أو تمرير Observable إليه.</p><ngrx-code-example header="movies-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  template: </span><span style="color:#98C379;--shiki-light:#2F7D2E">\`</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;button (click)="add('New Movie')">Add a Movie&#x3C;/button></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  \`</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">MoviesStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesPageComponent {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> moviesStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MoviesStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  add</span><span style="color:#FFDCBE;--shiki-light:#016A97">(movie</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.moviesStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">addMovie</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ name: </span><span style="color:#FFB871;--shiki-light:#986801">movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">, id: </span><span style="color:#E06C75;--shiki-light:#8A5C00">generateId</span><span style="color:#FFDCBE;--shiki-light:#016A97">() });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="setstate-method" data-id="setstate-method">الدالة <code>setState</code></h2>
<p>يمكن استدعاء الدالة <code>setState</code> بتمرير كائن (object) من نوع الحالة (state)، أو بتمرير callback.</p><p>عند تمرير الكائن، تُضبط الحالة كلها من جديد على القيمة الممرَّرة. وبهذه الطريقة أيضًا تتم التهيئة الكسولة (lazy initialization).</p><p>أما أسلوب الـ callback فيتيح للمطوّرين تغيير جزء من الحالة.</p><ngrx-code-example header="movies-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  template: </span><span style="color:#98C379;--shiki-light:#2F7D2E">\`...\`</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">ComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesPageComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> componentStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ComponentStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ movies: [] });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  resetMovies</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    //    resets the State to empty array 👇</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ movies: [] });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  addMovie</span><span style="color:#FFDCBE;--shiki-light:#016A97">(movie</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#FFDCBE;--shiki-light:#016A97">((state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      return</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">        movies: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFDCBE;--shiki-light:#016A97">state.movies, </span><span style="color:#FFB871;--shiki-light:#986801">movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">],</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      };</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="patchstate-method" data-id="patchstate-method">الدالة <code>patchState</code></h2>
<p>يمكن استدعاء الدالة <code>patchState</code> بتمرير حالة (state) جزئية على هيئة Observable<object>، أو كائن، أو callback يحدّث جزءًا من الحالة.</p><p>عند تمرير الحالة الجزئية، تُدمَج القيمة الممرَّرة في الحالة.</p><p>وعند تمرير callback التحديث الجزئي، تُدمَج القيمة التي يُرجعها في الحالة.</p><ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> يجب تهيئة الحالة قبل أي استدعاء لـ <code>patchState</code>، وإلا سيُرمى الخطأ &quot;not initialized&quot;.</p></ngrx-docs-alert>

<ngrx-code-example header="movies-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MoviesState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  movies</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  selectedMovieId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#FFDCBE;--shiki-light:#016A97"> null</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  template: </span><span style="color:#98C379;--shiki-light:#2F7D2E">\`...\`</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">ComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesPageComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> componentStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ComponentStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#FFDCBE;--shiki-light:#016A97">({</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      movies: [],</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      selectedMovieId: </span><span style="color:#56B6C2;--shiki-light:#0997B3">null</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  updateSelectedMovie</span><span style="color:#FFDCBE;--shiki-light:#016A97">(selectedMovieId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">patchState</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ </span><span style="color:#FFB871;--shiki-light:#986801">selectedMovieId</span><span style="color:#FFDCBE;--shiki-light:#016A97"> });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  addMovie</span><span style="color:#FFDCBE;--shiki-light:#016A97">(movie</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">patchState</span><span style="color:#FFDCBE;--shiki-light:#016A97">((state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> ({</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      movies: [</span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFDCBE;--shiki-light:#016A97">state.movies, </span><span style="color:#FFB871;--shiki-light:#986801">movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">],</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    }));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
