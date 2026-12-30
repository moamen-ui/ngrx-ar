# no-effects-in-providers {#no-effects-in-providers}

يجب ألا يُدرج الـ `Effect` ضمن الـ providers إذا كان مضافًا إلى `EffectsModule`.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: نعم
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

يجب إضافة صنف (class) الـ effect إلى `EffectsModule` باستخدام الدالتين `forRoot()` و`forFeature()` فقط، **وليس** بإضافة صنف الـ effect إلى الـ providers في Angular.

أمثلة على شيفرة **غير صحيحة** حسب هذه القاعدة:

مع `forRoot`:

<ngrx-code-example>

```ts
@NgModule({
  imports: [EffectsModule.forRoot([CustomersEffect])],
  providers: [CustomersEffect],
})
export class AppModule {}
```

</ngrx-code-example>

مع `forFeature`:

```ts
@NgModule({
  imports: [EffectsModule.forFeature([CustomersEffect])],
  providers: [CustomersEffect],
})
export class CustomersModule {}
```

أمثلة على شيفرة **صحيحة** حسب هذه القاعدة:

مع `forRoot`:

```ts
@NgModule({
  imports: [EffectsModule.forRoot([CustomersEffect])],
})
export class AppModule {}
```

مع `forFeature`:

<ngrx-code-example>

```ts
@NgModule({
  imports: [EffectsModule.forFeature([CustomersEffect])],
})
export class CustomersModule {}
```

</ngrx-code-example>

## للاستزادة {#further-reading}

- [EffectsModule API](api/effects/EffectsModule)
