# إضافات الـ Resource {#resource-extensions}

<ngrx-docs-alert type="inform">

الـ APIs في `@ngrx/signals/resource` معلَّمة حاليًا بأنها تجريبية. ويعني هذا أنها عرضة للتغيير، وقد تطرأ عليها تعديلات في الإصدارات القادمة دون إعلانات التغييرات الكاسرة (breaking changes) المعتادة، إلى أن تُعدّ مستقرة.

</ngrx-docs-alert>

إضافات الـ resource مجموعة من الأدوات لتخصيص سلوك الـ `Resource` في Angular بطريقة قابلة للتركيب وإعادة الاستخدام. فهي تغلّف resource موجودًا وتعدّل فقط الأجزاء من سلوكه التي يجب أن تتغير، مع الحفاظ التام على النوع (type) الأصلي للـ resource.

هناك متطلبان شائعان لا يمكن ضبطهما على مستوى الـ resource:

- **القيمة أثناء التحميل** - عندما يُعاد تحميل الـ resource، تعود `value()` إلى `undefined` إلى أن تصل البيانات الجديدة.
- **القيمة عند الخطأ** - عندما يدخل الـ resource حالة (state) الخطأ، تؤدي قراءة `value()` إلى رمي خطأ.

تعالج الدالة (function) `extendResource` مع الإضافات المضمّنة المتطلبين معًا، دون أن تفقد إمكانية الوصول إلى الـ APIs الخاصة بأنواع الـ resource الأكثر تحديدًا، مثل `WritableResource`.

## توسيع الـ Resource {#extending-a-resource}

تطبّق الدالة `extendResource` الإضافات على resource وتُرجعه محتفظًا بنوعه الأصلي. وهي تقبل الـ resource وسيطًا (argument) أول، تليه سلسلة الإضافات.

<ngrx-code-example>

```ts
import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withPreviousValueOnLoading,
  withValueOnError,
} from '@ngrx/signals/resource';

@Component({
  /* ... */
})
export class TodoList {
  readonly todosResource = extendResource(
    httpResource<Todo[]>(() => `/api/todos`),
    withPreviousValueOnLoading(),
    withValueOnError(undefined)
  );
}
```

</ngrx-code-example>

## الإضافات المضمّنة {#built-in-extensions}

الإضافات كائنات (objects) عادية فيها خاصية `type` من نوع symbol ودالة `apply` تستقبل الـ resource وتعدّل سلوكه في موضعه. وعندما تحمل عدة إضافات مطبّقة `type` نفسه، تكون الأولوية لآخرها.

### `withPreviousValueOnLoading` {#withpreviousvalueonloading}

تحتفظ بآخر قيمة مُسترجعة أثناء إعادة تحميل الـ resource، بدلًا من إعادتها إلى `undefined`.

<ngrx-code-example>

```ts
import { signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withPreviousValueOnLoading,
} from '@ngrx/signals/resource';

const page = signal(1);
const todosResource = extendResource(
  httpResource<Todo[]>(() => `/api/todos?page=${page()}`),
  withPreviousValueOnLoading()
);

// `value()` returns the previous page's data while the next page is loading,
// rather than `undefined`.
```

</ngrx-code-example>

### `withValueOnLoading` {#withvalueonloading}

تُرجع قيمة بديلة محددة أثناء تحميل الـ resource.

<ngrx-code-example>

```ts
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withValueOnLoading,
} from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => `/api/todos`),
  withValueOnLoading([])
);

// `value()` returns `[]` on initial load and on every subsequent reload.
```

</ngrx-code-example>

### `withPreviousValueOnError` {#withpreviousvalueonerror}

تُرجع آخر قيمة نجح استرجاعها عندما يدخل الـ resource حالة (state) الخطأ، بدلًا من رمي خطأ.

<ngrx-code-example>

```ts
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withPreviousValueOnError,
} from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => `/api/todos`),
  withPreviousValueOnError()
);

// If the request fails, `value()` returns whatever was successfully loaded
// before, rather than throwing an error.
```

</ngrx-code-example>

### `withValueOnError` {#withvalueonerror}

تُرجع قيمة بديلة محددة عندما يدخل الـ resource حالة (state) الخطأ، بدلًا من رمي خطأ.

<ngrx-code-example>

```ts
import { httpResource } from '@angular/common/http';
import {
  extendResource,
  withValueOnError,
} from '@ngrx/signals/resource';

const todosResource = extendResource(
  httpResource<Todo[]>(() => `/api/todos`),
  withValueOnError([])
);

// If the request fails, `value()` returns `[]` instead of throwing.
```

</ngrx-code-example>

## تسجيل الإضافات العامة {#registering-global-extensions}

تسجّل الدالة `provideResourceExtensions` إضافات لنطاق injector معيّن: التطبيق أو الـ route أو الـ component. وكل resource يُغلَّف بـ `extendResource` داخل هذا النطاق تُطبَّق عليه الإضافات المسجّلة تلقائيًا.

<ngrx-code-example>

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideResourceExtensions,
  withValueOnError,
} from '@ngrx/signals/resource';

bootstrapApplication(App, {
  providers: [provideResourceExtensions(withValueOnError(undefined))],
});
```

</ngrx-code-example>

مع وجود الإضافات العامة، يكفي تمرير الـ resource مباشرة إلى `extendResource` لتطبيقها:

```ts
@Component({
  /* ... */
})
export class TodoList {
  // Global extensions are applied automatically.
  readonly todosResource = extendResource(
    httpResource<Todo[]>(() => `/api/todos`)
  );
}
```

أما إضافات كل resource على حدة فتُلحَق بعد الإضافات العامة:

```ts
@Component({
  /* ... */
})
export class TodoList {
  // Global extensions run first, then `withPreviousValueOnLoading`.
  readonly todosResource = extendResource(
    httpResource<Todo[]>(() => `/api/todos`),
    withPreviousValueOnLoading()
  );
}
```

تدرك `provideResourceExtensions` النطاق الذي تعمل فيه، وتُدمج مع الإضافات المسجّلة في الـ injectors الأعلى. فيمكن وضع الإعدادات الافتراضية على مستوى التطبيق، ثم تحسينها على مستوى الـ route أو الـ component دون التخلي عن إعدادات الـ injector الأعلى.
