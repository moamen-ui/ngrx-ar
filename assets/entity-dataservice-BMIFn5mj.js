const s=`---
undefined
---

<ngrx-docs-alert type="error">

<p>الـ package <code>@ngrx/data</code> في <a href="https://github.com/ngrx/platform/issues/4011" target="_blank">وضع الصيانة</a>.
التغييرات على هذا الـ package محدودة بإصلاحات الأخطاء الحرجة.</p></ngrx-docs-alert>

<h1 id="entity-dataservice" data-id="entity-dataservice">Entity DataService</h1>
<p>تتوقع مكتبة NgRx Data أن تحفظ بيانات الـ entity عبر استدعاءات إلى web API على نمط REST تتوفر فيه endpoints لكل نوع (type) من الـ entities.</p><p>يحتفظ <code>EntityDataService</code> بسجل (registry) لأصناف (classes) الـ service المخصصة لحفظ البيانات لنوع entity محدد.</p><p>وحين ترى مكتبة NgRx Data action خاصًا بـ <em>عملية حفظ</em> (persistence operation) لـ entity، تطلب من <code>EntityDataService</code> الـ data service المسجّل الذي ينفّذ استدعاءات HTTP لذلك النوع، وتستدعي الدالة (function) المناسبة فيه.</p><p>الـ data service نسخة (instance) من صنف ينفّذ <code>EntityCollectionDataService</code>.
وتدعم هذه الواجهة (interface) مجموعة أساسية من عمليات CRUD على الـ entity.
وكل دالة منها تُرجع <code>Observables</code>:</p><table>
<thead>
<tr>
<th>الدالة</th>
<th>المعنى</th>
<th>طريقة HTTP مع الـ endpoint</th>
</tr>
</thead>
<tbody><tr>
<td><code>add(entity: T): Observable<T>, httpOptions?: HttpOptions</code></td>
<td>إضافة entity جديد</td>
<td><code>POST</code> /api/hero/</td>
</tr>
<tr>
<td><code>delete(id: number</code> &#x7c; <code>string, httpOptions?: HttpOptions): Observable<number</code> &#x7c; <code>string></code></td>
<td>حذف entity بقيمة المفتاح الأساسي</td>
<td><code>DELETE</code> /api/hero/5</td>
</tr>
<tr>
<td><code>getAll(httpOptions?: HttpOptions): Observable<T[]></code></td>
<td>جلب كل نسخ هذا النوع من الـ entity</td>
<td><code>GET</code> /api/heroes/</td>
</tr>
<tr>
<td><code>getById(id: number</code> &#x7c; <code>string, httpOptions?: HttpOptions): Observable<T></code></td>
<td>جلب entity بمفتاحه الأساسي</td>
<td><code>GET</code> /api/hero/5</td>
</tr>
<tr>
<td><code>getWithQuery(queryParams: QueryParams</code> &#x7c; <code>string, httpOptions?: HttpOptions): Observable<T[]></code></td>
<td>جلب الـ entities التي تستوفي الاستعلام</td>
<td><code>GET</code> /api/heroes/?name=bombasto</td>
</tr>
<tr>
<td><code>update(update: Update<T>, httpOptions?: HttpOptions): Observable<T></code></td>
<td>تحديث entity موجود</td>
<td><code>PUT</code> /api/hero/5</td>
</tr>
<tr>
<td><code>upsert(entity: T, httpOptions?: HttpOptions): Observable<T></code></td>
<td>عمل upsert لـ entity (إذا كان الـ API يدعمه)</td>
<td><code>POST</code> /api/hero/5</td>
</tr>
</tbody></table>
<ngrx-docs-alert type="help">

<p>الـ <code>QueryParams</code> خريطة من <em>اسم المعامل (parameter) إلى قيمته</em>.
ويمكنك أيضًا تمرير سلسلة الاستعلام (query string) نفسها.
ويرمّز <code>HttpClient</code> كليهما بأمان إلى سلسلة استعلام مرمّزة.</p><p>الـ <code>Update<T></code> كائن (object) يضم مجموعة جزئية صارمة من خصائص (properties) الـ entity.
ويجب أن يتضمن الخصائص التي تشارك في المفتاح الأساسي (مثل <code>id</code>).
وقيم خصائص التحديث هي <em>الخصائص المراد تحديثها</em>؛
أما الخصائص غير المذكورة فتحتفظ بقيمها الحالية.</p><p>الـ <code>HttpOptions</code> كائن يحتوي على خصائص تُمرَّر إلى
طلبات http الخاصة بالـ data service. يستخدم <code>DefaultDataService</code> هذه البيانات لإنشاء <code>HttpHeaders</code> و<code>HttpParams</code>
ليمرّرهما إلى طلبات <code>HttpClient</code>. ويتيح هذا ضبط معاملات استعلام Http و/أو
ترويسات Http من واجهة <code>EntityCollectionDataService</code>.</p></ngrx-docs-alert>

<p>تُرجع دوال الـ data service الافتراضية الـ <code>Observables</code> التي تُرجعها دوال <code>HttpClient</code> المقابلة في Angular.</p><p>ينبغي أن يُرجع الـ API الخاص بك كائنًا بشكل نوع الإرجاع لكل دالة في الـ data service. فمثلًا: عند استدعاء <code>.add(entity)</code> ينبغي أن ينشئ الـ API
الـ entity ثم يُرجع الـ entity كاملًا بما يطابق <code>T</code>، لأنه القيمة التي ستُضبط سجلًّا في الـ store للمفتاح الأساسي
لذلك الـ entity. والدالة الوحيدة التي تختلف عن الباقي هي <code>delete</code>؛ فهي تتطلب نوع استجابة (response) هو المفتاح الأساسي للـ entity، أي <code>string | number</code>، بدلًا من الكائن الكامل <code>T</code> الذي حُذف.</p><ngrx-docs-alert type="help">

<p>إذا أنشأت بدائل خاصة بك للـ data service، فينبغي أن تُرجع <code>Observables</code> مشابهة.</p></ngrx-docs-alert>

<h2 id="register-data-services" data-id="register-data-services">تسجيل الـ data services</h2>
<p>سجل <code>EntityDataService</code> فارغ افتراضيًا.</p><p>يمكنك إضافة data services مخصصة إليه بإنشاء نسخ (instances) من أصنافها (classes) وتسجيلها في <code>EntityDataService</code> بإحدى طريقتين.</p><ol>
<li><p>تسجيل data service واحد باسم الـ entity بالدالة <code>registerService()</code>.</p></li>
<li><p>تسجيل عدة data services دفعة واحدة باستدعاء <code>registerServices</code> مع خريطة <em>اسم الـ entity/الـ service</em>.</p></li>
</ol>
<ngrx-docs-alert type="help">

<p>يمكنك إنشاء module واستيراده لتسجيل الـ data services المخصصة لديك، كما هو موضح في <a href="https://github.com/ngrx/platform/blob/main/modules/data/spec/dataservices/entity-data.service.spec.ts">اختبارات</a> الـ <em>EntityDataService</em></p></ngrx-docs-alert>

<p>إذا قررت تسجيل data service لـ entity، فاحرص على فعل ذلك <em>قبل</em> أن تطلب من NgRx Data تنفيذ عملية حفظ لذلك الـ entity.</p><p>وإلا فستنشئ مكتبة NgRx Data نسخة من الـ data service الافتراضي <code>DefaultDataService<T></code> لذلك النوع من الـ entity وتسجّلها.</p><h2 id="the-defaultdataservice" data-id="the-defaultdataservice">الـ <em>DefaultDataService</em></h2>
<p>لا يسجّل التطبيق التجريبي أي data services للـ entity.
بل يعتمد كليًا على <code>DefaultDataService</code> الذي ينشئه <code>DefaultDataServiceFactory</code> المحقون لكل نوع entity.</p><p>ينفّذ <code>DefaultDataService<T></code> استدعاءات على نمط REST إلى web API الخاص بالخادم (server) بواسطة <code>HttpClient</code> في Angular.</p><p>وهو يركّب عناوين HTTP URLs من مسار <em>root</em> (انظر <a href="#configuration">&quot;الإعدادات&quot;</a> أدناه) واسم الـ entity.</p><p>فمثلًا،</p><ul>
<li>إذا كانت عملية الحفظ هي حذف hero معرّفه id=42 <em>و</em></li>
<li>كان مسار الـ root هو <code>'api'</code> <em>و</em></li>
<li>كان اسم الـ entity هو <code>'Hero'</code>، <em>فإن</em></li>
<li>عنوان طلب (request) الـ DELETE سيكون <code>'api/hero/42'</code>.</li>
</ul>
<p>وحين تتعلق عملية الحفظ بعدة entities، يستبدل <code>DefaultDataService</code> اسم المورد (resource) بصيغة الجمع من اسم نوع الـ entity.</p><p>فالـ action <code>QUERY_ALL</code> لجلب كل الـ heroes ينتج عنه طلب HTTP GET إلى العنوان <code>'api/heroes'</code>.</p><p>لا يعرف <code>DefaultDataService</code> كيف يحوّل اسم نوع الـ entity إلى صيغة الجمع.
ولا يعرف حتى كيف ينشئ أسماء الموارد الأساسية.</p><p>إنه يعتمد على service محقون هو <code>HttpUrlGenerator</code> لإنتاج الـ endpoints المناسبة.
والتنفيذ الافتراضي لـ <code>HttpUrlGenerator</code> يعتمد بدوره على
service اسمه <code>Pluralizer</code> لإنتاج أسماء موارد الـ collection بصيغة الجمع.</p><p>يشرح دليل <a href="guide/data/entity-metadata#plurals" dir="ltr"><em>Entity Metadata</em></a>
كيفية ضبط الـ <code>Pluralizer</code> الافتراضي.</p><p><a id="configuration"></a></p><h3 id="configure-the-defaultdataservice" data-id="configure-the-defaultdataservice">ضبط الـ <em>DefaultDataService</em></h3>
<p>تبني الـ data services على مستوى الـ collection عناوين URL الخاصة بها لاستدعاءات HTTP. وهي تعتمد عادةً على معلومات إعدادات مشتركة، مثل جذر (root) عنوان كل مورد.</p><p>القيم المشتركة للإعدادات خاصة بالتطبيق في الغالب، وقد تختلف بحسب بيئة وقت التشغيل (runtime).</p><p>تعرّف مكتبة NgRx Data الـ <code>DefaultDataServiceConfig</code>
لنقل الإعدادات المشتركة إلى data service الخاص بـ entity collection.</p><p>أهم خاصية (property) إعداد هي <code>root</code>، وهي تُرجع <em>جذر</em> كل عنوان web API، أي الأجزاء التي تسبق اسم مورد الـ entity. وإذا كنت تستخدم API بعيدًا، فيمكن أن تتضمن هذه القيمة البروتوكول والنطاق والمنفذ ومسار الجذر، مثل <code>https://my-api-domain.com:8000/api/v1</code>.</p><p>القيمة الافتراضية لـ <code>DefaultDataService<T></code> هي <code>'api'</code>، فتنتج عناوين مثل <code>api/heroes</code>.</p><p>تحدد الخاصية <code>timeout</code> أقصى مدة (بالميلي ثانية) قبل أن تفقد عملية الحفظ في <em>ng-lib</em> الأمل في وصول رد من الخادم (server) وتلغي العملية. والقيمة الافتراضية هي <code>0</code>، أي أن الطلبات (requests) لا تنتهي مهلتها.</p><p>يحدد الخيار <code>delete404OK</code> ما يفعله الـ data service إذا ردّ الخادم على طلب DELETE بالرمز <code>404 - Not Found</code>.</p><p>عمومًا، عدم العثور على المورد المراد حذفه غير ضار،
ويمكنك توفير عناء تجاهل خطأ DELETE 404
بضبط هذا الخيار على <code>true</code>، وهي القيمة الافتراضية في <code>DefaultDataService<T></code>.</p><p>عند تشغيل تطبيق تجريبي محليًا، قد يستجيب الخادم أسرع مما سيفعل في بيئة الإنتاج. ويمكنك محاكاة العالم الحقيقي بضبط الخاصيتين <code>getDelay</code> و<code>saveDelay</code>.</p><h4 id="provide-a-custom-configuration" data-id="provide-a-custom-configuration">توفير إعدادات مخصصة</h4>
<p>أنشئ أولًا كائن (object) إعدادات مخصصًا من النوع <code>DefaultDataServiceConfig</code>:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> defaultDataServiceConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> DefaultDataServiceConfig</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  root: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'https://my-api-domain.com:8000/api/v1'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  timeout: </span><span style="color:#FFB871;--shiki-light:#986801">3000</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// request timeout</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
<p>ثم وفّره في <code>NgModule</code> يُحمَّل بنمط eager مثل <code>EntityStoreModule</code> في التطبيق النموذجي:</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [{ provide: </span><span style="color:#FFB871;--shiki-light:#986801">DefaultDataServiceConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42">, useValue: </span><span style="color:#FFB871;--shiki-light:#986801">defaultDataServiceConfig</span><span style="color:#ABB2BF;--shiki-light:#383A42"> }]</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span></code></pre>
<h2 id="custom-entitydataservice" data-id="custom-entitydataservice">الـ <em>EntityDataService</em> المخصص</h2>
<p>بينما توفّر مكتبة NgRx Data كائنًا (object) للإعدادات لتعديل جوانب معينة من <em>DefaultDataService</em>،
قد ترغب في مزيد من التخصيص لما يحدث عند حفظ بيانات collection معينة أو جلبها.</p><p>فمثلًا، قد تحتاج إلى تعديل الـ entities المجلوبة لتحويل السلاسل النصية (strings) إلى تواريخ، أو لإضافة خصائص (properties) إضافية إلى entity.</p><p>يمكنك فعل ذلك بإنشاء data service مخصص وتسجيله في <code>EntityDataService</code>.</p><p>ولتوضيح ذلك، يضيف التطبيق النموذجي الخاصية <code>dateLoaded</code> إلى الـ entity <code>Hero</code> لتسجيل وقت تحميل hero من الخادم (server) إلى الـ cache الخاص بالـ entities في الـ <em>NgRx store</em>.</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> Hero {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> name</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> saying</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  readonly</span><span style="color:#FFDCBE;--shiki-light:#016A97"> dateLoaded</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Date</span><span style="color:#FFDCBE;--shiki-light:#016A97">;</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
<p>ولدعم هذه الميزة، سننشئ صنف (class) <code>HeroDataService</code> يطبّق الواجهة (interface) <code>EntityCollectionDataService<T></code>.</p><p>في التطبيق النموذجي يشتق <code>HeroDataService</code> من <code>DefaultDataService<T></code> في NgRx Data للاستفادة من وظائفه الأساسية.
ولا يتجاوز (override) إلا ما يحتاجه فعلًا.</p><ngrx-code-example header="store/entity/hero-data-service.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Injectable</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">HttpClient</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/common/http'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  EntityCollectionDataService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  DefaultDataService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  HttpUrlGenerator</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  Logger</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  QueryParams</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">,</span></span>
<span class="line"><span style="color:#61AEEE;--shiki-light:#2B5DD7">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Observable</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'rxjs'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">map</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> 'rxjs/operators'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Hero</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '../../core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">Injectable</span><span style="color:#ABB2BF;--shiki-light:#383A42">()</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> HeroDataService </span><span style="color:#FFACE6;--shiki-light:#A626A4">extends</span><span style="color:#FFDCBE;--shiki-light:#016A97"> DefaultDataService&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    http</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HttpClient</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    httpUrlGenerator</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HttpUrlGenerator</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    logger</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Logger</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    super</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">http</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">httpUrlGenerator</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    logger.</span><span style="color:#E06C75;--shiki-light:#8A5C00">log</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Created custom Hero EntityDataService'</span><span style="color:#FFDCBE;--shiki-light:#016A97">);</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  getAll</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">[]> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> super</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">getAll</span><span style="color:#FFDCBE;--shiki-light:#016A97">()</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((heroes) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> heroes.</span><span style="color:#E06C75;--shiki-light:#8A5C00">map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((hero) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">mapHero</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">)))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  getById</span><span style="color:#FFDCBE;--shiki-light:#016A97">(id</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#FFB871;--shiki-light:#986801"> number</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> super</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">getById</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">id</span><span style="color:#FFDCBE;--shiki-light:#016A97">).</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#E06C75;--shiki-light:#8A5C00">map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((hero) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">mapHero</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">)));</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  getWithQuery</span><span style="color:#FFDCBE;--shiki-light:#016A97">(params</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> QueryParams</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Observable</span><span style="color:#FFDCBE;--shiki-light:#016A97">&#x3C;</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">[]> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#E06C75;--shiki-light:#8A5C00"> super</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">getWithQuery</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">params</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      .</span><span style="color:#E06C75;--shiki-light:#8A5C00">pipe</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">        map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((heroes) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#FFDCBE;--shiki-light:#016A97"> heroes.</span><span style="color:#E06C75;--shiki-light:#8A5C00">map</span><span style="color:#FFDCBE;--shiki-light:#016A97">((hero) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#E06C75;--shiki-light:#8A5C00"> this</span><span style="color:#FFDCBE;--shiki-light:#016A97">.</span><span style="color:#E06C75;--shiki-light:#8A5C00">mapHero</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">)))</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">      );</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  private</span><span style="color:#E06C75;--shiki-light:#8A5C00"> mapHero</span><span style="color:#FFDCBE;--shiki-light:#016A97">(hero</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">)</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Hero</span><span style="color:#FFDCBE;--shiki-light:#016A97"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#FFDCBE;--shiki-light:#016A97"> { </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#FFB871;--shiki-light:#986801">hero</span><span style="color:#FFDCBE;--shiki-light:#016A97">, dateLoaded: </span><span style="color:#FFACE6;--shiki-light:#A626A4">new</span><span style="color:#E06C75;--shiki-light:#8A5C00"> Date</span><span style="color:#FFDCBE;--shiki-light:#016A97">() };</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<p>يتدخل <code>HeroDataService</code> هذا في عمليات الـ <em>get</em> لضبط <code>Hero.dateLoaded</code> على الـ entities من نوع hero المجلوبة.
كما يخبر الـ logger عند إنشائه (انظر مخرجات الـ console في التطبيق النموذجي أثناء تشغيله).</p><p>وأخيرًا، يجب أن نخبر NgRx Data بهذا الـ data service الجديد.</p><p>يوفّر التطبيق النموذجي <code>HeroDataService</code> ويسجّله باستدعاء الدالة <code>registerService()</code> على <code>EntityDataService</code> في <em>entity store module</em> الخاص بالتطبيق:</p><ngrx-code-example header="store/entity-store.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">EntityDataService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/data'</span><span style="color:#ABB2BF;--shiki-light:#383A42">; </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// &#x3C;-- import the NgRx Data data service registry</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">HeroDataService</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './hero-data-service'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [ </span><span style="color:#FFACE6;--shiki-light:#A626A4">...</span><span style="color:#ABB2BF;--shiki-light:#383A42"> ],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [ </span><span style="color:#FFB871;--shiki-light:#986801">HeroDataService</span><span style="color:#ABB2BF;--shiki-light:#383A42"> ] </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// &#x3C;-- provide the data service</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> EntityStoreModule {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">  constructor</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    entityDataService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> EntityDataService</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    heroDataService</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> HeroDataService</span><span style="color:#FFDCBE;--shiki-light:#016A97">,</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  ) {</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">    entityDataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">registerService</span><span style="color:#FFDCBE;--shiki-light:#016A97">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#FFDCBE;--shiki-light:#016A97">, </span><span style="color:#FFB871;--shiki-light:#986801">heroDataService</span><span style="color:#FFDCBE;--shiki-light:#016A97">); </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// &#x3C;-- register it</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">  }</span></span>
<span class="line"><span style="color:#FFDCBE;--shiki-light:#016A97">}</span></span></code></pre>
</ngrx-code-example>

<h3 id="a-custom-dataservice" data-id="a-custom-dataservice">الـ <em>DataService</em> المخصص بالكامل</h3>
<p>لا يلزمك تجاوز أعضاء (members) <code>DefaultDataService</code>.
يمكنك كتابة بديل مخصص بالكامل يستعلم عن
الـ entities ويحفظها بأي آلية تختارها.</p><p>ويمكنك تسجيله بالطريقة نفسها ما دام يلتزم بالواجهة (interface).</p><pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// Register custom data service</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">entityDataService.</span><span style="color:#E06C75;--shiki-light:#8A5C00">registerService</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#98C379;--shiki-light:#2F7D2E">'Hero'</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">peculiarHeroDataService</span><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
`;export{s as default};
