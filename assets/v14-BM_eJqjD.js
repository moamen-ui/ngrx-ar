const s=`---
undefined
---

<h1 id="v14-update-guide" data-id="v14-update-guide">دليل التحديث إلى V14</h1>
<h2 id="angular-cli-update" data-id="angular-cli-update">التحديث بـ Angular CLI</h2>
<p>يدعم NgRx استخدام الأمر <code>ng update</code> في Angular CLI لتحديث الـ dependencies في مشروعك. وتُشغَّل schematics خاصة بالـ migration لتسهيل الترقية، وهي تصلح بعض التغييرات الكاسرة (breaking changes) تلقائيًا.</p><p>لتحديث الـ packages إلى آخر إصدار، نفّذ الأمر التالي.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> update</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/store@14</span></span></code></pre>
<h2 id="dependencies" data-id="dependencies">الـ dependencies</h2>
<p>يتطلب الإصدار 14 الحد الأدنى التالي من الإصدارات:</p><ul>
<li>Angular بإصدار 14.x</li>
<li>Angular CLI بإصدار 14.x</li>
<li>TypeScript بإصدار 4.6.x</li>
<li>RxJS بإصدار ^6.5.3 || ^7.5.0</li>
</ul>
<h2 id="breaking-changes" data-id="breaking-changes">التغييرات الكاسرة</h2>
<h3 id="ngrx-router-store" data-id="ngrx-router-store"><bdi dir="ltr">@ngrx/router-store</bdi></h3>
<h4 id="default-serialized-and-serializer-names" data-id="default-serialized-and-serializer-names">الأسماء الافتراضية للـ serialized والـ serializer</h4>
<ul>
<li>أُعيدت تسمية <code>DefaultRouterStateSerializer</code> إلى <code>FullRouterStateSerializer</code> (ويُستخدم مع <code>RouterState.Full</code>)</li>
<li>أصبح <code>MinimalRouterStateSerializer</code> هو الـ serializer الافتراضي (ويُستخدم مع <code>RouterState.Minimal</code>)</li>
</ul>
<ngrx-docs-alert type="help">

<p>يتوفر migration لإعادة تسمية <code>DefaultRouterStateSerializer</code> إلى <code>FullRouterStateSerializer</code>.</p></ngrx-docs-alert>

<h3 id="ngrx-component" data-id="ngrx-component"><bdi dir="ltr">@ngrx/component</bdi></h3>
<h4 id="use-global-render-strategy-in-zone-less-mode" data-id="use-global-render-strategy-in-zone-less-mode">استخدام استراتيجية العرض العامة في وضع zone-less</h4>
<p>استُبدلت استراتيجية العرض المحلية الأصلية (native) باستراتيجية عامة في وضع zone-less لتحسين الأداء.</p><p>قبل:</p><p>يُشغَّل الـ change detection عبر <code>changeDetectorRef.detectChanges</code> في وضع zone-less.</p><p>بعد:</p><p>يُشغَّل الـ change detection عبر <code>ɵmarkDirty</code> في وضع zone-less.</p><h4 id="add-error-as-value-to-letdirective's-context" data-id="add-error-as-value-to-letdirective's-context">إضافة الخطأ كقيمة إلى سياق <code>LetDirective</code></h4>
<p>أصبحت الخاصية (property) <code>$error</code> في سياق العرض (view context) الخاص بـ <code>LetDirective</code> تحمل الخطأ الذي رُمي أو <code>undefined</code> بدلًا من <code>true</code>/<code>false</code>.</p><p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngrxLet</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"obs$; $error as e"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ e }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<ul>
<li>تكون قيمة <code>e</code> هي <code>true</code> عندما يُصدر <code>obs$</code> حدثًا (event) من نوع error.</li>
<li>تكون قيمة <code>e</code> هي <code>false</code> عندما يُصدر <code>obs$</code> حدثًا من نوع next/complete.</li>
</ul>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngrxLet</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"obs$; $error as e"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ e }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<ul>
<li>تكون قيمة <code>e</code> هي الخطأ الذي رُمي عندما يُصدر <code>obs$</code> حدثًا من نوع error.</li>
<li>تكون قيمة <code>e</code> هي <code>undefined</code> عندما يُصدر <code>obs$</code> حدثًا من نوع next/complete.</li>
</ul>
<h4 id="add-ability-to-pass-non-observable-values" data-id="add-ability-to-pass-non-observable-values">إضافة القدرة على تمرير قيم ليست observable</h4>
<ol>
<li>يصبح سياق <code>LetDirective</code> محدد الأنواع (strongly typed) عند تمرير <code>null</code> أو
<code>undefined</code> كمُدخل.</li>
</ol>
<p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngrxLet</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"null as n"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ n }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngrxLet</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"undefined as u"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ u }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<ul>
<li>نوع <code>n</code> هو <code>any</code>.</li>
<li>نوع <code>u</code> هو <code>any</code>.</li>
</ul>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngrxLet</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"null as n"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ n }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#98C379;--shiki-light:#2F7D2E"> *ngrxLet</span><span style="color:#ABB2BF;--shiki-light:#383A42">=</span><span style="color:#98C379;--shiki-light:#2F7D2E">"undefined as u"</span><span style="color:#ABB2BF;--shiki-light:#383A42">>{{ u }}&#x3C;/</span><span style="color:#E06C75;--shiki-light:#8A5C00">p</span><span style="color:#ABB2BF;--shiki-light:#383A42">></span></span></code></pre>
<ul>
<li>نوع <code>n</code> هو <code>null</code>.</li>
<li>نوع <code>u</code> هو <code>undefined</code>.</li>
</ul>
<hr>
<ol start="2">
<li>لم تعد المصفوفات (arrays) والـ iterables والـ generator functions والـ readable streams
تُعامل كمُدخلات شبيهة بالـ observable. وللإبقاء على السلوك نفسه الموجود في v13، حوّل
المصفوفة أو الـ iterable أو الـ generator function أو الـ readable stream
إلى observable باستخدام الدالة <code>from</code> من الـ package <code>rxjs</code>
قبل تمريره إلى <code>LetDirective</code>/<code>PushPipe</code>.</li>
</ol>
<p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  template: </span><span style="color:#98C379;--shiki-light:#2F7D2E">\`</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;p *ngrxLet="numbers as n">{{ n }}&#x3C;/p></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;p>{{ numbers | ngrxPush }}&#x3C;/p></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  \`</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> NumbersComponent {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  numbers </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFDCBE;--shiki-light:#016A97"> [</span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">2</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">3</span><span style="color:#FFDCBE;--shiki-light:#016A97">];</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Component</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  template: </span><span style="color:#98C379;--shiki-light:#2F7D2E">\`</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;p *ngrxLet="numbers$ as n">{{ n }}&#x3C;/p></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    &#x3C;p>{{ numbers$ | ngrxPush }}&#x3C;/p></span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">  \`</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> NumbersComponent {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  numbers$ </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> from</span><span style="color:#FFDCBE;--shiki-light:#016A97">([</span><span style="color:#FFB871;--shiki-light:#986801">1</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">2</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">3</span><span style="color:#FFDCBE;--shiki-light:#016A97">]);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<h3 id="ngrx-schematics" data-id="ngrx-schematics"><bdi dir="ltr">@ngrx/schematics</bdi></h3>
<h4 id="remove-defaultcollection" data-id="remove-defaultcollection">إزالة <code>defaultCollection</code></h4>
<p>أُزيل الخيار <code>defaultCollection</code> لصالح <code>schematicCollections</code>.
وعند تثبيت الـ schematics، يُضاف <code>@ngrx/schematics</code> إلى <code>schematicCollections</code> في ملف <code>angular.json</code>.</p><ngrx-docs-alert type="help">

<p>يتوفر migration لإضافة <code>@ngrx/schematics</code> إلى <code>schematicCollections</code>.</p></ngrx-docs-alert>

<h2 id="deprecations" data-id="deprecations">العناصر المهملة</h2>
<h3 id="ngrx-component" data-id="ngrx-component"><bdi dir="ltr">@ngrx/component</bdi></h3>
<h4 id="reactivecomponentmodule" data-id="reactivecomponentmodule">الـ ReactiveComponentModule</h4>
<p>أُهمل (deprecated) <code>ReactiveComponentModule</code> لصالح <code>LetModule</code> و<code>PushModule</code>.</p><p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ReactiveComponentModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ... other imports</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    ReactiveComponentModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MyFeatureModule {}</span></span></code></pre>
<p>بعد:</p><p>إذا كانت الـ components المصرّح عنها في <code>MyFeatureModule</code> تستخدم الـ directive المسمّى <code>*ngrxLet</code> فقط:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">LetModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ... other imports</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    LetModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MyFeatureModule {}</span></span></code></pre>
<p>إذا كانت الـ components المصرّح عنها في <code>MyFeatureModule</code> تستخدم الـ pipe المسمّى <code>ngrxPush</code> فقط:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">PushModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ... other imports</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    PushModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MyFeatureModule {}</span></span></code></pre>
<p>إذا كانت الـ components المصرّح عنها في <code>MyFeatureModule</code> تستخدم الـ directive المسمّى <code>*ngrxLet</code> والـ pipe المسمّى <code>ngrxPush</code> معًا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">LetModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">PushModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // ... other imports</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    LetModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    PushModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> MyFeatureModule {}</span></span></code></pre>
`;export{s as default};
