# الـ actions {#actions}

الـ actions من اللبنات الأساسية في NgRx. فهي تعبّر عن _أحداث (events) فريدة_ تقع في أنحاء تطبيقك. من تفاعل المستخدم مع الصفحة، إلى التفاعل الخارجي عبر طلبات الشبكة، إلى التفاعل المباشر مع device APIs، تُوصف هذه الأحداث وغيرها بواسطة الـ actions.

## مقدمة {#introduction}

تُستخدم الـ actions في مجالات كثيرة من NgRx، فهي مدخلات ومخرجات للعديد من الأنظمة فيه. وهي تساعدك على فهم كيفية معالجة الأحداث (events) في تطبيقك. يقدّم هذا الدليل قواعد عامة وأمثلة لكتابة الـ actions في تطبيقك.

## واجهة Action {#the-action-interface}

يتكوّن `Action` في NgRx من واجهة (interface) بسيطة:

<ngrx-code-example header="Action Interface">

```ts
interface Action {
  type: string;
}
```

</ngrx-code-example>

للواجهة خاصية (property) واحدة فقط هي `type`، وتُمثَّل بسلسلة نصية (string). تُستخدم الخاصية `type` لوصف الـ action الذي سيُرسَل (dispatch) في تطبيقك. وتأتي قيمة هذه الخاصية بصيغة `[Source] Event`، وتُستخدم لتوضيح فئة الـ action والمكان الذي أُرسل منه. وتضيف خصائص إلى الـ action لتوفير سياق إضافي أو metadata له.

فيما يلي أمثلة على actions مكتوبة ككائنات (objects) JavaScript عادية (POJOs):

```json
{
  "type": "[Auth API] Login Success"
}
```

يصف هذا الـ action حدثًا (event) يُطلَق عند نجاح المصادقة بعد التفاعل مع API في الـ backend.

```json
{
  type: '[Login Page] Login',
  username: string;
  password: string;
}
```

يصف هذا الـ action حدثًا يُطلَق عندما ينقر المستخدم زر تسجيل الدخول في صفحة تسجيل الدخول لمحاولة مصادقته. ويُعرَّف اسم المستخدم وكلمة المرور كـ metadata إضافي يأتي من صفحة تسجيل الدخول.

## كتابة الـ actions {#writing-actions}

هناك بضع قواعد لكتابة actions جيدة في تطبيقك.

- مسبقًا: اكتب الـ actions قبل تطوير الميزات، لتفهم الميزة التي تُنفَّذ وتكوّن معرفة مشتركة بها.
- التقسيم: صنّف الـ actions بحسب مصدر الحدث (event).
- الكثرة: كتابة الـ actions قليلة التكلفة، وكلما كتبت منها أكثر عبّرت عن التدفقات في تطبيقك بصورة أفضل.
- الاعتماد على الأحداث: التقط _الأحداث_ **لا** _الأوامر_، لأنك تفصل بين وصف الحدث ومعالجته.
- الوصفية: قدّم سياقًا مخصصًا لحدث فريد مع معلومات أكثر تفصيلًا، يمكنك الاستفادة منها في تصحيح الأخطاء باستخدام أدوات المطوّر.

اتباع هذه الإرشادات يساعدك على تتبّع كيفية تدفق هذه الـ actions في تطبيقك.

لنلقِ نظرة على مثال لـ action يبدأ طلب (request) تسجيل الدخول.

<ngrx-code-example header="login-page.actions.ts">

```ts
import { createAction, props } from '@ngrx/store';

export const login = createAction(
  '[Login Page] Login',
  props<{ username: string; password: string }>()
);
```

</ngrx-code-example>

تُرجع الدالة `createAction` دالة (function) تُرجع عند استدعائها كائنًا (object) له شكل الواجهة (interface) `Action`. وتُستخدم الدالة `props` لتعريف أي metadata إضافي يلزم لمعالجة الـ action. وتوفّر الـ action creators طريقة متسقة وآمنة الأنواع (type-safe) لبناء الـ action الذي سيُرسَل.

استخدم الـ action creator لإرجاع `Action` عند الإرسال.

<ngrx-code-example header="login-page.component.ts">

```ts
onSubmit(username: string, password: string) {
    store.dispatch(login({ username: username, password: password }));
  }
```

</ngrx-code-example>

يستقبل الـ action creator المسمّى `login` كائنًا يحتوي على `username` و`password`، ويُرجع كائن JavaScript عاديًا فيه خاصية `type` قيمتها `[Login Page] Login`، مع `username` و`password` كخاصيتين (properties) إضافيتين.

يحمل الـ action المُرجَع سياقًا دقيقًا جدًا عن مصدره والحدث الذي وقع.

- تُحدَّد فئة الـ action داخل الأقواس المربعة `[]`.
- تُستخدم الفئة لتجميع الـ actions الخاصة بمجال معين، سواء كان صفحة component أو API في الـ backend أو API في المتصفح.
- يصف النص `Login` الذي يلي الفئة الحدث الذي وقع بهذا الـ action. وفي هذه الحالة نقر المستخدم زر تسجيل الدخول في صفحة تسجيل الدخول لمحاولة المصادقة باسم المستخدم وكلمة المرور.

<ngrx-docs-alert type="inform">

**ملاحظة:** يمكنك أيضًا كتابة الـ actions باستخدام action creators قائمة على الأصناف (classes)، وهي الطريقة التي كانت معتمدة قبل ظهور الـ action creators في NgRx. وإذا كنت تبحث عن أمثلة لـ action creators من هذا النوع، فزر التوثيق الخاص بـ [الإصدارات 7.x وما قبلها](https://v7.ngrx.io/guide/store/actions).

</ngrx-docs-alert>

## إرسال الـ actions عند تغيّر الـ signals {#dispatching-actions-on-signal-changes}

يمكنك أيضًا إرسال (dispatch) دوال (functions) تُرجع actions، وتُشتق قيم خصائصها (properties) من الـ signals:

<ngrx-code-example header="book.component.ts">

```ts
class BookComponent {
  bookId = input.required<number>();

  constructor(store: Store) {
    store.dispatch(() => loadBook({ id: this.bookId() })));
  }
}
```

</ngrx-code-example>

يُنفَّذ `dispatch` في البداية وفي كل مرة تتغيّر فيها `bookId`. وإذا استُدعي `dispatch` داخل injection context، فإن الـ signal يُتتبَّع حتى يُدمَّر الـ injection context. وفي المثال أعلاه يحدث ذلك عند تدمير `BookComponent`.

وعند استدعاء `dispatch` خارج injection context الخاص بالـ component، يُتتبَّع الـ signal على مستوى التطبيق طوال دورة حياته (lifecycle). ولضمان التنظيف الصحيح في هذه الحالة، مرّر الـ injector الخاص بالـ component إلى دالة الصنف (method) `dispatch`:

<ngrx-code-example header="book.component.ts">

```ts
class BookComponent {
  bookId = input.required<number>();
  injector = inject(Injector);
  store = inject(Store);

  ngOnInit() {
    // runs outside the injection context
    this.store.dispatch(() => loadBook({ id: this.bookId() }), {
      injector: this.injector,
    });
  }
}
```

</ngrx-code-example>

عند تمرير دالة إلى دالة الصنف `dispatch`، فإنها تُرجع `EffectRef`. وللتنظيف اليدوي، استدعِ دالة الصنف `destroy` على الـ `EffectRef`:

<ngrx-code-example header="book.component.ts">

```ts
class BookComponent {
  bookId = input.required<number>();
  loadBookEffectRef: EffectRef | undefined;
  store = inject(Store);

  ngOnInit() {
    // uses the injection context of Store, i.e. root injector
    this.loadBookEffectRef = this.store.dispatch(() =>
      loadBook({ id: this.bookId() })
    );
  }

  ngOnDestroy() {
    if (this.loadBookEffectRef) {
      // destroys the effect
      this.loadBookEffectRef.destroy();
    }
  }
}
```

</ngrx-code-example>

## الخطوات التالية {#next-steps}

مسؤولية الـ actions الوحيدة هي التعبير عن الأحداث (events) والنوايا الفريدة. تعرّف على كيفية معالجتها في الأدلة أدناه.

- [الـ reducers](guide/store/reducers)
- [الـ effects](guide/effects)
