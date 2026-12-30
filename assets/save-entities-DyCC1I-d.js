const e=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="saving-multiple-entities" data-id="saving-multiple-entities">حفظ عدة entities</h1>
<p>تحتاج تطبيقات كثيرة إلى حفظ عدة entities في الوقت نفسه ضمن معاملة (transaction) واحدة.</p><p>حفظ عدة entities ميزة من الدرجة الأولى (first class).
ونقصد بذلك أن NgRx Data تقدّم حلًا مدمجًا لحفظ عدة entities،
ويتسق مع NgRx Data نفسها:</p><ul>
<li>يعرّف <code>ChangeSet</code> الذي يصف <code>ChangeOperations</code> المطلوب تنفيذها على عدة entities من أنواع (types) مختلفة.</li>
<li>فيه مجموعة من الـ actions على مستوى الـ cache هي <code>SAVE_ENTITIES...</code>.</li>
<li>فيه <code>EntityCacheDispatcher</code> لعمل dispatch لهذه الـ actions.</li>
<li>يوفّر <code>EntityCacheEffects</code> الذي يرسل طلبات (requests) <code>SAVE_ENTITIES</code> غير المتزامنة (asynchronous) إلى الخادم (server)،
ويُرجع النتائج على هيئة actions من النوع <code>SAVE_ENTITIES_SUCCESS</code> أو <code>SAVE_ENTITIES_ERROR</code>.</li>
<li>يوفّر <code>EntityCacheDataService</code> افتراضيًا لتنفيذ طلبات http هذه إلى الخادم.</li>
<li>يتكامل مع تتبّع التغييرات.</li>
<li>يفوّض كل تغيير على مستوى الـ entity collection إلى <code>entity-collection-reducer-methods</code> (القابلة للتخصيص).</li>
</ul>
<ngrx-docs-alert type="help">

<p>كان يمكنك تنفيذ حفظ عدة entities بنفسك قبل الإصدار 6.1.
فتعرّف بروتوكولًا خاصًا بك وتتعامل مع <code>EntityCache</code> مباشرة بعمل dispatch لـ <code>SET_ENTITY_CACHE</code>
بعد تحديث نسخة من الـ cache الحالي قبل الحفظ وبعده.
وكانت الـ reducers على مستوى الـ collection في <code>entity-collection-reducer-methods</code> و<code>EntityAdapters</code> في NgRx ستساعدك.</p><p>لن يكون ذلك سهلًا، وفيه خطوات كثيرة يسهل إغفالها. لكن يمكنك فعله.</p></ngrx-docs-alert>

<h3 id="save-with-entitycachedispatcher.saveentities()" data-id="save-with-entitycachedispatcher.saveentities()">الحفظ باستخدام <em>EntityCacheDispatcher.saveEntities()</em></h3>
<p>يتضمن هذا الإصدار من NgRx Data الـ <code>EntityCacheDispatcher</code> الجديد، وفيه دوال (functions) تسهّل إنشاء كل actions الـ entity cache وعمل dispatch لها.</p><p>احفظ مجموعة من تغييرات الـ entities باستدعاء <code>saveEntities()</code> من الـ dispatcher.
استدعِها مع URL وكائن (object) <code>ChangeSet</code> يصف تغييرات الـ entities التي يجب أن يحفظها الـ API في الخادم (server) عند نقطة نهاية الـ URL.</p><p>يعرض التطبيق التجريبي سيناريو بسيطًا لـ <code>saveEntities</code>.
فيه زر في صفحة <em>Villains</em> يحذف كل الـ villains.</p><p>في المثال التالي نريد إضافة <code>Hero</code> وحذف اثنين من <code>Villains</code> في المعاملة نفسها.
ونفترض أن لدينا خادمًا جاهزًا للتعامل مع هذا الطلب.</p><p>أنشئ أولًا التغييرات (كل منها <code>ChangeSetItem</code>) الخاصة بالـ <code>ChangeSet</code>.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">ChangeSetOperation</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">...</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> changes</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSetItem</span><span style="color:#ABB2BF;--shiki-light:#383A42">[] </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    op: ChangeSetOperation.Add,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    entityName: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    entities: [</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    op: ChangeSetOperation.Delete,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    entityName: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Villain'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    entities: [</span><span style="color:#FFB871;--shiki-light:#986801">2</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">3</span><span style="color:#ABB2BF;--shiki-light:#383A42">] </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// delete by their ids</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">];</span></span></code></pre>
</ngrx-code-example>

<p>تسهّل <code>changeSetItemFactory</code> كتابة هذه التغييرات.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">changeSetItemFactory</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> cif</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">...</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> changes</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSetItem</span><span style="color:#ABB2BF;--shiki-light:#383A42">[] </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  cif.</span><span style="color:#E06C75;--shiki-light:#8A5C00">add</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  cif.</span><span style="color:#E06C75;--shiki-light:#8A5C00">delete</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Villain'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, [</span><span style="color:#FFB871;--shiki-light:#986801">2</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">3</span><span style="color:#ABB2BF;--shiki-light:#383A42">])</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">];</span></span></code></pre>
<p>اعمل الآن dispatch لـ <code>saveEntities</code> مع <code>ChangeSet</code> لهذه التغييرات.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> changeSet</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSet</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { </span><span style="color:#FFB871;--shiki-light:#986801">changes</span><span style="color:#ABB2BF;--shiki-light:#383A42">, tag: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hello World'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">cacheEntityDispatcher</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  .</span><span style="color:#E06C75;--shiki-light:#8A5C00">saveEntities</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">changeSet</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">saveUrl</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  .</span><span style="color:#E06C75;--shiki-light:#8A5C00">subscribe</span><span style="color:#ABB2BF;--shiki-light:#383A42">((result) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> log</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Saved ChangeSet'</span><span style="color:#ABB2BF;--shiki-light:#383A42">));</span></span></code></pre>
<p>الدالة <code>saveEntities(changeSet, saveUrl)</code> تُرجع <code>Observable<ChangeSet></code>،
يُصدر <code>ChangeSet</code> جديدًا بعد أن يُرجع الـ API في الخادم (عند نقطة نهاية <code>saveUrl</code>) استجابة ناجحة.</p><p>يحتوي الـ <code>ChangeSet</code> المُصدَر على البيانات التي أرجعها الخادم لكل الـ entities المتأثرة.</p><p>يمكن للتطبيق انتظار انتهاء الـ observable الذي تُرجعه <code>saveEntities()</code> (بنجاح أو بخطأ) قبل المتابعة، مثل الانتقال إلى صفحة أخرى.</p><h4 id="how-it-works" data-id="how-it-works">آلية العمل</h4>
<p>تنشئ الدالة (function) داخليًا action من النوع <code>SAVE_ENTITIES</code> يحتوي الـ payload الخاص به على الـ <code>ChangeSet</code>.
ويحمل الـ action أيضًا الـ URL الذي يجب إرسال طلب (request) الحفظ إليه، و<code>correlationId</code> (انظر أدناه).</p><p>تعمل الدالة dispatch لهذا الـ action إلى الـ store، حيث يعالجه <code>EntityCacheReducer</code>.
وإذا كان الـ action متفائلًا (optimistic)، يحدّث الـ reducer الـ cache بالتغييرات فورًا.</p><p>بعد ذلك يلتقط <code>EntityCacheEffects</code> الـ action <code>SAVE_ENTITIES</code> ويرسل طلب "حفظ التغييرات" إلى
نقطة نهاية الـ API في الخادم (server) (الـ URL).</p><p>إذا نجح الطلب، يُرجع الخادم بيانات كل الـ entities التي تغيّرت (والتي حُذفت).
ويضع <code>EntityCacheEffects</code> هذه البيانات في action من النوع <code>SAVE_ENTITIES_SUCCESS</code> ويعمل له dispatch إلى الـ store.</p><p>يحدّث <code>EntityCacheReducer</code> الـ cache عند الـ action <code>SAVE_ENTITIES_SUCCESS</code>
ببيانات الـ entities القادمة من الخادم (وقد تكون معدّلة).</p><p>في الأثناء، يراقب الـ <code>Observable<ChangeSet></code> الذي تُرجعه <code>saveEntities()</code> من الـ dispatcher
الـ stream الخاص بالـ actions التي يُعمل لها dispatch في الـ store.
وعندما يظهر action من النوع <code>SAVE_ENTITIES_SUCCESS</code> (أو <code>SAVE_ENTITIES_ERROR</code>) و
له <code>correlationId</code> نفسه الخاص بالـ action الأصلي <code>SAVE_ENTITIES</code>،
يُصدر الـ observable الـ <code>ChangeSet</code> (أو الخطأ).</p><p>وبذلك يعرف من يعمل subscribe في هذا الـ observable أن طلب <em>حفظ الـ entities</em> هذا قد &quot;انتهى&quot;.</p><ngrx-docs-alert type="help">

<p>هذه العملية المعقدة هي الأسلوب المعتاد في NgRx. والمطلوب منك فقط أن تعرف أنك تستدعي <code>saveEntities()</code> مع الـ <code>ChangeSet</code> والـ URL، ثم تنتظر حتى يُصدر الـ observable المُرجَع.</p></ngrx-docs-alert>

<h4 id="changeset" data-id="changeset"><em>ChangeSet</em></h4>
<p>واجهة (interface) <code>ChangeSet</code> بنية بسيطة فيها خاصية (property) واحدة أساسية هي
<code>changes</code>، وتحتوي على بيانات الـ entities المراد حفظها.</p><ngrx-code-example header="ChangeSet">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSet</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">T</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> any</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /** An array of ChangeSetItems to be processed in the array order */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  changes</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSetItem</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /**</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">   * An arbitrary, serializable object that should travel with the ChangeSet.</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">   * Meaningful to the ChangeSet producer and consumer. Ignored by NgRx Data.</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">   */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  extras</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> T</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  /** An arbitrary string, identifying the ChangeSet and perhaps its purpose */</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  tag</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<p>في صلبها الخاصية <code>changes</code>، وهي مصفوفة (array) من <code>ChangeSetItems</code> يصف كل عنصر فيها عملية تغيير تُنفَّذ على entity واحد أو أكثر من نوع معيّن.</p><p>مثلًا:</p><ul>
<li>يمكن لـ <code>ChangeSetAdd</code> أن يضيف 3 entities جديدة من نوع <code>Hero</code> إلى الـ entity collection الخاص بـ <code>Hero</code> في الخادم.</li>
<li>يمكن لـ <code>ChangeSetUpdate</code> أن يحدّث اثنين من entities <code>Villain</code> الموجودة.</li>
<li>يمكن لـ <code>ChangeSetDelete</code> أن يحذف entity من نوع <code>SideKick</code> بمفتاحه الأساسي.</li>
<li>يمكن لـ <code>ChangeSetUpsert</code> أن يضيف entities جديدتين من نوع <code>SuperPower</code> ويحدّث entity ثالثًا منها.</li>
</ul>
<p>هناك أربع <code>ChangeSetOperations</code></p><ngrx-code-example header="ChangeSetOperation">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> enum</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSetOperation</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Add </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'Add'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Delete </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'Delete'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Update </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'Update'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Upsert </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'Upsert'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="help">

<p>الـ <code>Upsert</code> طلب للتعامل مع الـ entities في <code>ChangeSetItem</code> على أنها إما entities جديدة <em>أو</em> تحديثات لـ entities <em>موجودة</em>.</p></ngrx-docs-alert>

<p>يتبع كل نوع من <code>ChangeSetItem</code> نمطًا مشابهًا لـ <code>ChangeSetAdd</code>.</p><ngrx-code-example header="ChangeSetAdd">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSetAdd</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">T</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#FFB871;--shiki-light:#986801"> any</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  op</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeSetOperation</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Add</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entityName</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entities</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> T</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<p>لكل أنواع <code>ChangeSetItem</code> الخصائص <code>op</code> و<code>entityName</code> و<code>entities</code>.
ولا تختلف جوهريًا إلا في طبيعة المصفوفة <code>entities</code> التي تقابل عملية التغيير:</p><ul>
<li>Add: الـ entities</li>
<li>Delete: المفاتيح الأساسية للـ entities المراد حذفها</li>
<li>Update: كائنات <code>Update<T></code> من NgRx Entity</li>
<li>Upsert: الـ entities</li>
</ul>
<h4 id="pessimistic---optimistic-save" data-id="pessimistic---optimistic-save">الحفظ المتحفظ / المتفائل</h4>
<p>تعمل الدالة <code>EntityCacheDispatcher.saveEntities</code> dispatch للـ action <code>SAVE_ENTITIES</code> (مع <code>ChangeSet</code> الخاص به) إلى الـ store، حيث يعالجه <code>EntityCacheReducer</code>.</p><p>إذا كان الـ action متحفظًا (pessimistic)، يضبط الـ reducer الـ flags <code>loading</code> للـ collection لكنه لا يحدّث الـ entities في الـ cache.
أما الـ reducer الخاص بالـ action <code>SAVE_ENTITIES_SUCCESS</code>، الذي يحمل الـ payload الخاص به الـ entities التي حُفظت بنجاح، فيحدّث الـ entities المخزنة في الـ cache.</p><p>وإذا كان الـ action متفائلًا (optimistic)، يطبّق الـ reducer التغييرات على الـ cache فورًا، قبل إرسالها إلى الخادم (server).</p><p>يمكنك تحديد &quot;optimistic&quot; أو &quot;pessimistic&quot; في المعامل (parameter) <code>options</code>.
وإذا لم تحدد هذا الخيار، تستخدم NgRx Data القيمة الافتراضية في
<code>EntityDispatcherDefaultOptions.optimisticSaveEntities</code>.
وهي <code>false</code> (متحفظ) افتراضيًا.</p><h4 id="specify-your-own-defaults" data-id="specify-your-own-defaults">تحديد القيم الافتراضية الخاصة بك</h4>
<p>يمكنك توفير قيم افتراضية بديلة.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  provide: </span><span style="color:#FFB871;--shiki-light:#986801">EntityDispatcherDefaultOptions</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  useValue: </span><span style="color:#FFB871;--shiki-light:#986801">myDispatcherDefaultOptions</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<h4 id="server" data-id="server">الخادم</h4>
<p>يجب أن يكون الـ API في الخادم (server) (المستقبِل المعتاد لـ <code>ChangeSet</code>) قادرًا على معالجة الطلب (request).
ولا تعرف NgRx Data إن كان الـ API يستطيع معالجة <code>ChangeSet</code> أم لا (ويشمل ذلك قدرته على التعامل مع upserts).</p><p>وكما هو الحال دائمًا، احرص على ألا ترسل إلا ما يستطيع الـ API في الخادم التعامل معه.</p><h4 id="entitycacheeffects" data-id="entitycacheeffects">EntityCacheEffects</h4>
<p>يمكنك التعامل بنفسك مع طلب (request) HTTP غير المتزامن (asynchronous) <em>لحفظ التغييرات</em>، بإجراء استدعاءاتك الخاصة إلى الخادم (server) بالطريقة التي تريدها.</p><p>يمكن لحلك استخدام <code>EntityCacheDispacher</code> لعمل dispatch للـ actions <code>SAVE_ENTITIES</code> و<code>SAVE_ENTITIES_SUCCESS</code> و<code>SAVE_ENTITIES_ERROR</code> من أجل تحديث الـ cache وإدارة <code>ChangeState</code> للـ entities الموجودة في <code>ChangeSet</code>.</p><p>والأفضل ربما أن تترك <code>EntityCacheEffects</code> تتولى ذلك عنك بطريقة مشابهة لـ <code>EntityEffects</code> في الإصدار 6 لحفظ entity واحد.</p><p>يستمع الـ effect <code>EntityCacheEffects.saveEntities$</code> إلى <code>SAVE_ENTITIES</code> ويرسل طلبًا إلى الـ URL المحدد عبر <code>EntityCacheDataService</code> (الجديد).
ثم يأخذ الاستجابة (response) ويعمل dispatch لـ <code>SAVE_ENTITIES_SUCCESS</code> أو <code>SAVE_ENTITIES_ERROR</code> بحسب الحال.</p><ngrx-docs-alert type="help">

<p>إذا فضّلت أن تتولى التواصل مع الخادم بنفسك،
يمكنك تعطيل <code>EntityCacheEffects</code> بتوفير تنفيذ فارغ (null) في <code>NgModule</code>، مثلًا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">{</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  provide: EntityCacheEffects: useValue: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-docs-alert>

<h4 id="entitycachedataservice" data-id="entitycachedataservice">EntityCacheDataService</h4>
<p>يبني الـ service <code>EntityCacheDataService</code> طلب POST الفعلي ويرسله إلى الـ URL الخاص بالـ API المعطى.</p><p>نتوقع ألا يدعم معظم منفذي الـ API في الخادم (server) بنية <code>Update</code> الخاصة بـ NgRx Entity داخل <code>ChangeSet</code>.
لذلك تستخرج الدالة <code>EntityCacheDataService.saveEntities()</code>
الخاصية <code>changes</code> من <code>Updates<T>[]</code> وترسلها إلى الخادم؛ ثم تعيد بناء <code>Updates<T>[]</code> من استجابة (response) الخادم، حتى يرى مستهلك NgRx Data للاستجابة بنى <code>Update</code> هذه.</p><p>وكما هو الحال دائمًا، يمكنك توفير تنفيذ بديل:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">{</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  provide: EntityCacheDataService: useClass: </span><span style="color:#FFB871;--shiki-light:#986801">MyCacheDataService</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
<h4 id="updating-the-store-with-server-response-data" data-id="updating-the-store-with-server-response-data">تحديث الـ store ببيانات استجابة الخادم</h4>
<p>إذا كان الحفظ متحفظًا (pessimistic)، يبقى <code>EntityCache</code> دون تغيير حتى يستجيب الخادم (server).
وتحتاج إلى النتائج من الخادم لتحديث الـ cache.</p><ngrx-docs-alert type="help">

<p>التغييرات موجودة في الـ cache أصلًا مع الحفظ المتفائل (optimistic).
لكن قد يكون الخادم أجرى تغييرات إضافية على البيانات،
وفي هذه الحالة تريد (إعادة) تطبيق بيانات استجابة الخادم على الـ cache.</p></ngrx-docs-alert>

<p>يُفترض أن يُرجع الـ API في الخادم بيانات كل الـ entities التي تغيّرت على
هيئة <code>ChangeSet</code>.</p><p>كثيرًا ما يعالج الخادم الـ entities المحفوظة دون أن يغيّرها،
فلا حاجة فعلية إلى أن يُرجع البيانات.
فالـ <code>ChangeSet</code> الأصلي للطلب (request) يحتوي على كل المعلومات اللازمة لتحديث الـ cache.
والرد بـ <code>"204-No Content"</code> بدلًا من ذلك يوفّر الوقت وعرض النطاق الترددي والمعالجة.</p><p>يمكن للخادم أن يرد بـ <code>"204-No Content"</code> ولا يُرجع شيئًا.
ويتعرّف <code>EntityCacheEffects</code> على هذه الحالة و
يُرجع action للنجاح <em>مشتقًا</em> من <code>ChangeSet</code> الطلب الأصلي.</p><p>إذا كان الحفظ متحفظًا، يُرجع action من النوع <code>SaveEntitiesSuccess</code> ومعه <code>ChangeSet</code> الأصلي في الـ payload.</p><p>وإذا كان الحفظ متفائلًا، فالتغييرات موجودة في الـ cache أصلًا ولا فائدة من تحديثه.
وبدلًا من ذلك يُرجع الـ effect observable من نوع merge يزيل الـ flags <code>loading</code>
لكل نوع entity في <code>CacheSet</code> الأصلي.</p><h4 id="new-entityops-for-multiple-entity-save" data-id="new-entityops-for-multiple-entity-save"><em>EntityOPs</em> جديدة لحفظ عدة entities</h4>
<p>عندما يرد الخادم (server) بـ <code>ChangeSet</code>، أو يعيد الـ effect استخدام <code>ChangeSet</code> الطلب الأصلي، يُرجع الـ effect action من النوع <code>SAVE_ENTITIES_SUCCESS</code> ومعه الـ <code>ChangeSet</code> في الـ payload.</p><p>لهذا الـ <code>ChangeSet</code> البنية نفسها الخاصة بالذي في الـ action <code>SAVE_ENTITIES</code>، الذي كان مصدر طلب (request) HTTP.</p><p>يحوّل <code>EntityCacheReducer</code> الخاصية <code>ChangeSet.changes</code> إلى
سلسلة من <code>EntityActions</code> موجهة إلى الـ reducers الخاصة بالـ entity collection.</p><p>لا يرى الـ <code>store</code> هذه الاستدعاءات للـ reducer أبدًا (ولن تراها في أدوات redux).
بل تُطبَّق بصورة متزامنة (synchronous) وبالتتابع على نسخة من الكائن (object) <code>EntityCache</code>.</p><p>بعد اختزال كل <code>ChangeSet.changes</code>، يُرجع <code>EntityCacheReducer</code> الـ <code>EntityCache</code> المحدّث، ويحصل <code>Store</code> في NgRx على الـ cache الجديد المحدّث بالكامل دفعة واحدة.</p><p>وهذا يعني أن الـ cache يكون في حالة (state) مستقرة، مع تحديث كل العلاقات، قبل أن تعلم أي شيفرة خارج الـ store بالتغييرات.</p><p>عندها ستُصدر كل <code>selectors$</code> الخاصة بالـ entities المتأثرة.</p><h4 id="new-entityops-for-multiple-entity-save" data-id="new-entityops-for-multiple-entity-save"><em>EntityOPs</em> جديدة لحفظ عدة entities</h4>
<p>وكما هو الحال دائمًا، تعرف الـ reducers الخاصة بالـ entity collection ما تفعله بناءً على <code>EntityAction.entityOp</code>.</p><p>قبل الإصدار 6.1، كانت <code>EntityOps</code> الخاصة بـ <em>save</em> تعمل مع entity واحد فقط.
ويضيف هذا الإصدار إلى <code>EntityOp</code> actions لحفظ عدة entities:
<code>SAVE_ADD_MANY...</code> و<code>SAVE_DELETE_MANY...</code> و<code>SAVE_UPDATE_MANY...</code> و<code>SAVE_UPSERT_MANY...</code>.</p><ngrx-docs-alert type="help">

<p>لا توجد <code>EntityCommands</code> مقابلة لهذه الـ ops لأن حفظ عدة entities يُعمل له dispatch (عبر الـ actions <code>SAVE_ENTITIES..</code>) إلى الـ reducer الخاص بـ <code>EntityCache</code>،
وليس إلى reducer خاص بـ collection (على الأقل في هذا الإصدار).</p></ngrx-docs-alert>

<h4 id="transactions" data-id="transactions">المعاملات</h4>
<p>تقع على عاتق الخادم (server) معالجة <code>ChangeSet</code> كمعاملة (transaction).
وهذا سهل إذا كان مخزن البيانات في الخادم قاعدة بيانات علائقية.</p><p>وإذا كان مخزن البيانات لديك لا يدعم المعاملات، فعليك أن تقرر ما إذا كانت ميزة حفظ عدة entities مناسبة لك.</p><p>في عميل (client) NgRx Data تكون "transactional" بمعنى أن النتيجة الناجحة التي يُرجعها الخادم تُطبَّق على الـ cache دفعة واحدة.
وإذا أرجع الخادم نتيجة خطأ فلا يُمس الـ cache.</p><p><strong><em>مهم</em></strong>: إذا حفظت بصورة متفائلة (optimistic)، تحدّث NgRx Data الـ cache <em>قبل</em> إرسال الطلب (request) إلى الخادم.</p><p><em>لا تتراجع</em> NgRx Data تلقائيًا عن تغييرات <code>EntityCache</code> عندما يفشل <em>الحفظ المتفائل</em>.</p><p>لكن لحسن الحظ، حدّثت الـ reducers الخاصة بالـ collection في NgRx Data الـ <code>ChangeState</code> للـ entities المتأثرة <em>قبل دمج</em> التغييرات في الـ cache (انظر <code>ChangeTracker</code> في NgRx Data).</p><p>لديك خيارات جيدة إذا فشل الحفظ.</p><ul>
<li>يمكنك <em>التراجع</em> باستخدام <code>ChangeTracker</code>.</li>
<li>يمكنك المحاولة مرة أخرى.</li>
<li>يمكنك إفشال التطبيق.</li>
</ul>
<p>دع تحليلك للفشل وقواعد العمل في تطبيقك ترشدان قرارك.</p><h4 id="cancellation" data-id="cancellation">الإلغاء</h4>
<p>يمكنك محاولة إلغاء الحفظ بعمل dispatch للـ action <code>SAVE_ENTITIES_CANCEL</code> مع
<strong>correlation id</strong> الخاص بـ <em>action الحفظ</em> الذي تريد إلغاءه.</p><p>يُخبر الوسيط (argument) الاختياري، وهو مصفوفة (array) <code>EntityNames</code>، الـ reducer الخاص بـ <code>EntityCache</code> بإيقاف الـ flags <code>loading</code>
للـ collections المسمّاة في تلك المصفوفة (وكان <code>SAVE_ENTITIES</code> قد شغّلتها).
ويمكنك أيضًا تقديم "سبب" للإلغاء والـ tag المعتاد للـ action.</p><p>يراقب الـ effect <code>EntityCacheEffects.saveEntitiesCancel$</code> هذا الـ action ويُمرَّر إلى
<code>EntityCacheEffects.saveEntities$</code>، حيث يمكنه محاولة إلغاء عملية الحفظ
أو على الأقل منع استجابة (response) الخادم (server) من تحديث الـ cache.</p><ngrx-docs-alert type="help">

<p>ليس واضحًا أن هذه فكرة جيدة في أي وقت.
فلا يمكنك أن تطلب من الخادم الإلغاء بهذه الطريقة، ولا أن تعرف هل حفظ الخادم أم لا.
كما لا يمكنك الاعتماد على معالجة طلب الإلغاء قبل أن يستلم العميل استجابة الخادم
ويطبّق التغييرات في الخادم أو على الـ cache.</p><p>إذا ألغيت قبل وصول نتائج الخادم، فلن يحاول <code>EntityCacheEffect</code> تحديث
الـ cache بنتائج الخادم التي تصل متأخرة.
وبدلًا من ذلك سيُصدر الـ effect الـ action <code>SAVE_ENTITIES_CANCELED</code>.
ويتجاهل الـ reducer الخاص بـ <code>EntityCache</code> هذا الـ action، لكن يمكنك الاستماع إليه بين الـ actions في الـ store،
وبذلك تعرف أن الإلغاء نفذ في العميل.</p></ngrx-docs-alert>
`;export{e as default};
