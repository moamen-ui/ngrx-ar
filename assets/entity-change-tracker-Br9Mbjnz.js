const s=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entitychangetracker" data-id="entitychangetracker">EntityChangeTracker</h1>
<p>يتتبّع NgRx Data تغييرات الـ entity التي لم تُحفظ بعد على الخادم (server).
كما يحتفظ بـ"القيم الأصلية" لهذه التغييرات، ويمكنك التراجع عنها بواسطة <em>undo actions</em>.</p><p>يُعدّ تتبّع التغييرات والـ <em>undo</em> مهمين للتطبيقات التي تجري <em>عمليات حفظ متفائلة</em> (optimistic saves).</p><h2 id="optimistic-versus-pessimistic-save" data-id="optimistic-versus-pessimistic-save">الحفظ المتفائل مقابل الحفظ المتحفظ</h2>
<p>يخزّن <em>الحفظ المتفائل</em> (optimistic save) entity جديدًا أو معدَّلًا في الـ cache <em>قبل إرسال طلب (request) الحفظ إلى الخادم (server)</em>.
كما يزيل entity من الـ store <em>قبل إرسال طلب الحذف إلى الخادم</em>.</p><ngrx-docs-alert type="help">

<p>الخيار <code>EntityAction.isOptimistic</code> أحد خيارات <code>EntityActionOptions</code>. اضبطه لتجاوز السلوك المتفائل أو المتحفظ الافتراضي للـ action.</p></ngrx-docs-alert>

<p>يسهل بناء كثير من التطبيقات عندما تكون عمليات الحفظ "متفائلة"، لأن
التغييرات تصبح متاحة فورًا لشيفرة التطبيق التي تراقب selectors الـ entity collection.
فلا يضطر التطبيق إلى انتظار تأكيد نجاح عملية الـ entity على الخادم.</p><p>أما <em>الحفظ المتحفظ</em> (pessimistic save) فلا يحدّث الـ store حتى يؤكد الخادم نجاح الحفظ،
ثم يحوّل NgRx Data هذا التأكيد إلى action من نوع "SUCCESS" يحدّث الـ entity collection.
ومع الحفظ <em>المتحفظ</em> لن تكون التغييرات متاحة في الـ store قبل وصول هذا التأكيد.</p><p>قد تستغرق دورة التأكيد هذه (وغالبًا ستستغرق) وقتًا طويلًا، ولا بد أن يراعي التطبيق هذه الفجوة بطريقة ما.
يمكن للتطبيق أن "يجمّد" تجربة المستخدم (UX) (ربما بـ spinner من نوع modal وبـ guards للتنقل) حتى تكتمل دورة التأكيد.
وهذه شيفرة صعبة الكتابة، والـ race conditions فيها حتمية.
ومن الصعب أيضًا إخفاء هذه الفجوة عن المستخدم والحفاظ على استجابة تجربة المستخدم.</p><p>لا تظهر هذه المشكلة مع الحفظ المتفائل لأن البيانات المتغيرة تكون متاحة في الـ store فورًا.</p><ngrx-docs-alert type="help">

<p>يملك المطوّر دائمًا خيار انتظار تأكيد الحفظ المتفائل.
لكن بيانات الـ entity المتغيرة ستكون موجودة في الـ store أثناء ذلك الانتظار.</p></ngrx-docs-alert>

<h3 id="save-errors" data-id="save-errors">أخطاء الحفظ</h3>
<p>الجانب السلبي للحفظ المتفائل أن <em>الحفظ قد يفشل</em> لأسباب كثيرة، منها انقطاع الاتصال
وانتهاء المهلة ورفض الخادم (server) للطلب.</p><p>عندما يرفض العميل (client) أو الخادم طلب الحفظ،
يعمل <code>EntityEffect.persist$</code> في NgRx dispatch لـ action خطأ ينتهي بـ <code>_ERROR</code>.</p><p><strong>لا تفعل دوال (functions) الـ entity reducer الافتراضية أي شيء عند أخطاء الحفظ.</strong></p><p>لا توجد مشكلة إذا كانت العملية <em>متحفظة</em>.
فالـ entity collection لم يُحدَّث، ولا يوجد تعارض واضح بين حالة (state) الـ entity
في الـ collection وحالته على الخادم.</p><p>أما إذا كانت العملية <em>متفائلة</em>، فقد أُضيف الـ entity في الـ collection المخزّن في الـ cache أو أُزيل منه أو حُدّث.
ولم يعد الـ entity والـ collection متسقين مع الحالة على الخادم.</p><p>قد تكون هذه مشكلة لتطبيقك.
فإذا فشل الحفظ، لم يعد الـ entity في الـ cache يعكس بدقة حالة الـ entity على الخادم.
وقد يحدث ذلك لأسباب أخرى (مثل أن يغيّر مستخدم آخر البيانات نفسها)،
لكنك عند حدوث خطأ في الحفظ تكون على الأرجح غير متطابق مع الخادم، وينبغي أن تتمكن من فعل شيء حيال ذلك.</p><p>يمنح تتبّع التغييرات المطوّر خيار الاستجابة لخطأ الخادم
بعمل dispatch لـ <em>undo action</em> للـ entity (أو الـ entities)،
وبذلك يعيد الـ entity (أو الـ entities) إلى آخر حالة معروفة على الخادم.</p><p>الـ <em>undo</em> <strong>ليس</strong> تلقائيًا.
فقد تكون لديك استراتيجيات أخرى للتعافي من أخطاء الحفظ تحافظ على
التغييرات غير المحفوظة للمستخدم.
والأمر متروك لك في تحديد هل تعمل dispatch لأحد actions <code>UNDO_...</code> ومتى.</p><h2 id="change-tracking" data-id="change-tracking">تتبّع التغييرات</h2>
<p>يتتبّع NgRx Data حالة (state) تغيّر الـ entity في الخاصية <code>changeState</code> الخاصة بالـ entity collection.</p><p>عندما يكون تتبّع التغييرات مفعّلًا (وهذا هو الافتراضي)، تكون <code>changeState</code> <em>خريطة من المفتاح الأساسي إلى</em> <code>changeState</code>.</p><ngrx-docs-alert type="help">

<p>يمكنك تعطيل تتبّع التغييرات لـ action بعينه أو للـ entity collection كله، كما هو
موضح <a href="#disable-change-tracking">أدناه</a>.</p></ngrx-docs-alert>

<h3 id="changestate" data-id="changestate"><em>ChangeState</em></h3>
<p>تلتزم خريطة <code>changeState</code> بالواجهة (interface) التالية:</p><ngrx-code-example header="ChangeState">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeState</span><span style="color:#ABB2BF;--shiki-light:#383A42">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">T</span><span style="color:#ABB2BF;--shiki-light:#383A42">> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  changeType</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeType</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  originalValue</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> T</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#FFDCBE;--shiki-light:#016A97"> undefined</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> enum</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> ChangeType</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Unchanged, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// the entity has not been changed.</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Added, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// the entity was added to the collection</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Updated, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// the entity in the collection was updated</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  Deleted, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// the entity is scheduled for delete and was removed from collection.</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span></code></pre>
</ngrx-code-example>

<p>يصف <em>ChangeState</em> entity تغيّر منذ آخر قيمة معروفة له من الخادم.
وتخبرك الخاصية (property) <code>changeType</code> كيف تغيّر.</p><ngrx-docs-alert type="help">

<p>الحالة (state) <code>Unchanged</code> حالة <em>ضمنية</em>.
فلا تُسجَّل في الخاصية <code>changeState</code> الخاصة بالـ entity collection إلا الـ entities التي تغيّرت.
وإذا لم يكن مفتاح الـ entity موجودًا، فافترض أنه <code>Unchanged</code> وأنه لم يتغير منذ آخر مرة
استُرجع فيها من الخادم أو حُفظ عليه بنجاح.</p></ngrx-docs-alert>

<p><em>القيمة الأصلية</em> هي آخر قيمة معروفة من الخادم.
يحتفظ الكائن (object) <code>changeState</code> بـ_القيمة الأصلية_ للـ entity في حالتين (<em>اثنتين</em>) من هذه الحالات: <em>Updated</em> و_Deleted_.
أما الـ entity الـ <em>Unchanged</em> فقيمته الحالية هي قيمته الأصلية، فلا حاجة إلى تكرارها.
وقد لا تكون هناك قيمة أصلية لـ entity أُضيف إلى الـ entity collection ولم يُحفظ بعد.</p><h2 id="entityactions-and-change-tracking." data-id="entityactions-and-change-tracking.">الـ EntityActions وتتبّع التغييرات</h2>
<p>يُنشأ الـ entity collection بخريطة <code>changeState</code> فارغة.</p><h3 id="recording-a-change-state" data-id="recording-a-change-state">تسجيل حالة التغيّر</h3>
<p>تسجّل كثير من دوال (functions) الـ reducer الخاصة بـ <em>EntityOp</em> حالة (state) تغيّر الـ entity.
وبعد تسجيل الـ entity في <code>changeState</code>، لا يتغير عادةً <code>changeType</code> ولا <code>originalValue</code>.
فبعد أن يصبح الـ entity "added" أو "deleted" أو "updated" يبقى
كذلك حتى يُعمل له commit أو undo.</p><p>الحذف (remove) حالة خاصة لها قواعد خاصة.
<a href="#delete">انظر أدناه</a>.</p><p>فيما يلي أهم الـ <code>EntityOps</code> التي تسجّل entity في خريطة <code>changeState</code>:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Save operations when isOptimistic flag is true</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_ADD_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_ADD_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_DELETE_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_DELETE_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPDATE_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPDATE_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPSERT_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPSERT_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Cache operations</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">ADD_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">ADD_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">REMOVE_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">REMOVE_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UPDATE_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UPDATE_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UPSERT_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UPSERT_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span></code></pre>
</ngrx-code-example>

<h3 id="removing-an-entity-from-the-changestate-map." data-id="removing-an-entity-from-the-changestate-map.">إزالة entity من خريطة <em>changeState</em></h3>
<p>يُفترض أن الـ entity الذي لا يوجد له إدخال في خريطة <code>ChangeState</code> لم يتغير.</p><p>تزيل عمليتا الـ <em>commit</em> والـ <em>undo</em> إدخالات من <code>ChangeState</code>، ما يعني فعليًا أنها تصبح &quot;unchanged&quot;.</p><p>تزيل عمليات الـ <strong>commit</strong> الـ entities من <code>changeState</code> فحسب.
وليس لها أي تأثير آخر على الـ entity collection.</p><p>أما <a href="#undo">عمليات الـ <strong>undo</strong></a> فتستبدل الـ entities في الـ entity collection اعتمادًا على
المعلومات في خريطة <code>changeState</code>، فتعيدها إلى آخر حالة (state) معروفة لها على جانب الخادم، وتزيلها من خريطة <code>changeState</code>.
وتصبح هذه الـ entities "unchanged".</p><p>يتوقف الـ entity عن كونه في حالة تغيّر عندما يُرجع الخادم نسخة جديدة منه.
والعمليات التي تضع ذلك الـ entity في الـ store تزيله أيضًا من خريطة <code>changeState</code>.</p><p>فيما يلي العمليات التي تزيل entity محددًا أو أكثر من خريطة <code>changeState</code>.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">QUERY_ALL_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">QUERY_BY_KEY_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">QUERY_LOAD_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">QUERY_MANY_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_ADD_ONE_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_ADD_MANY_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_DELETE_ONE_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_DELETE_MANY_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPDATE_ONE_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPDATE_MANY_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPSERT_ONE_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">SAVE_UPSERT_MANY_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">COMMIT_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">COMMIT_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UNDO_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UNDO_MANY</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span></code></pre>
</ngrx-code-example>

<h3 id="operations-that-clear-the-changestate-map." data-id="operations-that-clear-the-changestate-map.">العمليات التي تفرّغ خريطة <em>changeState</em></h3>
<p>تعيد الـ <code>EntityOps</code> التي تستبدل كل entity في الـ entity collection أو تزيله ضبط <code>changeState</code> إلى كائن (object) فارغ أيضًا.
وتصبح كل الـ entities في الـ entity collection (إن وجدت) "unchanged".</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFB871;--shiki-light:#986801">ADD_ALL</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">QUERY_LOAD_SUCCESS</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">REMOVE_ALL</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">COMMIT_ALL</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">UNDO_ALL</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span></code></pre>
</ngrx-code-example>

<p>قد تفاجئك اثنتان منها.</p><ol>
<li><p>تُفسَّر <code>ADD_ALL</code> على أنها تحميل للـ cache من حالة (state) معروفة.
ويُفترض أن هذه الـ entities <em>لم تتغير</em>.
وإذا كان قصدك غير ذلك، فاستخدم <code>ADD_MANY</code>.</p></li>
<li><p>تُفسَّر <code>REMOVE_ALL</code> على أنها مسح للـ cache دون شيء للحفظ. وإذا كان قصدك غير ذلك، فاستخدم <em>removeMany</em>.</p></li>
</ol>
<p>يمكنك ضبط <code>changeState</code> (أو إعادة ضبطه) على أي قيمة بالعملية <code>EntityOp.SET_CHANGE_STATE</code>.</p><p>هذه عملية قوية جدًا ينبغي ألا تنفّذها إلا نادرًا.
وتفيد أكثر ما تفيد إذا أنشأت entity action خاصًا بك وكنت
تعدّل الـ entity collection بطريقة فريدة.</p><p><a id="undo"></a></p><h2 id="undo-(revert)-an-unsaved-change" data-id="undo-(revert)-an-unsaved-change">الـ <em>undo</em> (التراجع) عن تغيير لم يُحفظ</h2>
<p>أمامك خيارات كثيرة للتعامل مع خطأ حفظ متفائل.
أحدها التراجع عن تغيير الـ entity إلى آخر حالة (state) معروفة له على الخادم بعمل dispatch لـ action من نوع <em>undo</em>.</p><p>هناك ثلاث عمليات <code>EntityOps</code> من نوع <em>undo</em> تعيد الـ entities إلى حالتها السابقة:
<code>UNDO_ONE</code> و<code>UNDO_MANY</code> و<code>UNDO_ALL</code>.</p><p>في <code>UNDO_ONE</code> و<code>UNDO_MANY</code>، توجد معرّفات (ids) الـ entities المراد إعادتها في الـ payload الخاص بالـ action.</p><p>تعيد <code>UNDO_ALL</code> كل entity في خريطة <code>changeState</code>.</p><p>يُعاد كل entity على النحو التالي:</p><ul>
<li><p><code>ADDED</code> - يُزال من الـ entity collection ويُهمل</p></li>
<li><p><code>DELETED</code> - تُضاف <em>القيمة الأصلية</em> للـ entity المحذوف إلى الـ entity collection.
وإذا كان الـ entity collection مرتبًا، فسيوضع في مكانه المناسب.
وإذا لم يكن مرتبًا، فيُضاف إلى نهايته.</p></li>
<li><p><code>UPDATED</code> - يُحدَّث الـ entity collection بـ_القيمة الأصلية_ للـ entity.</p></li>
</ul>
<p>إذا حاولت عمل undo أو إعادة لـ entity ليس معرّفه في خريطة <code>changeState</code>، فإن الـ action يُتجاهل بصمت.</p><p><a id="delete"></a></p><h3 id="deleting-removing-entities" data-id="deleting-removing-entities">حذف الـ entities وإزالتها</h3>
<p>هناك قواعد خاصة لتتبّع التغييرات عند حذف entity من الـ entity collection أو إزالته منه</p><h4 id="added-entities" data-id="added-entities">الـ entities المضافة</h4>
<p>عندما تزيل أو تحذف entity "added"، يزيل متتبّع التغييرات هذا الـ entity من خريطة <code>changeState</code>، لأنه لا توجد حالة (state) على الخادم (server) يمكن إعادته إليها.</p><p>ينبغي أن تزيل دوال (functions) الـ reducer التي تحذف الـ entities وتزيلها الـ <em>entity المضاف</em> من الـ entity collection فورًا.</p><ngrx-docs-alert type="help">

<p>تزيل دوال الـ reducer الافتراضية للحذف والإزالة هذه الـ entities فورًا.</p></ngrx-docs-alert>

<p>وينبغي ألا ترسل طلبات HTTP DELETE إلى الخادم لأن هذه الـ entities غير موجودة عليه.</p><ngrx-docs-alert type="help">

<p>لا يرسل الـ effect الافتراضي <code>EntityEffects.persist$</code> طلبات HTTP DELETE لهذه الـ entities.</p></ngrx-docs-alert>

<h4 id="updated-entities" data-id="updated-entities">الـ entities المحدَّثة</h4>
<p>الـ entity المسجّل في خريطة <code>changeState</code> على أنه &quot;updated&quot;
يُعاد تصنيفه إلى &quot;deleted&quot;.
وتبقى قيمة <code>originalValue</code> كما هي.
والتراجع عن التغيير يعيد الـ entity إلى الـ entity collection بحالته قبل التحديث.</p><p><a id="merge-strategy"></a></p><h3 id="merge-strategies" data-id="merge-strategies">استراتيجيات الدمج</h3>
<p>يمكنك تحديد كيفية دمج NgRx Data للـ entities بعد استعلام أو حفظ أو عملية على الـ cache،
بضبط الخاصية (property) الاختيارية <code>mergeStrategy</code> في الـ entity action على واحدة من قيم الـ enum الثلاث التالية:</p><ol>
<li><p><code>IgnoreChanges</code> - تحديث الـ entities في الـ entity collection مع تجاهل تتبّع التغييرات كله في هذه العملية. ولا يُمسّ <code>changeState</code> الخاص بكل entity.</p></li>
<li><p><code>PreserveChanges</code> - تحدّث القيم الحالية للـ entities غير المتغيرة.
وفي كل entity متغير تحافظ على القيمة الحالية وتستبدل <code>originalValue</code> بالـ entity المدموج.
وهذا هو الافتراضي عند نجاح الاستعلام.</p></li>
<li><p><code>OverwriteChanges</code> - تستبدل الـ entities الحالية في الـ entity collection.
وفي كل entity مدموج تتخلص من <code>changeState</code> وتضبط <code>changeType</code> على &quot;unchanged&quot;.
وهذا هو الافتراضي عند نجاح الحفظ.</p></li>
</ol>
<p>تعطيل تتبّع التغييرات بـ <code>IgnoreChanges</code> هو الخيار الأكثر شيوعًا.</p><p><a id="disable-change-tracking"></a></p><h3 id="disable-change-tracking" data-id="disable-change-tracking">تعطيل تتبّع التغييرات</h3>
<p>يمكنك إلغاء تتبّع التغييرات للـ entity collection كله بضبط الخاصية (property) <code>noChangeTracking</code> للـ collection على <code>true</code> في <code>entityMetadata</code>.
وعندما تكون <code>true</code>، لا يتتبّع NgRx Data أي تغييرات لهذا الـ entity collection
وتبقى الخاصية <code>EntityCollection.changeState</code> كائنًا (object) فارغًا.</p><p>ويمكنك إلغاء تتبّع التغييرات لـ entity action <em>معيّن</em> بتمرير <code>mergeStrategy</code> في <code>EntityActionOptions</code> الاختيارية التي يمكنك تمريرها في الـ payload الخاص بالـ action.</p><blockquote>
<p>إذا لم تحدّد <code>MergeStrategy</code>، يستخدم NgRx Data القيمة الافتراضية لذلك الـ action.</p></blockquote>
<p>إذا كنت تعمل dispatch لـ action بواسطة <code>EntityDispatcher</code> ولا تريد تتبّع التغييرات فيه، فيمكنك كتابة شيء كهذا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> hero</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Hero</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { id: </span><span style="color:#FFB871;--shiki-light:#986801">42</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Francis'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">dispatcher.</span><span style="color:#E06C75;--shiki-light:#8A5C00">addOneToCache</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  mergeStrategy: MergeStrategy.IgnoreChanges,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
<p>ويمكنك أيضًا تمرير هذا الخيار إلى دوال (functions) facade مفيد من نوع <code>EntityCollectionService</code>، مثل <code>HeroService</code> المخصص لديك:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> hero</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Hero</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { id: </span><span style="color:#FFB871;--shiki-light:#986801">42</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Francis'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">heroService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">addOneToCache</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  mergeStrategy: MergeStrategy.IgnoreChanges,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
<p>وإذا أعددت الـ <code>EntityAction</code> مباشرة بواسطة <code>EntityActionFactory</code>، فقد يبدو الأمر هكذا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> hero</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Hero</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { id: </span><span style="color:#FFB871;--shiki-light:#986801">42</span><span style="color:#ABB2BF;--shiki-light:#383A42">, name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Francis'</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> payload</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityActionPayload</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entityName: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  entityOp: EntityOp.</span><span style="color:#FFB871;--shiki-light:#986801">ADD_ONE</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  data: </span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  mergeStrategy: MergeStrategy.IgnoreChanges,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // .. other options ..</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> action</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> factory.</span><span style="color:#E06C75;--shiki-light:#8A5C00">create</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">payload</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
`;export{s as default};
