<div dir="rtl">

# NgRx بالعربية

ترجمة عربية **غير رسمية** لتوثيق NgRx المنشور على [ngrx.io](https://ngrx.io/).

**الموقع:** https://moamen-ui.github.io/ngrx-ar/

هذا المشروع مستقل، ولا يتبع فريق NgRx، ولم يعتمده الفريق.

## عن الترجمة

- الموقع والنص الأصلي من إعداد فريق NgRx والمساهمين فيه، والترجمة مبنية على الإصدار [`b9d40aef`](https://github.com/ngrx/platform/commit/b9d40aef01008542c46920ec9f340b6a82d2316f) من مستودع NgRx.
- تُرجمت صفحات الدليل كلها (151 صفحة) وقوائم الموقع ونصوصه **بأدوات الذكاء الاصطناعي**. وبعد الترجمة قورنت كل صفحة من الدليل بالأصل الإنجليزي وصُحّحت بأداة ذكاء اصطناعي أيضًا، في مرة منفصلة. لم يراجعها مترجم، فقد تجد فيها أخطاء. عند الشك، ارجع إلى الأصل الإنجليزي.
- تبقى بالإنجليزية: أوصاف مرجع API، لأنها تُستخرج من شيفرة NgRx نفسها، والتعليقات داخل أمثلة الشيفرة.
- المصطلحات التقنية تبقى بالإنجليزية داخل النص العربي، وتجد مقابلها العربي في صفحة [المصطلحات](https://moamen-ui.github.io/ngrx-ar/guide/glossary/)، وهي صفحة أضفناها وليست في التوثيق الأصلي. قواعد الترجمة في [TERMS.md](TERMS.md).

## وجدت خطأ؟

افتح [بلاغًا في هذا المستودع](https://github.com/moamen-ui/ngrx-ar/issues)، واذكر رابط الصفحة والجملة، والصياغة التي تقترحها إن وُجدت.

أما أخطاء النص الإنجليزي الأصلي فمكانها [مستودع NgRx](https://github.com/ngrx/platform/issues).

وتصلنا ملاحظات القرّاء عبر [PinSay](https://pinsay.dev)، ويُرسَل مع الملاحظة نصها وعنوان الصفحة والعنصر المختار ومقاس نافذة الصفحة والمتصفح والمنطقة الزمنية وصورة للصفحة، ولا يُرسَل الاسم ولا البريد الإلكتروني إلا إذا كتبهما القارئ. وإذا اختار القارئ «إبلاغ عن مشكلة» يصل أيضًا ما ظهر في الصفحة من أخطاء وعناوين طلباتها الأخيرة. ويُحمَّل زر PinSay نفسه من خادمها عند كل زيارة، فيصل إليها عنوان جهاز القارئ ونوع المتصفح كما يحدث مع أي سكربت خارجي.

## بناء الموقع

يحتوي هذا المستودع على ملفات الموقع (المجلد `projects/www`) بعد تعديلها، لا على مستودع NgRx كاملًا. يضع السكربت `tools/build-site.sh` هذا المجلد داخل نسخة من مستودع NgRx، ثم يبني الموقع.

نفّذ الخطوات على **قرص يفرّق بين الأحرف الكبيرة والصغيرة** (مثل Linux). في المرجع صفحات لا تختلف إلا في حالة الأحرف، مثل `signalState` و`SignalState`، والقرص المعتاد في macOS وWindows يُبقي واحدة من كل اثنتين.

</div>

```bash
git clone https://github.com/ngrx/platform.git
git clone https://github.com/moamen-ui/ngrx-ar.git
git -C platform checkout $(cat ngrx-ar/UPSTREAM_COMMIT)
(cd platform && pnpm install --frozen-lockfile --ignore-scripts)

sh ngrx-ar/tools/build-site.sh "$PWD/platform" "$PWD/site"

# Preview at http://localhost:4391/ngrx-ar/
node ngrx-ar/tools/serve.mjs "$PWD/site" 4391
```

<div dir="rtl">

الناتج في المجلد `site`، وهو مبني ليعمل من المسار `/ngrx-ar/`.

عند التحديث إلى إصدار أحدث من التوثيق، غيّر `UPSTREAM_COMMIT` والملف `projects/www/src/app/data/translation-base.json`، ومنه يأخذ الشريط أعلى الصفحات التاريخ والإصدار.

## الترخيص

- **الموقع والتوثيق وترجمته:** [رخصة MIT](LICENSE)، والأصل من مستودع NgRx، مع إشعار حقوق النشر الخاص به. التغييرات: الترجمة، وتعديل الموقع للعربية والاتجاه من اليمين إلى اليسار.
- **خط ثمانية (Thmanyah Sans):** ملك لـ[ثمانية](https://font.thmanyah.com/) وله ترخيصه الخاص، ونستخدمه هنا بإذن. **لا يشمله ترخيص هذا المستودع**، فلا تأخذ ملفاته من هنا، بل من موقعه الرسمي.
- اسم NgRx وشعاره لأصحابهما، ويُستخدمان هنا للدلالة على موضوع التوثيق فقط.

من إعداد مشروع [تعريب](https://github.com/moamen-ui/taareeb).

</div>

---

## In English

An **unofficial** Arabic translation of the NgRx documentation ([ngrx.io](https://ngrx.io/)), for https://moamen-ui.github.io/ngrx-ar/. It is not affiliated with or endorsed by the NgRx team.

- **Translation:** all 151 guide pages, the menus and the texts of the site, made with AI tools. Each guide page was then compared with the English and corrected in a separate pass, also by an AI tool. No human translator has reviewed it. Based on upstream commit [`b9d40aef`](https://github.com/ngrx/platform/commit/b9d40aef01008542c46920ec9f340b6a82d2316f). API reference descriptions come from the NgRx source code and stay in English, as do code comments.
- **Terms:** technical terms stay in English inside the Arabic text. The page [المصطلحات](https://moamen-ui.github.io/ngrx-ar/guide/glossary/) (glossary) gives their Arabic equivalents; it is our addition.
- **Licence:** the original is by the NgRx team and contributors, under the [MIT licence](LICENSE); so are the translation and the changes.
- **Typeface:** Thmanyah Sans belongs to [Thmanyah](https://font.thmanyah.com/) and has its own licence. It is used here with permission and is **not** covered by this repository's licence. Do not take the font files from here.
- **Build:** the NgRx repository at that commit, with `projects/www` replaced by the one here (commands above), on a case-sensitive disk.
- **Mistakes:** please [open an issue](https://github.com/moamen-ui/ngrx-ar/issues).
- **Feedback:** remarks from readers are received through [PinSay](https://pinsay.dev). A remark comes with its text, the page address, the chosen element, the window size, the browser, the time zone and a picture of the page; the name and email only when the reader writes them. With a bug report, the page's errors and recent request addresses come too. The PinSay button itself is loaded from its server on every visit, so it receives the reader's device address and browser type then, as with any external script.

Made by [Taareeb](https://github.com/moamen-ui/taareeb).
