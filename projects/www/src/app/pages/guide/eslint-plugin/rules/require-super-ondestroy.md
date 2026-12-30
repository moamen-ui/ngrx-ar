# require-super-ondestroy {#require-super-ondestroy}

عند تجاوز (override) الدالة `ngOnDestroy()` في الـ ComponentStore، استدعِ `super.ngOnDestroy()`.

- **النوع**: problem
- **قابلة للإصلاح التلقائي**: لا
- **تقدّم اقتراحات**: لا
- **تتطلب فحص الأنواع**: لا
- **قابلة للضبط**: لا

<!-- Everything above this generated, do not edit -->
<!-- MANUAL-DOC:START -->

## تفاصيل القاعدة {#rule-details}

تفرض هذه القاعدة أن أي صنف (class) يرث الصنف `ComponentStore` ويتجاوز الـ lifecycle hook `ngOnDestroy` يجب أن يتضمن استدعاءً لـ `super.ngOnDestroy()`. وهذا يضمن تنظيف الموارد التي يديرها الصنف `ComponentStore` بصورة صحيحة.

مثال على شيفرة **غير صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
@Injectable()
export class BooksStore
  extends ComponentStore<BooksState>
  implements OnDestroy
{
  // ... other BooksStore class members

  override ngOnDestroy(): void {
    this.cleanUp(); // custom cleanup logic
  }
}
```

</ngrx-code-example>

مثال على شيفرة **صحيحة** حسب هذه القاعدة:

<ngrx-code-example>

```ts
@Injectable()
export class BooksStore
  extends ComponentStore<BooksState>
  implements OnDestroy
{
  // ... other BooksStore class members

  override ngOnDestroy(): void {
    this.cleanUp();
    super.ngOnDestroy();
  }
}
```

</ngrx-code-example>
