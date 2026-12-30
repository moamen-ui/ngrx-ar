const s=`---
undefined
---

<h1 id="feature-creators" data-id="feature-creators">Feature Creators</h1>
<div class="video-container">
  <div class="video-responsive-wrapper">
    <iframe
      src="https://www.youtube.com/embed/bHw8SV4SNUU"
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      frameborder="0"
    ></iframe>
  </div>
</div>

<h2 id="what-is-an-ngrx-feature?" data-id="what-is-an-ngrx-feature?">ما هو الـ feature في NgRx؟</h2>
<p>هناك ثلاث لبنات أساسية لإدارة الحالة (state) العامة باستخدام <code>@ngrx/store</code>: الـ actions والـ reducers والـ selectors.
فلكل feature state نُنشئ reducer يعالج انتقالات الحالة بناءً على الـ actions التي عُمل لها dispatch،
وselectors للحصول على state slices من الـ feature state. كما نحتاج إلى تعريف اسم للـ feature لازم لتسجيل
الـ feature reducer في الـ store الخاص بـ NgRx. ولذلك يمكننا اعتبار الـ feature في NgRx تجميعًا لاسم الـ feature
والـ feature reducer والـ selectors الخاصة بالـ feature state المعيّن.</p><h2 id="using-feature-creator" data-id="using-feature-creator">استخدام feature creator</h2>
<p>تقلل الدالة (function) <code>createFeature</code> الشيفرة المتكررة في ملفات الـ selectors، إذ تولّد feature selector وselectors فرعية
لكل خاصية (property) من خصائص الـ feature state. وتستقبل كائنًا (object) يحتوي على اسم الـ feature والـ feature reducer كوسيط (argument) للإدخال:</p><ngrx-code-example header="books.reducer.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">createReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">on</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Book</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './book.model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> BookListPageActions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './book-list-page.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> BooksApiActions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './books-api.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  loading</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> boolean</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  loading: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> booksFeature</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'books'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  reducer: </span><span style="color:#E06C75;--shiki-light:#8A5C00">createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(BookListPageActions.enter, (state) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      loading: </span><span style="color:#56B6C2;--shiki-light:#0997B3">true</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    })),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(BooksApiActions.loadBooksSuccess, (state, { books }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      books</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      loading: </span><span style="color:#56B6C2;--shiki-light:#0997B3">false</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  name</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// feature name</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  reducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// feature reducer</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectBooksState</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// feature selector</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectBooks</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// selector for \`books\` property</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">  selectLoading</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">// selector for \`loading\` property</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">} </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#FFB871;--shiki-light:#986801"> booksFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span></code></pre>
</ngrx-code-example>

<p>يحتوي الكائن المنشأ بالدالة <code>createFeature</code> على اسم الـ feature والـ feature reducer وfeature selector،
وselector لكل خاصية من خصائص الـ feature state. تحمل كل الـ selectors المولَّدة البادئة "select"، ويحمل الـ feature selector
اللاحقة "State". في هذا المثال اسم الـ feature selector هو <code>selectBooksState</code>، حيث "books" هو اسم الـ feature.
وأسماء الـ selectors الفرعية هي <code>selectBooks</code> و<code>selectLoading</code>، بناءً على أسماء خصائص الـ feature state الخاصة بـ books.</p><p>يمكن استخدام الـ selectors المولَّدة بصورة مستقلة، أو لإنشاء selectors أخرى:</p><ngrx-code-example header="books.selectors.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createSelector</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './books.reducer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> selectBookListPageViewModel</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  booksFeature.selectBooks,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  booksFeature.selectLoading,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  (books, loading) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({ </span><span style="color:#FFB871;--shiki-light:#986801">books</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">loading</span><span style="color:#ABB2BF;--shiki-light:#383A42"> })</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">);</span></span></code></pre>
</ngrx-code-example>

<h2 id="providing-extra-selectors" data-id="providing-extra-selectors">توفير selectors إضافية</h2>
<p>يمكن استخدام <code>createFeature</code> أيضًا لتوفير selectors إضافية للـ feature state بالخيار <code>extraSelectors</code>:</p><ngrx-code-example header="books.feature.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">createReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">on</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Book</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './book.model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> BookListPageActions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './book-list-page.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  query</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  query: </span><span style="color:#98C379;--shiki-light:#2F7D2E">''</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> booksFeature</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'books'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  reducer: </span><span style="color:#E06C75;--shiki-light:#8A5C00">createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(BookListPageActions.search, (state, action) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      query: action.query,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  extraSelectors</span><span style="color:#ABB2BF;--shiki-light:#383A42">: ({ selectQuery, selectBooks }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    selectFilteredBooks: </span><span style="color:#E06C75;--shiki-light:#8A5C00">createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      selectQuery</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      selectBooks</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      (query, books) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        books.</span><span style="color:#E06C75;--shiki-light:#8A5C00">filter</span><span style="color:#ABB2BF;--shiki-light:#383A42">((book) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> book.title.</span><span style="color:#E06C75;--shiki-light:#8A5C00">includes</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#ABB2BF;--shiki-light:#383A42">))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    ),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  }),</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>يقبل الخيار <code>extraSelectors</code> دالة (function) تأخذ الـ selectors المولَّدة كوسائط (arguments) وتُرجع كائنًا (object) بكل الـ selectors الإضافية. ويمكننا استخدامه لتعريف أي عدد نحتاجه من الـ selectors الإضافية.</p><h3 id="reusing-extra-selectors" data-id="reusing-extra-selectors">إعادة استخدام الـ selectors الإضافية</h3>
<p>يمكن إعادة استخدام الـ selectors الإضافية بتعريف factory للـ <code>extraSelectors</code> على النحو التالي:</p><ngrx-code-example header="books.feature.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">createFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">createReducer</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">on</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Book</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './book.model'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#56B6C2;--shiki-light:#0997B3"> *</span><span style="color:#FFACE6;--shiki-light:#A626A4"> as</span><span style="color:#FFB871;--shiki-light:#986801"> BookListPageActions</span><span style="color:#FFACE6;--shiki-light:#A626A4"> from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './book-list-page.actions'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  query</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  query: </span><span style="color:#98C379;--shiki-light:#2F7D2E">''</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> booksFeature</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  name: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'books'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  reducer: </span><span style="color:#E06C75;--shiki-light:#8A5C00">createReducer</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">    initialState</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">    on</span><span style="color:#ABB2BF;--shiki-light:#383A42">(BookListPageActions.search, (state, action) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> ({</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">      ...</span><span style="color:#FFB871;--shiki-light:#986801">state</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      query: action.query,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    }))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  ),</span></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">  extraSelectors</span><span style="color:#ABB2BF;--shiki-light:#383A42">: ({ selectQuery, selectBooks }) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> selectFilteredBooks</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      selectQuery</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      selectBooks</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      (query, books) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">        books.</span><span style="color:#E06C75;--shiki-light:#8A5C00">filter</span><span style="color:#ABB2BF;--shiki-light:#383A42">((book) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> book.title.</span><span style="color:#E06C75;--shiki-light:#8A5C00">includes</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">query</span><span style="color:#ABB2BF;--shiki-light:#383A42">))</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    const</span><span style="color:#FFB871;--shiki-light:#986801"> selectFilteredBooksWithRating</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#E06C75;--shiki-light:#8A5C00"> createSelector</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span></span>
<span class="line"><span style="color:#FFB871;--shiki-light:#986801">      selectFilteredBooks</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">      (books) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> books.</span><span style="color:#E06C75;--shiki-light:#8A5C00">filter</span><span style="color:#ABB2BF;--shiki-light:#383A42">((book) </span><span style="color:#FFACE6;--shiki-light:#A626A4">=></span><span style="color:#ABB2BF;--shiki-light:#383A42"> book.ratingsCount </span><span style="color:#FFACE6;--shiki-light:#A626A4">>=</span><span style="color:#FFB871;--shiki-light:#986801"> 1</span><span style="color:#ABB2BF;--shiki-light:#383A42">)</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    );</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">    return</span><span style="color:#ABB2BF;--shiki-light:#383A42"> { </span><span style="color:#FFB871;--shiki-light:#986801">selectFilteredBooks</span><span style="color:#ABB2BF;--shiki-light:#383A42">, </span><span style="color:#FFB871;--shiki-light:#986801">selectFilteredBooksWithRating</span><span style="color:#ABB2BF;--shiki-light:#383A42"> };</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<h2 id="feature-registration" data-id="feature-registration">تسجيل الـ feature</h2>
<p>يمكن تسجيل الـ feature reducer في الـ store بتمرير كائن (object) الـ feature كاملًا إلى الدالة <code>StoreModule.forFeature</code>:</p><ngrx-code-example header="books.module.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">NgModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/core'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">StoreModule</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './books.reducer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">@</span><span style="color:#E06C75;--shiki-light:#8A5C00">NgModule</span><span style="color:#ABB2BF;--shiki-light:#383A42">({</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  imports: [StoreModule.</span><span style="color:#E06C75;--shiki-light:#8A5C00">forFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">})</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> class</span><span style="color:#FFDCBE;--shiki-light:#016A97"> BooksModule {}</span></span></code></pre>
</ngrx-code-example>

<h3 id="using-the-standalone-api" data-id="using-the-standalone-api">استخدام الـ Standalone API</h3>
<p>يمكن تسجيل الـ feature باستخدام الـ standalone APIs إذا كنت تشغّل تطبيق Angular بالاعتماد على ميزات standalone.</p><ngrx-code-example header="main.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">bootstrapApplication</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/platform-browser'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideStore</span><span style="color:#61AEEE;--shiki-light:#2B5DD7">, </span><span style="color:#FFB871;--shiki-light:#986801">provideState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">AppComponent</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './app.component'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './books.reducer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E06C75;--shiki-light:#8A5C00">bootstrapApplication</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">AppComponent</span><span style="color:#ABB2BF;--shiki-light:#383A42">, {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideStore</span><span style="color:#ABB2BF;--shiki-light:#383A42">(), </span><span style="color:#E06C75;--shiki-light:#8A5C00">provideState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">});</span></span></code></pre>
</ngrx-code-example>

<p>ويمكن أيضًا تسجيل الـ feature states في المصفوفة (array) <code>providers</code> ضمن إعدادات الـ route.</p><ngrx-code-example header="books-routes.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">Route</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@angular/router'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">provideState</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> '@ngrx/store'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">import</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> { </span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> } </span><span style="color:#FFACE6;--shiki-light:#A626A4">from</span><span style="color:#98C379;--shiki-light:#2F7D2E"> './books.reducer'</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">export</span><span style="color:#FFACE6;--shiki-light:#A626A4"> const</span><span style="color:#FFB871;--shiki-light:#986801"> routes</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Route</span><span style="color:#ABB2BF;--shiki-light:#383A42">[] </span><span style="color:#FFACE6;--shiki-light:#A626A4">=</span><span style="color:#ABB2BF;--shiki-light:#383A42"> [</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    path: </span><span style="color:#98C379;--shiki-light:#2F7D2E">'books'</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">    providers: [</span><span style="color:#E06C75;--shiki-light:#8A5C00">provideState</span><span style="color:#ABB2BF;--shiki-light:#383A42">(</span><span style="color:#FFB871;--shiki-light:#986801">booksFeature</span><span style="color:#ABB2BF;--shiki-light:#383A42">)],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  },</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">];</span></span></code></pre>
</ngrx-code-example>

<h2 id="restrictions" data-id="restrictions">القيود</h2>
<p>لا يمكن استخدام الدالة (function) <code>createFeature</code> مع الـ features التي تحتوي حالتها (state) على خصائص (properties) اختيارية.
أي يجب تمرير كل خصائص الحالة إلى كائن (object) الحالة الابتدائية.</p><p>فإذا كانت الحالة تحتوي على خصائص اختيارية:</p><ngrx-code-example header="books.reducer.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  activeBookId</span><span style="color:#FFACE6;--shiki-light:#A626A4">?:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>

<p>فيجب استبدال كل رمز اختياري (<code>?</code>) بـ <code>| null</code> أو <code>| undefined</code>:</p><ngrx-code-example header="books.reducer.ts">

<pre class="shiki shiki-themes ngrx-theme ngrx-theme-light" style="background-color:#rgba(0, 0, 0, 0.24);--shiki-light-bg:#f6f8fa;color:#abb2bf;--shiki-light:#383a42" tabindex="0"><code><span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">interface</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> Book</span><span style="color:#ABB2BF;--shiki-light:#383A42">[];</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  activeBookId</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#FFB871;--shiki-light:#986801"> string</span><span style="color:#FFACE6;--shiki-light:#A626A4"> |</span><span style="color:#FFDCBE;--shiki-light:#016A97"> null</span><span style="color:#ABB2BF;--shiki-light:#383A42">;</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // or activeBookId: string | undefined;</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#FFACE6;--shiki-light:#A626A4">const</span><span style="color:#FFB871;--shiki-light:#986801"> initialState</span><span style="color:#FFACE6;--shiki-light:#A626A4">:</span><span style="color:#61AEEE;--shiki-light:#2B5DD7"> State</span><span style="color:#FFACE6;--shiki-light:#A626A4"> =</span><span style="color:#ABB2BF;--shiki-light:#383A42"> {</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  books: [],</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">  activeBookId: </span><span style="color:#56B6C2;--shiki-light:#0997B3">null</span><span style="color:#ABB2BF;--shiki-light:#383A42">,</span></span>
<span class="line"><span style="color:#7D8595;font-style:italic;--shiki-light:#656670;--shiki-light-font-style:italic">  // or activeBookId: undefined,</span></span>
<span class="line"><span style="color:#ABB2BF;--shiki-light:#383A42">};</span></span></code></pre>
</ngrx-code-example>
`;export{s as default};
