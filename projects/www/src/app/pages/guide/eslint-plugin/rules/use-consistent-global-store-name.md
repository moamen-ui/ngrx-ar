# use-consistent-global-store-name {#use-consistent-global-store-name}

استخدم اسمًا متسقًا للـ store العام.

- **النوع**: suggestion
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: نعم
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: نعم

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يجب استخدام اسم الـ store العام بصورة متسقة.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class ClassOne {
  constructor(private store: Store) {}
}

export class ClassTwo {
  constructor(private customersStore: Store) {}
}
```

</ngrx-code-example>

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
export class ClassOne {
  constructor(private store: Store) {}
}

export class ClassTwo {
  constructor(private store: Store) {}
}
```

</ngrx-code-example>

## إعداد القاعدة {#rule-config}

لضبط هذه القاعدة يمكنك تغيير `name` المفضّل للـ store العام.
والقيمة الافتراضية هي `store`.

لتغيير اسم الـ store العام استخدم:

```json
"rules": {
  "@ngrx/use-consistent-global-store-name": ["warn", "store$"]
}
```
