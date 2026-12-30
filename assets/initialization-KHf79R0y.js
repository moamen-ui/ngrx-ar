const s=`---
undefined
---

<ngrx-docs-alert type="help">

<p><strong><a href="guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.</strong></p><p>يوصي فريق NgRx باستخدام مكتبة <code>@ngrx/signals</code> لإدارة الحالة المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام <code>@ngrx/signals</code> في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.</p></ngrx-docs-alert>

<h1 id="initialization" data-id="initialization">التهيئة</h1>
<p>يمكن تهيئة ComponentStore بطريقتين:</p><ul>
<li>عبر الـ constructor: فتكون له الحالة الابتدائية (initial state).</li>
<li>باستدعاء <code>setState</code> وتمرير كائن (object) يطابق واجهة (interface) الحالة.</li>
</ul>
<h2 id="initialization-through-the-constructor" data-id="initialization-through-the-constructor">التهيئة عبر الـ constructor</h2>
<p>تجعل التهيئة عبر الـ constructor الحالة (state) متاحة فورًا لمن يستخدمون ComponentStore.</p><ngrx-code-example header="movies.store.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> MoviesState</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  movies</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesStore </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> ComponentStore&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">MoviesState</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ movies: [] });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h2 id="lazy-initialization" data-id="lazy-initialization">التهيئة الكسولة</h2>
<p>في بعض الحالات لا يريد المطورون أن تُرجع الـ selectors أي حالة (state) حتى تتوفر بيانات ذات معنى في ComponentStore. والحل أن تُهيَّأ الحالة بشكل كسول (lazy) باستدعاء <a href="guide/component-store/write#setstate-method" dir="ltr"><code>setState</code></a> وتمرير الحالة الكاملة إليه. ويمكن اتباع الطريقة نفسها لإعادة ضبط الحالة.</p><ngrx-docs-alert type="inform">

<p><strong>ملاحظة:</strong> يجب أن تتم التهيئة قبل تحديث الحالة، وإلا فسيُرمى خطأ.</p></ngrx-docs-alert>

<ngrx-code-example header="movies-page.component.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  template: </span><span style="color:#98C379;--shiki-light:#2F7D2E">\`</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;li *ngFor="let movie of movies$ | async"></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">      {{ movie.name }}</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;/li></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  \`</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#FFB871;--shiki-light:#986801">ComponentStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MoviesPageComponent {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> movies$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">select</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    (state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> state.movies</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    private</span><span style="color:#FFACE6;--shiki-light:#A626A4"> readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> componentStore</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ComponentStore</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;{</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      movies</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Movie</span><span style="color:#FFDCBE;--shiki-light:#016A97">[];</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    }></span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  ngOnInit</span><span style="color:#FFDCBE;--shiki-light:#016A97">() {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.componentStore.</span><span style="color:#E06C75;--shiki-light:#8A5C00">setState</span><span style="color:#FFDCBE;--shiki-light:#016A97">({ movies: [] });</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
