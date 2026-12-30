# الدليل التفصيلي {#walkthrough}

يستخدم المثال التالي المفاهيم الأساسية للـ store بتوسّع أكبر لإدارة الحالة (state) الخاصة بقائمة كتب، ويوضح كيف يمكن للمستخدم إضافة كتاب إلى مجموعته (collection) وإزالته منها داخل Angular component. لبناء المثال اتبع الخطوات في الشرح التالي.

المثال الكامل متاح على StackBlitz:

<ngrx-docs-stackblitz name="store-walkthrough" embedded="true"></ngrx-docs-stackblitz>

## الدرس التطبيقي {#tutorial}

1. أنشئ مشروعًا جديدًا باستخدام <ngrx-docs-stackblitz name="ngrx-start"></ngrx-docs-stackblitz> وأنشئ مجلدًا باسم `book-list` داخل المجلد `src`. سيحتوي هذا المجلد على component قائمة الكتب لاحقًا في الشرح. وفي الوقت الحالي نبدأ بإضافة ملف باسم `book.ts` يصف الجوانب المختلفة للكتاب في قائمة الكتب.

<ngrx-code-example header="src/book-list/book.ts" path="store-walkthrough/src/book-list/book.ts">
</ngrx-code-example>

1. انقر بالزر الأيمن على المجلد `app` لإنشاء مجلد لإدارة الحالة باسم `state`. وداخل المجلد الجديد أنشئ ملفًا باسم `books.actions.ts` لوصف الـ actions الخاصة بالكتب. وتشمل هذه الـ actions جلب قائمة الكتب، وإضافة كتاب، وإزالة كتاب.

<ngrx-code-example header="src/state/books.actions.ts" path="store-walkthrough/src/state/books.actions.ts">
</ngrx-code-example>

3. انقر بالزر الأيمن على المجلد `state` وأنشئ ملفًا جديدًا باسم `books.reducer.ts`. وداخل هذا الملف عرّف دالة (function) reducer تعالج جلب قائمة الكتب من الحالة (state) وتحدّثها تبعًا لذلك.

<ngrx-code-example header="src/state/books.reducer.ts" path="store-walkthrough/src/state/books.reducer.ts">
</ngrx-code-example>

4. أنشئ ملفًا آخر باسم `collection.reducer.ts` في المجلد `state` لمعالجة الـ actions التي تغيّر مجموعة (collection) الكتب الخاصة بالمستخدم. عرّف دالة reducer تعالج الـ action الخاص بالإضافة بإلحاق معرّف (ID) الكتاب بالمجموعة، مع شرط لتجنب تكرار معرّفات الكتب. وعرّف الـ reducer نفسه ليعالج الـ action الخاص بالإزالة بتصفية مصفوفة (array) المجموعة بحسب معرّف الكتاب.

<ngrx-code-example header="src/state/collection.reducer.ts" path="store-walkthrough/src/state/collection.reducer.ts">
</ngrx-code-example>

5. أضف الدالة `provideStore` إلى المصفوفة `providers` في `app.config.ts`، مع كائن (object) يحتوي على `books` و`booksReducer`، وكذلك `collection` و`collectionReducer`، اللذين يديران حالة قائمة الكتب والمجموعة. تسجّل الدالة `provideStore` الـ providers العامة اللازمة للوصول إلى `Store` في أنحاء تطبيقك.

<ngrx-code-example header="src/app.config.ts" path="store-walkthrough/src/app.config.ts">
</ngrx-code-example>

6. أنشئ الـ selectors الخاصة بقائمة الكتب والمجموعة لنضمن الحصول على المعلومات الصحيحة من الـ store. وكما ترى، يجمع الـ selector المسمّى `selectBookCollection` بين اثنين من الـ selectors الأخرى لبناء القيمة التي يُرجعها.

<ngrx-code-example header="src/state/books.selectors.ts" path="store-walkthrough/src/state/books.selectors.ts">
</ngrx-code-example>

7. في المجلد `book-list` نريد service يجلب البيانات اللازمة لقائمة الكتب من API. أنشئ في المجلد `book-list` ملفًا باسم `books.service.ts` يستدعي Google Books API ويُرجع قائمة بالكتب.

<ngrx-code-example header="src/book-list/books-service.ts" path="store-walkthrough/src/book-list/books-service.ts">
</ngrx-code-example>

8. أضف الـ module المسمّى `HttpClient` باستخدام الـ provider المسمّى `provideHttpClient` في الملف `app.config.ts` لتتمكن من إرسال طلبات (requests) HTTP باستخدام `HttpClient`.

<ngrx-code-example header="src/app.config.ts" path="store-walkthrough/src/app.config.ts">
</ngrx-code-example>

9. في المجلد نفسه (`book-list`) أنشئ `BookList` بالـ template التالي. وحدّث الصنف (class) `BookList` ليعمل dispatch للحدث (event) `add`.

<ngrx-code-example header="src/book-list/book-list.ts" path="store-walkthrough/src/book-list/book-list.ts">
</ngrx-code-example>

10. أنشئ _Component_ جديدًا باسم `book-collection` في المجلد `app`. وحدّث الـ template والصنف الخاصين بـ `BookCollection`.

<ngrx-code-example header="src/book-collection/book-collection.ts" path="store-walkthrough/src/book-collection/book-collection.ts">
</ngrx-code-example>

11. أضف `BookList` و`BookCollection` إلى الـ template الخاص بـ `App`، وإلى الاستيرادات (imports) في `app.ts` أيضًا.

<ngrx-code-example header="src/app.ts" path="store-walkthrough/src/app.ts">
</ngrx-code-example>

12. في الصنف `App` أضف الـ selectors والـ actions المقابلة التي سيُعمل لها dispatch عند استدعاء `add` أو `remove`. ثم اعمل subscribe إلى Google Books API لتحديث الحالة. (يُفضَّل على الأرجح أن تتولى هذا NgRx Effects، ويمكنك القراءة عنها [هنا](guide/effects). لكن NgRx Effects غير مضمَّنة في هذا المثال التوضيحي).

<ngrx-code-example header="src/app.ts" path="store-walkthrough/src/app.ts">
</ngrx-code-example>

وهذا كل شيء! انقر زري الإضافة والإزالة لتغيير الحالة.

لنراجع ما فعلته:

- عرّفت actions للتعبير عن الأحداث.
- عرّفت دالتي reducer لإدارة أجزاء مختلفة من الحالة.
- سجّلت حاوية الحالة العامة المتاحة في أنحاء تطبيقك.
- عرّفت الحالة، وكذلك selectors تجلب أجزاء محددة منها.
- أنشأت اثنين من الـ components المنفصلة، وservice يجلب البيانات من Google Books API.
- حقنت `Store` والـ service الخاص بـ Google Books API لعمل dispatch للـ actions واختيار الحالة الحالية.
