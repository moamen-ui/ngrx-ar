const s=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/component</code> في <a href="https://github.com/ngrx/platform/issues/4872" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="push-pipe" data-id="push-pipe">الـ Push Pipe</h1>
<p>يُعدّ الـ pipe <code>ngrxPush</code> بديلًا مباشرًا للـ pipe <code>async</code>.
وهو يتعامل مع الـ change detection بذكاء، فيمكننا من العمل في وضع zone-full وفي وضع zone-less دون أي تغيير في الشيفرة.</p><h2 id="usage" data-id="usage">الاستخدام</h2>
<p>الـ pipe <code>ngrxPush</code> هو pipe من نوع standalone.
لاستخدامه، أضف <code>PushPipe</code> إلى <code>imports</code> في الـ component من نوع standalone أو في الـ NgModule:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Component</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">PushPipe</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // ... other metadata</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ... other imports</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    PushPipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MyStandaloneComponent {}</span></span></code></pre>
</ngrx-code-example>

<h2 id="comparison-with-async-pipe" data-id="comparison-with-async-pipe">المقارنة مع الـ pipe <code>async</code></h2>
<p>الطريقة الحالية لربط الـ observable بالواجهة (view) هي:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ number$ | async }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">ng-container</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngIf</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"number$ | async as n"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ n }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">ng-container</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">app-number</span><span style="color:#98C379;--shiki-light:#2F7D2E"> [number]</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"number$ | async"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">app-number</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<p>يُعلّم الـ pipe <code>async</code> الـ component وجميع الـ components الأعلى منه بأنها dirty، لكنه لا يُطلق آلية الـ change detection.
ويحتاج إلى أن يفرغ الـ microtask queue الخاص بـ <code>zone.js</code> إلى أن يُستدعى <code>ApplicationRef.tick</code> ليعرض جميع الـ components المعلَّمة بأنها dirty.
ولاستخدام الـ pipe <code>async</code> في وضع zone-less، علينا إطلاق الـ change detection يدويًا في كل مرة يُصدر فيها الـ observable قيمة جديدة.</p><p>لحسن الحظ، يحل الـ pipe <code>ngrxPush</code> هذه المشكلة بجدولة دورة change detection جديدة في وضع zone-less كلما أصدر الـ observable قيمة جديدة. ويمكن استخدامه على النحو التالي:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ number$ | ngrxPush }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">ng-container</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngIf</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"number$ | ngrxPush as n"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ n }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">ng-container</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">app-number</span><span style="color:#98C379;--shiki-light:#2F7D2E"> [number]</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"number$ | ngrxPush"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">app-number</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<h2 id="combining-multiple-observables" data-id="combining-multiple-observables">دمج عدة observables</h2>
<p>يمكن أيضًا استخدام الـ pipe <code>ngrxPush</code> مع قاموس من الـ observables بالطريقة التالية:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">code</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  {{ { users: users$, query: query$ } | ngrxPush | json }}</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">code</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<h2 id="included-features" data-id="included-features">الميزات المتضمنة</h2>
<ul>
<li>يأخذ observables أو promises، ويستخرج قيمها، ويمرّرها إلى الـ template.</li>
<li>يتيح دمج عدة observables داخل الـ template.</li>
<li>يتعامل مع القيمتين <code>null</code> و<code>undefined</code> بطريقة موحّدة ومنظّمة.</li>
<li>يُطلق الـ change detection باستخدام <code>RenderScheduler</code>، الذي يتصرف بطريقة مختلفة في وضع zone-full ووضع zone-less.</li>
<li>يتجاهل القيم المتطابقة المتتالية لتحسين الأداء.</li>
</ul>
`;export{s as default};
