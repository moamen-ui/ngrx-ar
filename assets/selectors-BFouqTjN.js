const s=`---
undefined
---

<h1 id="router-selectors" data-id="router-selectors">Router selectors</h1>
<p>توفّر الدالة <code>getRouterSelectors</code> في <code>@ngrx/router-store</code> دوال (functions) لاختيار المعلومات الشائعة من حالة (state) الـ router.</p><p>السلوك الافتراضي للدالة <code>getRouterSelectors</code> أنها تختار حالة الـ router من مفتاح الحالة <code>router</code>.
وإذا استُبدل إعداد حالة الـ router الافتراضي بمفتاح آخر، فإن <code>getRouterSelectors</code> تأخذ دالة selector لاختيار الجزء من الحالة الذي تُحفظ فيه حالة الـ router.
يوضح المثال أدناه كيفية توفير selector للمفتاح <code>router</code> في المستوى الأعلى من كائن (object) الحالة.</p><p><strong>ملاحظة:</strong> تعمل الدالة <code>getRouterSelectors</code> مع الـ <code>routerReducer</code> الذي يوفّره <code>@ngrx/router-store</code>. وإذا كنت تستخدم serializer مخصصًا (انظر <a href="guide/router-store/configuration#custom-router-state-serializer">تخصيص الـ serializer لحالة الـ router</a>)، فعليك توفير الـ selectors الخاصة بك.</p><p>الاستخدام:</p><ngrx-docs-alert type="help">

<p>يمكنك رؤية المثال الكامل على StackBlitz: <ngrx-docs-stackblitz name="router-store-selectors"></ngrx-docs-stackblitz></p></ngrx-docs-alert>

<h2 id="creating-a-selector-for-a-single-entity-with-id-as-route-param" data-id="creating-a-selector-for-a-single-entity-with-id-as-route-param">إنشاء selector لـ entity واحد يأتي الـ id الخاص به من معامل في الـ route</h2>
<ngrx-code-example header="router.selectors.ts" path="router-store-selectors/src/app/router.selectors.ts" region="routerSelectors">

</ngrx-code-example>

<ngrx-code-example header="car.reducer.ts" path="router-store-selectors/src/app/car/car.reducer.ts" region="carReducer">

</ngrx-code-example>

<ngrx-code-example header="car.selectors.ts" path="router-store-selectors/src/app/car/car.selectors.ts" region="carSelectors">

</ngrx-code-example>

<ngrx-code-example header="car.component.ts" path="router-store-selectors/src/app/car/car.component.ts" region="carComponent">

</ngrx-code-example>

<h2 id="extracting-all-params-in-the-current-route" data-id="extracting-all-params-in-the-current-route">استخراج كل المعاملات في الـ route الحالي</h2>
<p>يستخرج الـ selector <code>selectRouteParam{s}</code> المعاملات (parameters) من جزء الـ route الذي هو <strong>آخر ابن (leaf child)</strong> فقط.</p><p>ويعني ذلك أنه عند استخدام routes متداخلة (nested) مع Angular router (باستخدام الخاصية <code>children</code>)، لا تُستخرج إلا معاملات الورقة (leaf) الأخيرة في شجرة الـ URL المطابقة.</p><p>إذا عُرّفت الـ routes هكذا:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">[</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    path: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'my/:urlPath'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    component: </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">/* ... */</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    children: [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        path: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'is/:matched'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        component: </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">/* ... */</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span></code></pre>
<p>فإن استخدام <code>selectRouteParam{s}</code> سيجلب المعامل <code>matched</code> لكنه لن يجلب المعامل <code>urlPath</code>، لأنه غير موجود في ورقة من شجرة الـ URL.</p><p>وإذا لزم استخراج كل المعاملات في شجرة الـ URL (أي <code>urlPath</code> و<code>matched</code> معًا)، فيمكن استخدام الـ selector المخصص التالي. وهو يجمع معاملات كل الأجزاء في الـ route المطابق:</p><ngrx-code-example>

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Params</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/router'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createSelector</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> selectRouteNestedParams</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectRouter</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  (router) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    let</span><span style="color:#FFB871;--shiki-light:#986801"> currentRoute</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> router?.state?.root;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    let</span><span style="color:#FFB871;--shiki-light:#986801"> params</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Params</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {};</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    while</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (currentRoute?.firstChild) {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      currentRoute</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> currentRoute.firstChild;</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      params</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        ...</span><span style="color:#FFB871;--shiki-light:#986801">params</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">        ...</span><span style="color:#ABB2BF;--shiki-light:#383A42">currentRoute.params,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      };</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFB871;--shiki-light:#986801"> params</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#E06C75;--shiki-light:#8A5C00"> selectRouteNestedParam</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> (param</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    selectRouteNestedParams</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    (params) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFB871;--shiki-light:#986801"> params</span><span style="color:#FFACE6;--shiki-light:#A626A4"> &#x26;&#x26;</span><span style="color:#FFB871;--shiki-light:#986801"> params</span><span style="color:#ABB2BF;--shiki-light:#383A42">[</span><span style="color:#FFB871;--shiki-light:#986801">param</span><span style="color:#ABB2BF;--shiki-light:#383A42">]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  );</span></span></code></pre>
</ngrx-code-example>

<ngrx-docs-alert type="inform">

<p>احذر من استخدام أسلوب التجميع هذا عندما يوجد معاملان بالاسم نفسه في الـ route (مثل <code>my/:route/:id/with/another/:id</code>). لا يمكن الوصول إلا إلى القيمة الموجودة في أقصى اليمين، لأن القيم الموجودة إلى يسارها تُستبدل بها أثناء اجتياز الشجرة.</p></ngrx-docs-alert>
`;export{s as default};
