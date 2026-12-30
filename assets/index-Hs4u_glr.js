const e=`---
undefined
---

<ngrx-docs-alert type="help">

<p><strong><a href="guide/signals"><b>NgRx Signals</b></a> هو الخيار الافتراضي الجديد.</strong></p><p>يوصي فريق NgRx باستخدام مكتبة <code>@ngrx/signals</code> لإدارة الحالة المحلية في Angular.
ومع أن ComponentStore لا يزال مدعومًا، فإننا نشجّع على استخدام <code>@ngrx/signals</code> في المشاريع الجديدة، والتفكير في الـ migration في المشاريع القائمة.</p></ngrx-docs-alert>

<h1 id="ngrx-component-store" data-id="ngrx-component-store"><bdi dir="ltr">@ngrx/component-store</bdi></h1>
<p>مكتبة ComponentStore مستقلة (stand-alone) تساعد في إدارة الحالة المحلية، أي حالة الـ component. وهي بديل لأسلوب "الـ service مع الـ Subject" التفاعلي (reactive) القائم على الدفع (push-based).</p><h2 id="key-concepts" data-id="key-concepts">المفاهيم الأساسية</h2>
<ul>
<li>يجب تهيئة الحالة المحلية (local state)، لكن يمكن أن يتم ذلك بشكل كسول (lazily).</li>
<li>ترتبط الحالة المحلية عادةً بدورة حياة (lifecycle) component معيّن، وتُنظَّف عند تدمير ذلك الـ component.</li>
<li>يمكن لمستخدمي ComponentStore تحديث الحالة عبر <code>setState</code> أو <code>updater</code>، سواء بشكل أمري (imperatively) أو بتمرير observable.</li>
<li>يمكن لمستخدمي ComponentStore قراءة الحالة عبر <code>select</code> أو عبر <code>state$</code> في المستوى الأعلى. والـ selectors عالية الأداء.</li>
<li>يمكن لمستخدمي ComponentStore بدء الـ side effects عبر <code>effect</code>، المتزامنة وغير المتزامنة، وتغذيتها بالبيانات بشكل أمري أو تفاعلي.</li>
</ul>
<p>تجد تفاصيل <a href="guide/component-store/initialization">التهيئة</a> و<a href="guide/component-store/write">الكتابة</a> و<a href="guide/component-store/read">القراءة</a> من الحالة،
وإدارة <a href="guide/component-store/effect">الـ side effects</a> في الأقسام المقابلة من البنية.</p><h2 id="installation" data-id="installation">التثبيت</h2>
<p>تجد تعليمات التثبيت التفصيلية في صفحة <a href="guide/component-store/install">التثبيت</a>.</p><h2 id="ngrx-store-or-ngrx-component-store?" data-id="ngrx-store-or-ngrx-component-store?">الاختيار بين <bdi dir="ltr">@ngrx/store</bdi> و<bdi dir="ltr">@ngrx/component-store</bdi></h2>
<p>صُمّم الـ Global Store والـ Component Store لحل مشكلات مختلفة، ويمكن استخدام كل منهما بمعزل عن الآخر. تجد المقارنة التفصيلية في قسم <a href="guide/component-store/comparison">مقارنة بين ComponentStore وStore</a>.</p>`;export{e as default};
