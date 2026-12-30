const s=`---
undefined
---

<h1 id="v21-update-guide" data-id="v21-update-guide">دليل التحديث إلى V21</h1>
<h2 id="angular-cli-update" data-id="angular-cli-update">التحديث بـ Angular CLI</h2>
<p>يدعم NgRx استخدام الأمر <code>ng update</code> في Angular CLI لتحديث الـ dependencies في مشروعك. وتُشغَّل schematics خاصة بالـ migration لتسهيل الترقية، وهي تصلح بعض التغييرات الكاسرة (breaking changes) تلقائيًا.</p><p>لتحديث الـ packages إلى آخر إصدار، نفّذ الأمر التالي.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">ng</span><span style="color:#98C379;--shiki-light:#2F7D2E"> update</span><span style="color:#98C379;--shiki-light:#2F7D2E"> @ngrx/store@21</span></span></code></pre>
<h2 id="dependencies" data-id="dependencies">الـ dependencies</h2>
<p>يتطلب الإصدار 21 الحد الأدنى التالي من الإصدارات:</p><ul>
<li>Angular بإصدار 21</li>
<li>Angular CLI بإصدار 21</li>
<li>TypeScript بإصدار 5.9</li>
<li>RxJS بإصدار ^6.5.x || ^7.5.0</li>
</ul>
<h2 id="breaking-changes" data-id="breaking-changes">التغييرات الكاسرة</h2>
<h3 id="ngrx-signals" data-id="ngrx-signals"><bdi dir="ltr">@ngrx/signals</bdi></h3>
<h4 id="witheffects-is-renamed-to-witheventhandlers" data-id="witheffects-is-renamed-to-witheventhandlers">إعادة تسمية <code>withEffects</code> إلى <code>withEventHandlers</code></h4>
<p>أُعيدت تسمية الـ feature المسمّى <code>withEffects</code> في plugin المسمّى <code>@ngrx/signals/events</code> إلى <code>withEventHandlers</code>.</p><p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">withEffects</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/events'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> CounterStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ count: </span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withEffects</span><span style="color:#ABB2BF;--shiki-light:#383A42">((store, events </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">Events</span><span style="color:#ABB2BF;--shiki-light:#383A42">)) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    logCount$: </span><span style="color:#FFB871;--shiki-light:#986801">events</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">increment</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">tap</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">count</span><span style="color:#ABB2BF;--shiki-light:#383A42">()))),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">withEventHandlers</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/signals/events'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> CounterStore</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withState</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ count: </span><span style="color:#FFB871;--shiki-light:#986801">0</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  withEventHandlers</span><span style="color:#ABB2BF;--shiki-light:#383A42">((store, events </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#E06C75;--shiki-light:#8A5C00"> inject</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">Events</span><span style="color:#ABB2BF;--shiki-light:#383A42">)) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    logCount$: </span><span style="color:#FFB871;--shiki-light:#986801">events</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">increment</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">tap</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(store.</span><span style="color:#E06C75;--shiki-light:#8A5C00">count</span><span style="color:#ABB2BF;--shiki-light:#383A42">()))),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
<h4 id="rxmethod-and-signalmethod-accept-computation-functions-as-arguments" data-id="rxmethod-and-signalmethod-accept-computation-functions-as-arguments">قبول <code>rxMethod</code> و<code>signalMethod</code> دوال حساب كوسائط</h4>
<p>توفّر <code>rxMethod</code> و<code>signalMethod</code> إمكانية تمرير دوال (functions) حساب كوسائط (arguments) إدخال، بالإضافة إلى الـ signals. ولهذا يجب التعامل بشكل مختلف مع تعريف الـ callbacks كمدخلات مباشرة.</p><p>قبل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// rxMethod:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> myRxMethod</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> rxMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42">>(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  tap</span><span style="color:#ABB2BF;--shiki-light:#383A42">((callback) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> callback</span><span style="color:#ABB2BF;--shiki-light:#383A42">())</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">myRxMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'ngrx'</span><span style="color:#ABB2BF;--shiki-light:#383A42">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// signalMethod:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> mySignalMethod</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42">>((callback) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  callback</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">mySignalMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">(() </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'signals'</span><span style="color:#ABB2BF;--shiki-light:#383A42">));</span></span></code></pre>
<p>بعد:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// rxMethod:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> myRxMethod</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> rxMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ </span><span style="color:#E06C75;--shiki-light:#8A5C00">callback</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  tap</span><span style="color:#ABB2BF;--shiki-light:#383A42">(({ callback }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> callback</span><span style="color:#ABB2BF;--shiki-light:#383A42">())</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">myRxMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#E06C75;--shiki-light:#8A5C00">callback</span><span style="color:#ABB2BF;--shiki-light:#383A42">: () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'ngrx'</span><span style="color:#ABB2BF;--shiki-light:#383A42">) });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// signalMethod:</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> mySignalMethod</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> signalMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;{ </span><span style="color:#E06C75;--shiki-light:#8A5C00">callback</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#ABB2BF;--shiki-light:#383A42"> () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> void</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }>(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ({ callback }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> callback</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">mySignalMethod</span><span style="color:#ABB2BF;--shiki-light:#383A42">({ </span><span style="color:#E06C75;--shiki-light:#8A5C00">callback</span><span style="color:#ABB2BF;--shiki-light:#383A42">: () </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> console.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'signals'</span><span style="color:#ABB2BF;--shiki-light:#383A42">) });</span></span></code></pre>
<h3 id="ngrx-eslint-plugin" data-id="ngrx-eslint-plugin"><bdi dir="ltr">@ngrx/eslint-plugin</bdi></h3>
<p>نُقلت قواعد الـ lint التي تحتاج إلى معلومات الأنواع إلى إعدادات (configurations) مُعدّة مسبقًا ومنفصلة.</p><table>
<thead>
<tr>
<th>الإعداد</th>
<th>الإعداد الذي يشمل القواعد المفحوصة بالأنواع</th>
</tr>
</thead>
<tbody><tr>
<td><code>all</code></td>
<td><code>allTypeChecked</code></td>
</tr>
<tr>
<td><code>componentStore</code></td>
<td>N/A</td>
</tr>
<tr>
<td><code>effects</code></td>
<td><code>effectsTypeChecked</code></td>
</tr>
<tr>
<td><code>operators</code></td>
<td>N/A</td>
</tr>
<tr>
<td><code>signals</code></td>
<td><code>signalsTypeChecked</code></td>
</tr>
<tr>
<td><code>store</code></td>
<td>N/A</td>
</tr>
</tbody></table>
`;export{s as default};
