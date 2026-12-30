# تكامل RxJS {#rxjs-integration}

لا يزال RxJS جزءًا رئيسيًا من NgRx ومن منظومة Angular، ويوفّر الـ package `@ngrx/signals` تكاملًا **اختياريًا** مع الـ APIs الخاصة بـ RxJS عبر الـ plugin المسمّى `rxjs-interop`.

## RxMethod {#rxmethod}

الدالة `rxMethod` هي دالة (function) factory من نوع standalone، صُمّمت لإدارة الـ side effects باستخدام الـ APIs الخاصة بـ RxJS.
تأخذ سلسلة من الـ operators في RxJS مُدخلًا، وتُرجع دالة تفاعلية (reactive).
ويمكن لهذه الدالة التفاعلية أن تقبل قيمة ثابتة، أو signal، أو دالة حساب (computation)، أو observable مُدخلًا.
ويمكن تحديد نوع المُدخل بتمرير generic إلى الدالة `rxMethod`.

<ngrx-code-example>

```ts
import { Component } from '@angular/core';
import { map, pipe, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  // 👇 This reactive method will have an input argument
  // of type `number | (() => number) | Observable<number>`.
  readonly logDoubledNumber = rxMethod<number>(
    // 👇 RxJS operators are chained together using the `pipe` function.
    pipe(
      map((num) => num * 2),
      tap(console.log)
    )
  );
}
```

</ngrx-code-example>

كل استدعاء للدالة التفاعلية يمرّر قيمة المُدخل عبر السلسلة التفاعلية.
وعند الاستدعاء بقيمة ثابتة، تُنفَّذ السلسلة التفاعلية مرة واحدة.

```ts
import { Component } from '@angular/core';
import { map, pipe, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  readonly logDoubledNumber = rxMethod<number>(
    pipe(
      map((num) => num * 2),
      tap(console.log)
    )
  );

  constructor() {
    this.logDoubledNumber(1);
    // console output: 2

    this.logDoubledNumber(2);
    // console output: 4
  }
}
```

وعند استدعاء الدالة التفاعلية بـ signal، تُنفَّذ السلسلة التفاعلية في كل مرة تتغير فيها قيمة الـ signal.

```ts
import { Component, signal } from '@angular/core';
import { map, pipe, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  readonly logDoubledNumber = rxMethod<number>(
    pipe(
      map((num) => num * 2),
      tap(console.log)
    )
  );

  constructor() {
    const num = signal(10);
    this.logDoubledNumber(num);
    // console output: 20

    num.set(20);
    // console output: 40
  }
}
```

وإلى جانب تمرير signal، يمكن تمرير دالة حساب ودمج عدة signals داخلها.

```ts
import { Component, signal } from '@angular/core';
import { map, pipe, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  readonly logSum = rxMethod<{ a: number; b: number }>(
    pipe(
      map(({ a, b }) => a + b),
      tap(console.log)
    )
  );

  constructor() {
    const num1 = signal(10);
    const num2 = signal(20);

    this.logSum(() => ({ a: num1(), b: num2() }));
    // console output: 30

    setTimeout(() => num1.set(30), 3_000);
    // console output after 3 seconds: 50
  }
}
```

وعند استدعاء الدالة التفاعلية بـ observable، تُنفَّذ السلسلة التفاعلية في كل مرة يُصدر فيها الـ observable قيمة جديدة.

```ts
import { Component } from '@angular/core';
import { interval, map, of, pipe, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  readonly logDoubledNumber = rxMethod<number>(
    pipe(
      map((num) => num * 2),
      tap(console.log)
    )
  );

  constructor() {
    const num1$ = of(100, 200, 300);
    this.logDoubledNumber(num1$);
    // console output: 200, 400, 600

    const num2$ = interval(2_000);
    this.logDoubledNumber(num2$);
    // console output: 0, 2, 4, 6, 8, 10, ... (every 2 seconds)
  }
}
```

افتراضيًا، يجب تنفيذ `rxMethod` داخل injection context.
وهي مرتبطة بدورة حياته (lifecycle)، وتُنظَّف تلقائيًا عند تدمير الـ injector.

### التعامل مع استدعاءات الـ API {#handling-api-calls}

تُعدّ `rxMethod` خيارًا ممتازًا للتعامل مع استدعاءات الـ API بطريقة تفاعلية.
يوضح المثال التالي كيفية استخدام `rxMethod` لجلب الكتاب بمعرّفه كلما تغيرت قيمة الـ signal المسمّى `selectedBookId`.

```ts
import { Component, inject, signal } from '@angular/core';
import { concatMap, filter, pipe } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';
import { Book } from './book';

@Component({
  /* ... */
})
export class BookList {
  readonly #booksService = inject(BooksService);

  readonly bookMap = signal<Record<string, Book>>({});
  readonly selectedBookId = signal<string | null>(null);

  readonly loadBookById = rxMethod<string | null>(
    pipe(
      filter((id) => !!id && !this.bookMap()[id]),
      concatMap((id) => {
        return this.#booksService.getById(id).pipe(
          tapResponse({
            next: (book) => this.addBook(book),
            error: console.error,
          })
        );
      })
    )
  );

  constructor() {
    // 👇 Load book by id whenever the `selectedBookId` value changes.
    this.loadBookById(this.selectedBookId);
  }

  addBook(book: Book): void {
    this.bookMap.update((bookMap) => ({
      ...bookMap,
      [book.id]: book,
    }));
  }
}
```

<ngrx-docs-alert type="inform">

للتعامل الآمن مع استجابات (responses) الـ API، يُوصى باستخدام الـ operator المسمّى `tapResponse` من الـ package `@ngrx/operators`.
اعرف المزيد عنه في دليل [tapResponse](guide/operators/operators#tapresponse).

</ngrx-docs-alert>

ويمكن أيضًا استخدام الدالة `rxMethod` لتعريف دوال (functions) تفاعلية للـ SignalStore.
تجد المزيد من التفاصيل في دليل [دوال الـ Store التفاعلية](guide/signals/signal-store#reactive-store-methods).

### دوال تفاعلية بلا وسائط {#reactive-methods-without-arguments}

لإنشاء دالة تفاعلية بلا وسائط (arguments)، يجب تحديد النوع `void` كـ generic للدالة `rxMethod`.

```ts
import { Component, inject, signal } from '@angular/core';
import { exhaustMap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { BooksService } from './books-service';
import { Book } from './book';

@Component({
  /* ... */
})
export class BookList {
  readonly #booksService = inject(BooksService);
  readonly books = signal<Book[]>([]);

  // 👇 Creating a reactive method without arguments.
  readonly loadAllBooks = rxMethod<void>(
    exhaustMap(() => {
      return this.#booksService.getAll().pipe(
        tapResponse({
          next: (books) => this.books.set(books),
          error: console.error,
        })
      );
    })
  );

  constructor() {
    this.loadAllBooks();
  }
}
```

### الدوال التفاعلية والتسلسلات الهرمية للـ injectors {#reactive-methods-and-injector-hierarchies}

يختلف سلوك التنظيف في الدوال (functions) التفاعلية عندما تُنشأ وتُستدعى عبر تسلسلات injector مختلفة.

إذا استُدعيت الدالة التفاعلية داخل injection context تابع، يُنظَّف الاستدعاء تلقائيًا عند تدمير الـ injector التابع.
أما إذا جرى الاستدعاء خارج injection context التابع، فيلزم تمرير مرجع الـ injector التابع صراحةً لضمان التنظيف الصحيح. وإلا فسيحدث التنظيف عند تدمير الـ injector الأعلى الذي هُيّئت فيه الدالة التفاعلية.

```ts
import {
  Component,
  inject,
  Injectable,
  Injector,
  OnInit,
} from '@angular/core';
import { tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Injectable({ providedIn: 'root' })
export class NumbersService {
  readonly log = rxMethod<number>(tap(console.log));
}

@Component({
  /* ... */
})
export class Numbers implements OnInit {
  readonly #injector = inject(Injector);
  readonly #numbersService = inject(NumbersService);

  constructor() {
    const num1$ = interval(1_000);
    // 👇 Automatic cleanup when component is destroyed.
    this.#numbersService.log(num1$);
  }

  ngOnInit(): void {
    const num2$ = interval(2_000);
    // 👇 Requires injector for cleanup when component is destroyed.
    this.#numbersService.log(num2$, { injector: this.#injector });
  }
}
```

<ngrx-docs-alert type="warn">

استدعاء دالة تفاعلية بـ signal أو بدالة حساب أو بـ observable خارج injection context دون تمرير injector صراحةً أمر مهمل (deprecated). وفي إصدار مستقبلي سيرمي هذا الاستدعاء خطأ. إما أن تستدعيها داخل injection context (مثل الـ constructor أو مُهيّئ الحقل)، وإما أن تمرّر injector صراحةً عبر معامل (parameter) الإعدادات.

</ngrx-docs-alert>

### التنظيف اليدوي {#manual-cleanup}

إذا احتاجت دالة (function) تفاعلية إلى التنظيف قبل تدمير الـ injector، يمكن إجراء التنظيف يدويًا باستدعاء `destroy`.

```ts
import { Component } from '@angular/core';
import { interval, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  readonly logNumber = rxMethod<number>(tap(console.log));

  constructor() {
    const num1$ = interval(500);
    const num2$ = interval(1_000);

    this.logNumber(num1$);
    this.logNumber(num2$);

    setTimeout(() => {
      // 👇 Destroy the reactive method after 3 seconds.
      this.logNumber.destroy();
    }, 3_000);
  }
}
```

عند الاستدعاء، تُرجع الدالة التفاعلية كائنًا (object) فيه `destroy`.
وهذا يتيح تنظيف استدعاء محدد يدويًا، مع بقاء الاستدعاءات الأخرى للدالة التفاعلية نشطة إلى أن يُدمَّر الـ injector المقابل.

```ts
import { Component } from '@angular/core';
import { interval, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers {
  readonly logNumber = rxMethod<number>(tap(console.log));

  constructor() {
    const num1$ = interval(500);
    const num2$ = interval(1_000);

    const num1Ref = this.logNumber(num1$);
    const num2Ref = this.logNumber(num2$);

    setTimeout(() => {
      // 👇 Destroy the first reactive method call after 2 seconds.
      num1Ref.destroy();
    }, 2_000);
  }
}
```

### التهيئة خارج injection context {#initialization-outside-of-injection-context}

يمكن تهيئة الدالة (function) التفاعلية خارج injection context بتمرير injector وسيطًا (argument) ثانيًا إلى الدالة `rxMethod`.

<ngrx-code-example>

```ts
import { Component, inject, Injector, OnInit } from '@angular/core';
import { tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

@Component({
  /* ... */
})
export class Numbers implements OnInit {
  readonly #injector = inject(Injector);

  ngOnInit(): void {
    const logNumber = rxMethod<number>(tap(console.log), {
      injector: this.#injector,
    });

    logNumber(10);
  }
}
```

</ngrx-code-example>
