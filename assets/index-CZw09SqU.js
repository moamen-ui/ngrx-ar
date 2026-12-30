const t=`---
undefined
---

<h1 id="overview" data-id="overview">نظرة عامة</h1>
<p>يساعد <a href="https://eslint.org/" dir="ltr">ESLint</a> على فرض أفضل الممارسات وتجنّب المزالق الشائعة في التطبيقات.</p><p>ولا يختلف الـ plugin الخاص بـ NgRx عن ذلك، فهو يعزّز المفاهيم الأساسية لإنشاء مشاريع قابلة للصيانة.
ويتكوّن من <a href="#rules">القواعد</a> المجمّعة في <a href="#configurations">الإعدادات</a> الجاهزة لكل package من NgRx، لتوفير نقطة بداية سريعة.</p><p>افتراضيًا، تضبط كل القواعد مستوى الخطورة على <code>error</code>.
وتتضمن بعض القواعد أيضًا توصية أو إصلاحًا تلقائيًا باستخدام <code>ng lint --fix</code>.</p><h2 id="configuration-and-usage" data-id="configuration-and-usage">الإعداد والاستخدام</h2>
<h3 id="eslint-flat-config" data-id="eslint-flat-config">ESLint Flat Config</h3>
<p>يدعم الـ plugin الخاص بـ NgRx الإصدار 9 من ESLint وما بعده عبر ملفات flat config، مثل <code>eslint.config.js</code>.
ويمكن إضافة <a href="#configurations">الإعدادات</a> الجاهزة إلى المصفوفة (array) <code>extends</code>، ويمكن تجاوز القواعد عبر الخاصية (property) <code>rules</code>.</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> tseslint</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> require</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'typescript-eslint'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> ngrx</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> require</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'@ngrx/eslint-plugin'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">module</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#FFB871;--shiki-light:#986801">exports</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> tseslint.</span><span style="color:#E06C75;--shiki-light:#8A5C00">config</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  files: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">'**/*.ts'</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  extends: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Use all rules at once.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.all,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Or only import the rules for a specific package.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.store,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.effects,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.componentStore,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.operators,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.signals,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Include rules that require type information.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.allTypeChecked,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.effectsTypeChecked,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.signalsTypeChecked,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  rules: {</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Configure specific rules.</span></span>
<span class="line"><span style="color:#98C379;--shiki-light:#2F7D2E">    '@ngrx/with-state-no-arrays-at-root-level'</span><span style="color:#ABB2BF;--shiki-light:#383A42">: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'warn'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>القواعد التي تتطلب معلومات الأنواع تحتاج إلى ضبط <code>parserOptions</code>. للمزيد، انظر <a href="https://typescript-eslint.io/getting-started/typed-linting/">توثيق TypeScript ESLint</a>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> tseslint</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> require</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'typescript-eslint'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> ngrx</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> require</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'@ngrx/eslint-plugin'</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">module</span><span style="color:#ABB2BF;--shiki-light:#383A42">.</span><span style="color:#FFB871;--shiki-light:#986801">exports</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> tseslint.</span><span style="color:#E06C75;--shiki-light:#8A5C00">config</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  files: [</span><span style="color:#98C379;--shiki-light:#2F7D2E">'**/*.ts'</span><span style="color:#ABB2BF;--shiki-light:#383A42">],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  extends: [</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">    // Rules that require type information.</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.allTypeChecked,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.effectsTypeChecked,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">ngrx.configs.signalsTypeChecked,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  languageOptions: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    parserOptions: {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      projectService: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
<h2 id="rules" data-id="rules">القواعد</h2>
<!-- DO NOT EDIT, this table is automatically generated-->
<!-- RULES-CONFIG:START -->

<h3 id="component-store" data-id="component-store">component-store</h3>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>الوصف</th>
<th>الفئة</th>
<th>قابلة للإصلاح التلقائي</th>
<th>تقدّم اقتراحات</th>
<th>قابلة للضبط</th>
<th>تتطلب معلومات الأنواع</th>
</tr>
</thead>
<tbody><tr>
<td><a href="guide/eslint-plugin/rules/avoid-combining-component-store-selectors" dir="ltr"><bdi dir="ltr">@ngrx/avoid-combining-component-store-selectors</bdi></a></td>
<td>يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/avoid-mapping-component-store-selectors" dir="ltr"><bdi dir="ltr">@ngrx/avoid-mapping-component-store-selectors</bdi></a></td>
<td>تجنّب منطق التحويل (mapping) خارج مستوى الـ selector.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/require-super-ondestroy" dir="ltr"><bdi dir="ltr">@ngrx/require-super-ondestroy</bdi></a></td>
<td>عند تجاوز <code>ngOnDestroy()</code> في ComponentStore، استدعِ <code>super.ngOnDestroy()</code>.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/updater-explicit-return-type" dir="ltr"><bdi dir="ltr">@ngrx/updater-explicit-return-type</bdi></a></td>
<td>يجب أن يكون للـ <code>Updater</code> نوع إرجاع صريح.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
</tbody></table>
<h3 id="effects" data-id="effects">effects</h3>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>الوصف</th>
<th>الفئة</th>
<th>قابلة للإصلاح التلقائي</th>
<th>تقدّم اقتراحات</th>
<th>قابلة للضبط</th>
<th>تتطلب معلومات الأنواع</th>
</tr>
</thead>
<tbody><tr>
<td><a href="guide/eslint-plugin/rules/avoid-cyclic-effects" dir="ltr"><bdi dir="ltr">@ngrx/avoid-cyclic-effects</bdi></a></td>
<td>تجنّب الـ <code>Effect</code> الذي يُعيد إصدار الـ actions التي صفّاها.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>نعم</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-dispatch-in-effects" dir="ltr"><bdi dir="ltr">@ngrx/no-dispatch-in-effects</bdi></a></td>
<td>يجب ألا يستدعي الـ <code>Effect</code> الدالة <code>store.dispatch</code>.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-effects-in-providers" dir="ltr"><bdi dir="ltr">@ngrx/no-effects-in-providers</bdi></a></td>
<td>يجب ألا يُدرج الـ <code>Effect</code> ضمن الـ providers إذا كان مضافًا إلى <code>EffectsModule</code>.</td>
<td>مشكلة</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-multiple-actions-in-effects" dir="ltr"><bdi dir="ltr">@ngrx/no-multiple-actions-in-effects</bdi></a></td>
<td>يجب ألا يُرجع الـ <code>Effect</code> عدة actions.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>نعم</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-action-creator-in-of-type" dir="ltr"><bdi dir="ltr">@ngrx/prefer-action-creator-in-of-type</bdi></a></td>
<td>استخدام <code>action creator</code> داخل <code>ofType</code> أفضل من استخدام <code>string</code>.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-effect-callback-in-block-statement" dir="ltr"><bdi dir="ltr">@ngrx/prefer-effect-callback-in-block-statement</bdi></a></td>
<td>الـ block statement أسهل في تشخيص المشكلات.</td>
<td>اقتراح</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/use-effects-lifecycle-interface" dir="ltr"><bdi dir="ltr">@ngrx/use-effects-lifecycle-interface</bdi></a></td>
<td>تضمن أن تطبّق الأصناف واجهات دورة الحياة المقابلة لدوال دورة الحياة المصرّح عنها.</td>
<td>اقتراح</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
</tbody></table>
<h3 id="operators" data-id="operators">operators</h3>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>الوصف</th>
<th>الفئة</th>
<th>قابلة للإصلاح التلقائي</th>
<th>تقدّم اقتراحات</th>
<th>قابلة للضبط</th>
<th>تتطلب معلومات الأنواع</th>
</tr>
</thead>
<tbody><tr>
<td><a href="guide/eslint-plugin/rules/prefer-concat-latest-from" dir="ltr"><bdi dir="ltr">@ngrx/prefer-concat-latest-from</bdi></a></td>
<td>استخدم <code>concatLatestFrom</code> بدلًا من <code>withLatestFrom</code> لمنع تنفيذ الـ selector حتى عمل dispatch للـ <code>Action</code> الصحيح.</td>
<td>مشكلة</td>
<td>نعم</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
</tr>
</tbody></table>
<h3 id="signals" data-id="signals">signals</h3>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>الوصف</th>
<th>الفئة</th>
<th>قابلة للإصلاح التلقائي</th>
<th>تقدّم اقتراحات</th>
<th>قابلة للضبط</th>
<th>تتطلب معلومات الأنواع</th>
</tr>
</thead>
<tbody><tr>
<td><a href="guide/eslint-plugin/rules/enforce-type-call" dir="ltr"><bdi dir="ltr">@ngrx/enforce-type-call</bdi></a></td>
<td>يجب استدعاء الدالة <code>type</code>.</td>
<td>مشكلة</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-protected-state" dir="ltr"><bdi dir="ltr">@ngrx/prefer-protected-state</bdi></a></td>
<td>يُفضَّل أن تكون حالة (state) SignalStore محمية (protected).</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/signal-state-no-arrays-at-root-level" dir="ltr"><bdi dir="ltr">@ngrx/signal-state-no-arrays-at-root-level</bdi></a></td>
<td>يجب أن تقبل الدالة signalState سجلًا (record) أو قاموسًا (dictionary) كوسيط (argument) إدخال.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>نعم</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/signal-store-feature-should-use-generic-type" dir="ltr"><bdi dir="ltr">@ngrx/signal-store-feature-should-use-generic-type</bdi></a></td>
<td>يجب أن يعرّف الـ feature المخصص في SignalStore الذي يقبل مدخلًا نوعًا generic.</td>
<td>مشكلة</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/with-state-no-arrays-at-root-level" dir="ltr"><bdi dir="ltr">@ngrx/with-state-no-arrays-at-root-level</bdi></a></td>
<td>يجب أن تقبل الدالة withState سجلًا أو قاموسًا كوسيط إدخال.</td>
<td>مشكلة</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>نعم</td>
</tr>
</tbody></table>
<h3 id="store" data-id="store">store</h3>
<table>
<thead>
<tr>
<th>الاسم</th>
<th>الوصف</th>
<th>الفئة</th>
<th>قابلة للإصلاح التلقائي</th>
<th>تقدّم اقتراحات</th>
<th>قابلة للضبط</th>
<th>تتطلب معلومات الأنواع</th>
</tr>
</thead>
<tbody><tr>
<td><a href="guide/eslint-plugin/rules/avoid-combining-selectors" dir="ltr"><bdi dir="ltr">@ngrx/avoid-combining-selectors</bdi></a></td>
<td>يُفضَّل دمج الـ selectors على مستوى الـ selector نفسه.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/avoid-dispatching-multiple-actions-sequentially" dir="ltr"><bdi dir="ltr">@ngrx/avoid-dispatching-multiple-actions-sequentially</bdi></a></td>
<td>يُنصح بعمل dispatch لـ <code>Action</code> واحد فقط في كل مرة.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/avoid-duplicate-actions-in-reducer" dir="ltr"><bdi dir="ltr">@ngrx/avoid-duplicate-actions-in-reducer</bdi></a></td>
<td>يجب أن يعالج الـ <code>Reducer</code> الـ <code>Action</code> مرة واحدة.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/avoid-mapping-selectors" dir="ltr"><bdi dir="ltr">@ngrx/avoid-mapping-selectors</bdi></a></td>
<td>تجنّب منطق التحويل (mapping) خارج مستوى الـ selector.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/good-action-hygiene" dir="ltr"><bdi dir="ltr">@ngrx/good-action-hygiene</bdi></a></td>
<td>تضمن اتباع ممارسات جيدة لنظافة الـ actions (action hygiene).</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-multiple-global-stores" dir="ltr"><bdi dir="ltr">@ngrx/no-multiple-global-stores</bdi></a></td>
<td>يجب حقن store عام واحد فقط.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-reducer-in-key-names" dir="ltr"><bdi dir="ltr">@ngrx/no-reducer-in-key-names</bdi></a></td>
<td>تجنّب كلمة &quot;reducer&quot; في أسماء المفاتيح.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-store-subscription" dir="ltr"><bdi dir="ltr">@ngrx/no-store-subscription</bdi></a></td>
<td>يُفضَّل استخدام الـ pipe <code>async</code> على عمل subscribe في الـ <code>store</code>.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/no-typed-global-store" dir="ltr"><bdi dir="ltr">@ngrx/no-typed-global-store</bdi></a></td>
<td>لا ينبغي تحديد نوع الـ store العام.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/on-function-explicit-return-type" dir="ltr"><bdi dir="ltr">@ngrx/on-function-explicit-return-type</bdi></a></td>
<td>يجب أن يكون للدالة <code>On</code> نوع إرجاع صريح.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-action-creator-in-dispatch" dir="ltr"><bdi dir="ltr">@ngrx/prefer-action-creator-in-dispatch</bdi></a></td>
<td>استخدام <code>action creator</code> داخل <code>dispatch</code> أفضل من استخدام <code>object</code> أو <code>Action</code> القديم.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-action-creator" dir="ltr"><bdi dir="ltr">@ngrx/prefer-action-creator</bdi></a></td>
<td>استخدام <code>action creator</code> أفضل من استخدام <code>Action class</code>.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-inline-action-props" dir="ltr"><bdi dir="ltr">@ngrx/prefer-inline-action-props</bdi></a></td>
<td>يُفضَّل استخدام الأنواع المضمّنة (inline) بدلًا من الواجهات (interfaces) أو الأنواع (types) أو الأصناف (classes).</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-one-generic-in-create-for-feature-selector" dir="ltr"><bdi dir="ltr">@ngrx/prefer-one-generic-in-create-for-feature-selector</bdi></a></td>
<td>يُفضَّل استخدام generic واحد لتعريف الـ feature state.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefer-selector-in-select" dir="ltr"><bdi dir="ltr">@ngrx/prefer-selector-in-select</bdi></a></td>
<td>استخدام selector داخل <code>select</code> أفضل من استخدام <code>string</code> أو <code>props drilling</code>.</td>
<td>اقتراح</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/prefix-selectors-with-select" dir="ltr"><bdi dir="ltr">@ngrx/prefix-selectors-with-select</bdi></a></td>
<td>يجب أن يبدأ اسم الـ selector بالكلمة "select"، مثل "selectEntity".</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/select-style" dir="ltr"><bdi dir="ltr">@ngrx/select-style</bdi></a></td>
<td>يمكن استخدام الـ selector إما مع <code>select</code> بوصفها pipeable operator، أو باستدعائها مباشرة على الـ store.</td>
<td>اقتراح</td>
<td>نعم</td>
<td>لا</td>
<td>نعم</td>
<td>لا</td>
</tr>
<tr>
<td><a href="guide/eslint-plugin/rules/use-consistent-global-store-name" dir="ltr"><bdi dir="ltr">@ngrx/use-consistent-global-store-name</bdi></a></td>
<td>استخدم اسمًا متسقًا للـ store العام.</td>
<td>اقتراح</td>
<td>لا</td>
<td>نعم</td>
<td>نعم</td>
<td>لا</td>
</tr>
</tbody></table>
<!-- RULES-CONFIG:END -->

<h2 id="configurations" data-id="configurations">الإعدادات</h2>
<!-- DO NOT EDIT, this table is automatically generated-->
<!-- CONFIGURATIONS-CONFIG:START -->

<table>
<thead>
<tr>
<th>الاسم</th>
</tr>
</thead>
<tbody><tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/all-type-checked.ts" dir="ltr">all-type-checked</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/all.ts" dir="ltr">all</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/component-store.ts" dir="ltr">component-store</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/effects-type-checked.ts" dir="ltr">effects-type-checked</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/effects.ts" dir="ltr">effects</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/operators.ts" dir="ltr">operators</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/signals-type-checked.ts" dir="ltr">signals-type-checked</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/signals.ts" dir="ltr">signals</a></td>
</tr>
<tr>
<td><a href="https://github.com/ngrx/platform/blob/main/modules/eslint-plugin/src/configs/store.ts" dir="ltr">store</a></td>
</tr>
</tbody></table>
<!-- CONFIGURATIONS-CONFIG:END -->
`;export{t as default};
