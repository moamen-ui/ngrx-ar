# SignalMethod {#signalmethod}

`signalMethod` دالة (function) factory من نوع standalone، تُستخدم لإدارة الـ side effects مع الـ signals في Angular. تقبل callback وتُرجع دالة معالجة (processor function) يمكنها التعامل مع قيمة ثابتة أو signal أو دالة حساب (computation function). ويمكن تحديد نوع المُدخل بتمرير generic:

<ngrx-code-example>

```ts
import { Component } from '@angular/core';
import { signalMethod } from '@ngrx/signals';

@Component({
  /* ... */
})
export class Numbers {
  // 👇 This method will have an input argument
  // of type `number | (() => number)`.
  readonly logDoubledNumber = signalMethod<number>((num) => {
    const double = num * 2;
    console.log(double);
  });
}
```

</ngrx-code-example>

يمكن استدعاء `logDoubledNumber` بقيمة ثابتة من النوع `number` أو بـ `Signal&lt;number&gt;`.

```ts
@Component({
  /* ... */
})
export class Numbers {
  readonly logDoubledNumber = signalMethod<number>((num) => {
    const double = num * 2;
    console.log(double);
  });

  constructor() {
    this.logDoubledNumber(1);
    // console output: 2

    const num = signal(2);
    this.logDoubledNumber(num);
    // console output: 4

    setTimeout(() => num.set(3), 3_000);
    // console output after 3 seconds: 6
  }
}
```

وإلى جانب تمرير Signal، يمكن تمرير دالة حساب ودمج عدة Signals داخلها.

```ts
@Component({
  /* ... */
})
export class Numbers {
  readonly logSum = signalMethod<{ a: number; b: number }>(
    ({ a, b }) => console.log(a + b)
  );

  constructor() {
    const num1 = signal(1);
    const num2 = signal(2);
    this.logSum(() => ({ a: num1(), b: num2() }));
    // console output: 3

    setTimeout(() => num1.set(3), 3_000);
    // console output after 3 seconds: 5
  }
}
```

## التنظيف التلقائي {#automatic-cleanup}

تستخدم `signalMethod` الـ `effect` داخليًا لتتبع تغيّرات الـ Signal.
وافتراضيًا، يعمل الـ `effect` في injection context الخاص بمن استدعى الدالة (function). وفي المثال أعلاه هو الـ component المسمّى `Numbers`. وهذا يعني أن الـ `effect` يُنظَّف تلقائيًا عند تدمير الـ component.

وإذا جرى الاستدعاء خارج injection context، فيُستخدم الـ injector الخاص بـ `signalMethod`. وهذا ما يحدث إذا نُفّذت `logDoubledNumber` في `ngOnInit`:

```ts
@Component({
  /* ... */
})
export class Numbers implements OnInit {
  readonly logDoubledNumber = signalMethod<number>((num) => {
    const double = num * 2;
    console.log(double);
  });

  ngOnInit(): void {
    const value = signal(2);
    // 👇 Uses the injection context of the `Numbers` component.
    this.logDoubledNumber(value);
  }
}
```

ورغم أن `logDoubledNumber` تُستدعى خارج injection context، يحدث التنظيف التلقائي عند تدمير الـ component المسمّى `Numbers`، لأن `logDoubledNumber` أُنشئت داخل injection context الخاص بالـ component.

أما عند إنشاء `signalMethod` في injection context أعلى (ancestor)، فيختلف سلوك التنظيف:

```ts
@Injectable({ providedIn: 'root' })
export class NumbersService {
  readonly logDoubledNumber = signalMethod<number>((num) => {
    const double = num * 2;
    console.log(double);
  });
}

@Component({
  /* ... */
})
export class Numbers implements OnInit {
  readonly numbersService = inject(NumbersService);

  ngOnInit(): void {
    const value = signal(2);
    // 👇 Uses the injection context of the `NumbersService`, which is root.
    this.numbersService.logDoubledNumber(value);
  }
}
```

هنا يعيش الـ `effect` الذي تستخدمه `signalMethod` داخليًا أطول من الـ component، مما يسبب memory leak.

<ngrx-docs-alert type="warn">

استدعاء `signalMethod` بـ signal أو بدالة حساب خارج injection context دون تمرير injector صراحةً أمر مهمل (deprecated). وفي إصدار مستقبلي سيرمي هذا الاستدعاء خطأ. إما أن تستدعيها داخل injection context (مثل الـ constructor أو مُهيّئ الحقل)، وإما أن تمرّر injector صراحةً عبر معامل (parameter) الإعدادات.

</ngrx-docs-alert>

## التنظيف اليدوي {#manual-cleanup}

عند إنشاء `signalMethod` في injection context أعلى، يلزم تمرير الـ injector الخاص بمن استدعى الدالة (function) صراحةً لضمان التنظيف الصحيح:

```ts
@Component({
  /* ... */
})
export class Numbers implements OnInit {
  readonly numbersService = inject(NumbersService);
  readonly injector = inject(Injector);

  ngOnInit(): void {
    const value = signal(1);
    // 👇 Providing the `Numbers` component injector
    // to ensure cleanup on component destroy.
    this.numbersService.logDoubledNumber(value, {
      injector: this.injector,
    });

    // 👇 No need to provide an injector for static values.
    this.numbersService.logDoubledNumber(2);
  }
}
```

## التهيئة خارج injection context {#initialization-outside-of-injection-context}

يجب تهيئة `signalMethod` داخل injection context. ولتهيئتها خارجه، يلزم تمرير injector وسيطًا (argument) ثانيًا:

```ts
@Component({
  /* ... */
})
export class Numbers implements OnInit {
  readonly injector = inject(Injector);

  ngOnInit(): void {
    const logDoubledNumber = signalMethod<number>(
      (num) => console.log(num * 2),
      { injector: this.injector }
    );
  }
}
```

## مزايا `signalMethod` على الـ effect {#advantages-over-effect}

للوهلة الأولى، قد تبدو `signalMethod` مماثلة للـ `effect`:

<ngrx-code-example>

```ts
@Component({
  /* ... */
})
export class Numbers {
  readonly num = signal(2);
  readonly logDoubledNumberEffect = effect(() => {
    console.log(this.num() * 2);
  });
  readonly logDoubledNumber = signalMethod<number>((num) => {
    console.log(num * 2);
  });

  constructor() {
    this.logDoubledNumber(this.num);
  }
}
```

</ngrx-code-example>

لكن `signalMethod` تقدّم ثلاث مزايا مميّزة مقارنة بالـ `effect`:

- **مُدخل مرن**: يمكن أن يكون الوسيط (argument) قيمة ثابتة، لا Signal أو دالة (function) حساب فقط. وإضافة إلى ذلك، يمكن استدعاء دالة المعالجة عدة مرات بمُدخلات مختلفة.
- **لا حاجة إلى injection context**: بخلاف الـ `effect` الذي يتطلب injection context أو Injector، يمكن استدعاء "دالة المعالجة" الخاصة بـ `signalMethod` دون injection context.
- **تتبّع صريح**: لا يُتتبَّع إلا الـ Signal المُمرَّر أو الـ Signals المستخدمة داخل دالة الحساب، بينما تبقى الـ Signals داخل "دالة المعالجة" غير متتبَّعة.

## مقارنة `signalMethod` بـ `rxMethod` {#signalmethod-compared-to-rxmethod}

`signalMethod` هي `rxMethod` بلا RxJS، ولذلك فهي أصغر بكثير من حيث حجم الـ bundle.

وانتبه إلى أن RxJS يتفوق على الـ Signals في إدارة حالات التسابق (race conditions). فالـ Signals لها effect خالٍ من الـ glitches، أي أنه عند حدوث عدة تغييرات متزامنة (synchronous) لا يُمرَّر إلا التغيير الأخير. كما أنها تفتقر إلى operators قوية مثل `switchMap` أو `concatMap`.
