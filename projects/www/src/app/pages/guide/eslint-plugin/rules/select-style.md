# select-style {#select-style}

يمكن استخدام الـ selector إما مع `select` بوصفها pipeable operator، أو باستدعائها مباشرة على الـ store.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: نعم

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

هناك طريقتان لاختيار البيانات من الـ store: استخدام `this.store.select(selectorFn)`، أو استخدام الـ operator `this.store.pipe(select(selectorFn))`. وكلتاهما تُعدّ صحيحة، لكن الأولى مفضّلة لأنها تتطلب شيفرة أقل ولا تحتاج إلى استيراد الـ operator `selector`.

ولأن الاتساق مهم، تمنع هذه القاعدة استخدام الطريقتين معًا في المشروع نفسه.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  someData$ = this.store.select(someData);
  otherData$ = this.store.pipe(select(otherData));
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class Component {
  someData$ = this.store.select(someData);
  otherData$ = this.store.select(otherData);
}
```

</ngrx-code-example>

## إعداد القاعدة {#rule-config}

لضبط هذه القاعدة يمكنك تغيير النمط `mode` المفضّل لاستخدام الـ selectors، والقيم المسموحة هي `method` و`operator`.
والقيمة الافتراضية هي `method`.

لتفضيل صيغة **method** (`this.store.select(selector)`) استخدم:

```json
"rules": {
  "@ngrx/select-style": ["warn", "method"]
}
```

ولتفضيل صيغة **operator** (`this.store.pipe(select(selector))`) استخدم:

```json
"rules": {
  "@ngrx/select-style": ["warn", "operator"]
}
```
