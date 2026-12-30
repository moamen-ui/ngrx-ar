const o=`---
undefined
---

<h1 id="walkthrough" data-id="walkthrough">الدليل التفصيلي</h1>
<p>يستخدم المثال التالي المفاهيم الأساسية للـ store بتوسّع أكبر لإدارة الحالة (state) الخاصة بقائمة كتب، ويوضح كيف يمكن للمستخدم إضافة كتاب إلى مجموعته (collection) وإزالته منها داخل Angular component. لبناء المثال اتبع الخطوات في الشرح التالي.</p><p>المثال الكامل متاح على StackBlitz:</p><p><ngrx-docs-stackblitz name="store-walkthrough" embedded="true"></ngrx-docs-stackblitz></p><h2 id="tutorial" data-id="tutorial">الدرس التطبيقي</h2>
<ol>
<li>أنشئ مشروعًا جديدًا باستخدام <ngrx-docs-stackblitz name="ngrx-start"></ngrx-docs-stackblitz> وأنشئ مجلدًا باسم <code>book-list</code> داخل المجلد <code>src</code>. سيحتوي هذا المجلد على component قائمة الكتب لاحقًا في الشرح. وفي الوقت الحالي نبدأ بإضافة ملف باسم <code>book.ts</code> يصف الجوانب المختلفة للكتاب في قائمة الكتب.</li>
</ol>
<ngrx-code-example header="src/book-list/book.ts" path="store-walkthrough/src/book-list/book.ts">
</ngrx-code-example>

<ol>
<li>انقر بالزر الأيمن على المجلد <code>app</code> لإنشاء مجلد لإدارة الحالة باسم <code>state</code>. وداخل المجلد الجديد أنشئ ملفًا باسم <code>books.actions.ts</code> لوصف الـ actions الخاصة بالكتب. وتشمل هذه الـ actions جلب قائمة الكتب، وإضافة كتاب، وإزالة كتاب.</li>
</ol>
<ngrx-code-example header="src/state/books.actions.ts" path="store-walkthrough/src/state/books.actions.ts">
</ngrx-code-example>

<ol start="3">
<li>انقر بالزر الأيمن على المجلد <code>state</code> وأنشئ ملفًا جديدًا باسم <code>books.reducer.ts</code>. وداخل هذا الملف عرّف دالة (function) reducer تعالج جلب قائمة الكتب من الحالة (state) وتحدّثها تبعًا لذلك.</li>
</ol>
<ngrx-code-example header="src/state/books.reducer.ts" path="store-walkthrough/src/state/books.reducer.ts">
</ngrx-code-example>

<ol start="4">
<li>أنشئ ملفًا آخر باسم <code>collection.reducer.ts</code> في المجلد <code>state</code> لمعالجة الـ actions التي تغيّر مجموعة (collection) الكتب الخاصة بالمستخدم. عرّف دالة reducer تعالج الـ action الخاص بالإضافة بإلحاق معرّف (ID) الكتاب بالمجموعة، مع شرط لتجنب تكرار معرّفات الكتب. وعرّف الـ reducer نفسه ليعالج الـ action الخاص بالإزالة بتصفية مصفوفة (array) المجموعة بحسب معرّف الكتاب.</li>
</ol>
<ngrx-code-example header="src/state/collection.reducer.ts" path="store-walkthrough/src/state/collection.reducer.ts">
</ngrx-code-example>

<ol start="5">
<li>أضف الدالة <code>provideStore</code> إلى المصفوفة <code>providers</code> في <code>app.config.ts</code>، مع كائن (object) يحتوي على <code>books</code> و<code>booksReducer</code>، وكذلك <code>collection</code> و<code>collectionReducer</code>، اللذين يديران حالة قائمة الكتب والمجموعة. تسجّل الدالة <code>provideStore</code> الـ providers العامة اللازمة للوصول إلى <code>Store</code> في أنحاء تطبيقك.</li>
</ol>
<ngrx-code-example header="src/app.config.ts" path="store-walkthrough/src/app.config.ts">
</ngrx-code-example>

<ol start="6">
<li>أنشئ الـ selectors الخاصة بقائمة الكتب والمجموعة لنضمن الحصول على المعلومات الصحيحة من الـ store. وكما ترى، يجمع الـ selector المسمّى <code>selectBookCollection</code> بين اثنين من الـ selectors الأخرى لبناء القيمة التي يُرجعها.</li>
</ol>
<ngrx-code-example header="src/state/books.selectors.ts" path="store-walkthrough/src/state/books.selectors.ts">
</ngrx-code-example>

<ol start="7">
<li>في المجلد <code>book-list</code> نريد service يجلب البيانات اللازمة لقائمة الكتب من API. أنشئ في المجلد <code>book-list</code> ملفًا باسم <code>books.service.ts</code> يستدعي Google Books API ويُرجع قائمة بالكتب.</li>
</ol>
<ngrx-code-example header="src/book-list/books-service.ts" path="store-walkthrough/src/book-list/books-service.ts">
</ngrx-code-example>

<ol start="8">
<li>أضف الـ module المسمّى <code>HttpClient</code> باستخدام الـ provider المسمّى <code>provideHttpClient</code> في الملف <code>app.config.ts</code> لتتمكن من إرسال طلبات (requests) HTTP باستخدام <code>HttpClient</code>.</li>
</ol>
<ngrx-code-example header="src/app.config.ts" path="store-walkthrough/src/app.config.ts">
</ngrx-code-example>

<ol start="9">
<li>في المجلد نفسه (<code>book-list</code>) أنشئ <code>BookList</code> بالـ template التالي. وحدّث الصنف (class) <code>BookList</code> ليعمل dispatch للحدث (event) <code>add</code>.</li>
</ol>
<ngrx-code-example header="src/book-list/book-list.ts" path="store-walkthrough/src/book-list/book-list.ts">
</ngrx-code-example>

<ol start="10">
<li>أنشئ <em>Component</em> جديدًا باسم <code>book-collection</code> في المجلد <code>app</code>. وحدّث الـ template والصنف الخاصين بـ <code>BookCollection</code>.</li>
</ol>
<ngrx-code-example header="src/book-collection/book-collection.ts" path="store-walkthrough/src/book-collection/book-collection.ts">
</ngrx-code-example>

<ol start="11">
<li>أضف <code>BookList</code> و<code>BookCollection</code> إلى الـ template الخاص بـ <code>App</code>، وإلى الاستيرادات (imports) في <code>app.ts</code> أيضًا.</li>
</ol>
<ngrx-code-example header="src/app.ts" path="store-walkthrough/src/app.ts">
</ngrx-code-example>

<ol start="12">
<li>في الصنف <code>App</code> أضف الـ selectors والـ actions المقابلة التي سيُعمل لها dispatch عند استدعاء <code>add</code> أو <code>remove</code>. ثم اعمل subscribe إلى Google Books API لتحديث الحالة. (يُفضَّل على الأرجح أن تتولى هذا NgRx Effects، ويمكنك القراءة عنها <a href="guide/effects">هنا</a>. لكن NgRx Effects غير مضمَّنة في هذا المثال التوضيحي).</li>
</ol>
<ngrx-code-example header="src/app.ts" path="store-walkthrough/src/app.ts">
</ngrx-code-example>

<p>وهذا كل شيء! انقر زري الإضافة والإزالة لتغيير الحالة.</p><p>لنراجع ما فعلته:</p><ul>
<li>عرّفت actions للتعبير عن الأحداث.</li>
<li>عرّفت دالتي reducer لإدارة أجزاء مختلفة من الحالة.</li>
<li>سجّلت حاوية الحالة العامة المتاحة في أنحاء تطبيقك.</li>
<li>عرّفت الحالة، وكذلك selectors تجلب أجزاء محددة منها.</li>
<li>أنشأت اثنين من الـ components المنفصلة، وservice يجلب البيانات من Google Books API.</li>
<li>حقنت <code>Store</code> والـ service الخاص بـ Google Books API لعمل dispatch للـ actions واختيار الحالة الحالية.</li>
</ul>
`;export{o as default};
