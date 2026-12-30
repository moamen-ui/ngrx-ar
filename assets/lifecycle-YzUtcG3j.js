const s=`---
undefined
---

<ngrx-docs-alert type="help">

<p><strong><a href="guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.</strong></p><p>يوصي فريق NgRx باستخدام مكتبة <code>@ngrx/signals</code> لإدارة الحالة المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام <code>@ngrx/signals</code> في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.</p></ngrx-docs-alert>

<h1 id="lifecycle" data-id="lifecycle">دورة الحياة</h1>
<p>يأتي NgRx ComponentStore مع lifecycle hooks وobservables لتنفيذ مهام بعد إنشاء ComponentStore لأول مرة، وبعد ضبط الحالة الابتدائية (initial state) لأول مرة، وعند تدمير ComponentStore. يمكنك استخدام هذه الـ hooks لإعداد effects طويلة التشغيل، وربط منطق إضافي، وتنفيذ مهام أخرى خارج الـ constructor الخاص بـ ComponentStore.</p><h2 id="setup" data-id="setup">الإعداد</h2>
<p>يُفعَّل كلا الـ hooks بتوفير ComponentStore عبر الدالة (function) <code>provideComponentStore()</code>. تسجّل هذه الدالة ComponentStore كـ provider، وتُعدّ factory provider لإنشاء نسخة من ComponentStore، ثم تستدعي الـ hooks التي نُفّذت.</p><p>يوفّر Angular حاليًا tokens للتهيئة في عدة مواضع: <code>APP_INITIALIZER</code> و<code>BOOTSTRAP_INITIALIZER</code> لمنطق التهيئة على مستوى التطبيق/الـ bootstrap، و<code>ENVIRONMENT_INITIALIZER</code> لمنطق التهيئة على مستوى الـ environment injector. وتحاكي <code>provideComponentStore()</code> هذا السلوك لتشغيل الـ lifecycle hooks. والدالة مطلوبة لأنه لا توجد tokens مُوفَّرة على مستوى الـ injector الخاص بالـ component تتيح تنفيذ مهام التهيئة.</p><ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> إذا نفّذت الـ lifecycle hooks في ComponentStore وسجّلته في <code>providers</code> دون استخدام <code>provideComponentStore()</code>، فسيُسجَّل تحذير في الـ console الخاص بالمتصفح في بيئة التطوير.</p></ngrx-docs-alert>

<h2 id="onstoreinit" data-id="onstoreinit">OnStoreInit</h2>
<p>تُستخدم الواجهة (interface) <code>OnStoreInit</code> لتنفيذ <code>ngrxOnStoreInit</code> في صنف (class) ComponentStore. ويُستدعى <code>ngrxOnStoreInit</code> مباشرةً بعد إنشاء نسخة من هذا الصنف.</p><ngrx-code-example header="books.store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  collection</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  collection: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksStore</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">BooksState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnStoreInit</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngrxOnStoreInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // called after store has been instantiated</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other metadata</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">BooksStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksPageComponent {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> booksStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="onstateinit" data-id="onstateinit">OnStateInit</h2>
<p>تُستخدم الواجهة (interface) <code>OnStateInit</code> لتنفيذ <code>ngrxOnStateInit</code> في صنف (class) ComponentStore. ويُستدعى <code>ngrxOnStateInit</code> <strong>مرة واحدة فقط</strong> بعد ضبط الحالة (state) في ComponentStore لأول مرة. يدعم ComponentStore تهيئة الحالة بشكل eager وبشكل lazy، ويُستدعى الـ hook بالطريقة المناسبة في الحالتين.</p><h3 id="eager-state-init" data-id="eager-state-init">التهيئة eager للحالة</h3>
<ngrx-code-example header="books.store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  collection</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  collection: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksStore</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">BooksState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnStateInit</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // eager state initialization</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngrxOnStateInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // called once after state has been first initialized</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other metadata</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">BooksStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksPageComponent {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> booksStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h3 id="lazy-state-init" data-id="lazy-state-init">التهيئة lazy للحالة</h3>
<ngrx-code-example header="books.store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  collection</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksStore</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">BooksState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnStateInit</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">();</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngrxOnStateInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // called once after state has been first initialized</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksState</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  collection: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other metadata</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">BooksStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksPageComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> booksStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> BooksStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // lazy state initialization</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.booksStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">initialState</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="ondestroy" data-id="ondestroy">OnDestroy</h2>
<p>ينفّذ ComponentStore أيضًا الواجهة <code>OnDestroy</code> من <code>@angular/core</code> لإكمال أي observables أنشأها داخليًا.</p><p>كما يوفّر الخاصية (property) <code>destroy$</code> في صنف (class) ComponentStore، ويمكن استخدامها بدلًا من إنشاء <code>Subject</code> يدويًا لإلغاء الـ subscription في أي observables أُنشئت في الـ component.</p><ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> إذا أعدت تعريف <code>ngOnDestroy</code> في الـ component store لديك، فعليك استدعاء <code>super.ngOnDestroy()</code>، وإلا فقد يحدث تسرّب في الذاكرة.</p></ngrx-docs-alert>

<ngrx-code-example header="movies.store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesStore</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">></span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnDestroy</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">{</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ movies: [] });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  override</span><span style="color:#E06C75;--shiki-light:#8A5C00"> ngOnDestroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // 👇 add this line</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">ngOnDestroy</span><span style="color:#FFDCBE;--shiki-light:#016A97">();</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<ngrx-code-example header="books-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other metadata</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">ComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksPageComponent </span><span style="color:#FFACE6;--shiki-light:#A626A4">implements</span><span style="color:#FFDCBE;--shiki-light:#016A97"> OnInit {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFACE6;--shiki-light:#A626A4">private</span><span style="color:#FFDCBE;--shiki-light:#016A97"> cs</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ComponentStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">) {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> timer</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> interval</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">1000</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">takeUntil</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.cs.destroy$))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">        // listen until ComponentStore is destroyed</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>لا تُشترط الدالة <code>provideComponentStore()</code> للاستماع إلى الخاصية <code>destroy$</code> في ComponentStore.</p>`;export{s as default};
