# Router Actions {#router-actions}

يوفّر Router Store خمسة actions للتنقل يُعمل لها dispatch بترتيب محدد. ويحدّث الـ `routerReducer` الذي يوفّره Router Store حالته بأحدث حالة (state) للـ router تأتي من هذه الـ actions. ونوصي افتراضيًا باستخدام الدوال (functions) التي نوفّرها لإنشاء الـ actions.

## الـ actions {#actions}

### routerRequestAction {#routerrequestaction}

عند بداية كل تنقل، يعمل الـ router dispatch لـ action من نوع `ROUTER_REQUEST`.

### routerNavigationAction {#routernavigationaction}

أثناء التنقل، وقبل تشغيل أي guards أو resolvers، يعمل الـ router dispatch لـ action من نوع `ROUTER_NAVIGATION`.

إذا أردت أن يُعمل dispatch للـ `ROUTER_NAVIGATION` بعد تشغيل الـ guards أو الـ resolvers، فغيّر توقيت الـ action الخاص بالتنقل (Navigation Action Timing).

### routerNavigatedAction {#routernavigatedaction}

بعد نجاح التنقل، يعمل الـ router dispatch لـ action من نوع `ROUTER_NAVIGATED`.

### routerCancelAction {#routercancelaction}

عند إلغاء التنقل، مثلًا لأن أحد الـ guards يمنع المستخدم من الوصول إلى الصفحة المطلوبة، يعمل الـ router dispatch لـ action من نوع `ROUTER_CANCEL`.

يحتوي الـ action على حالة (state) الـ store قبل التنقل. ويمكنك استخدامها لاستعادة اتساق الـ store.

### routerErrorAction {#routererroraction}

عند حدوث خطأ أثناء التنقل، يعمل الـ router dispatch لـ action من نوع `ROUTER_ERROR`.

يحتوي الـ action على حالة (state) الـ store قبل التنقل. ويمكنك استخدامها لاستعادة اتساق الـ store.

<ngrx-docs-alert type="inform">

**ملاحظة:** يمكنك أيضًا الاستمرار في استخدام نوع الـ action (action type)، وهي الطريقة التي كانت معتمدة قبل ظهور الـ action creators في NgRx. وإذا كنت تبحث عن أمثلة على أنواع الـ actions، فزر التوثيق الخاص بـ [الإصدارات 7.x وما قبلها](https://v7.ngrx.io/guide/router-store/actions).

</ngrx-docs-alert>

## ترتيب الـ actions {#order-of-actions}

عند النجاح:

- `ROUTER_REQUEST`
- `ROUTER_NAVIGATION`
- `ROUTER_NAVIGATED`

عند الخطأ / الإلغاء (مع توقيت مبكر للـ action الخاص بالتنقل):

- `ROUTER_REQUEST`
- `ROUTER_NAVIGATION`
- `ROUTER_CANCEL` / `ROUTER_ERROR`

عند الخطأ / الإلغاء (مع توقيت متأخر للـ action الخاص بالتنقل):

- `ROUTER_REQUEST`
- `ROUTER_CANCEL` / `ROUTER_ERROR`
