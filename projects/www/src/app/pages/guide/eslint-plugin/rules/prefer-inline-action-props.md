# prefer-inline-action-props {#prefer-inline-action-props}

يُفضَّل استخدام الأنواع المضمّنة (inline) بدلًا من الواجهات (interfaces) أو الأنواع (types) أو الأصناف (classes).

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تحتوي كثير من الـ actions في أي مشروع يستخدم NgRx على props، ونحتاج إلى تعريف نوع الـ props للـ action عند تعريفه. وقد يبدو أن استخدام واجهات (interfaces) أو أنواع (types) مسمّاة لتعريف هذه الأنواع أفضل، لكنه في الواقع يحجب معناها عن المطوّر الذي يستخدمها. فالـ props الخاصة بالـ actions تشبه في جوهرها وسائط (arguments) الدالة (function)، ومن يستدعيها يحتاج إلى معرفة نوع البيانات المطلوب تمريرها بالضبط (وهذا يمنحه تجربة أفضل في الـ IDE).

ملاحظة: بعض أسماء الخصائص (properties) غير مسموح باستخدامها، مثل `type`

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export interface User {
  id: number;
  fullName: string;
}
export const addUser = createAction(
  '[Users] Add User',
  props<User>()
);
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export const addUser = createAction(
  '[Users] Add User',
  props<{ id: number; fullName: string }>()
);
// or
export const addUser = createAction(
  '[Users] Add User',
  props<{ user: User }>()
);
```

</ngrx-code-example>
