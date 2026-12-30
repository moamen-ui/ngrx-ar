import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StyledBoxComponent } from '../components/styled-box.component';

@Component({
  selector: 'ngrx-workshops-page',
  imports: [StyledBoxComponent, RouterLink],
  template: `
    <div class="article-width">
      <h1>ورش العمل</h1>

      <p>
        هل تواجه صعوبة في صيانة تطبيقات Angular الحالية وتطويرها؟ هل تريد
        الاستفادة من NgRx في إدارة الحالة واستكشاف أحدث ميزات Angular؟ يقدّم
        فريق NgRx ورش عمل معمّقة تساعدك على تصميم تطبيقاتك وتحديثها بثقة.
      </p>

      <p>
        ارفع مستوى معرفتك بـ Angular مع
        <a routerLink="." fragment="team">أعضاء فريق NgRx المشاركين</a>.
      </p>

      <!--      <a routerLink="." fragment="upcoming" class="cta-button">-->
      <!--        View upcoming dates ↓-->
      <!--      </a>-->

      <h2>
        معماريات Angular للمؤسسات باستخدام NgRx وSignals ومساعدي الذكاء
        الاصطناعي
      </h2>

      <p>
        في عالم تطوير الويب سريع التغيّر، تُعدّ مواكبة الجديد أمرًا ضروريًا.
        تقدّم هذه الورشة أسلوبًا عمليًا لإتقان البنية وإدارة الحالة في تطبيقات
        Angular، باستخدام أنماط NgRx التقليدية والأسلوب الحديث القائم على
        الـ signals. وهي مصممة للمطورين والمعماريين والفرق التي تريد تحديث
        تطبيقات Angular الحالية، والاستفادة من أحدث ما في منظومتي Angular وNgRx،
        وتعلّم التعاون الفعّال مع مساعدي الذكاء الاصطناعي لكتابة منطق إدارة حالة
        يمكن التنبؤ بسلوكه.
      </p>

      <h2>أبرز محاور الورشة</h2>

      <div class="features">
        <ngrx-styled-box>
          <h3>التميّز المعماري</h3>
          <p>
            تعلّم كيف تصمم تطبيقات Angular قابلة للتوسع والصيانة باستخدام أنماط
            معمارية مجرّبة. تستكشف الورشة كيفية هيكلة التطبيقات وتنظيم منطق إدارة
            الحالة واتخاذ قرارات معمارية تدعم الاستدامة على المدى الطويل.
          </p>
        </ngrx-styled-box>
        <ngrx-styled-box>
          <h3>الـ Global Store في NgRx</h3>
          <p>
            أتقن حل إدارة الحالة القوي للتطبيقات المعقدة في Angular. تعلّم كيف
            تعمل الـ actions والـ reducers والـ effects والـ selectors معًا لبناء
            بنية حالة عامة متينة تنمو مع احتياجات تطبيقك.
          </p>
        </ngrx-styled-box>
        <ngrx-styled-box>
          <h3>الـ Signals في Angular</h3>
          <p>
            اكتسب فهمًا معمّقًا لنظام التفاعلية القوي في Angular. تعلّم كيف
            تستفيد من الـ signals لبناء تطبيقات فعّالة مع الحفاظ على شيفرة نظيفة
            وسهلة القراءة وأداء مثالي.
          </p>
        </ngrx-styled-box>
        <ngrx-styled-box>
          <h3>NgRx SignalStore</h3>
          <p>
            استكشف حل إدارة الحالة الأسرع نموًا في منظومة Angular. من المفاهيم
            الأساسية إلى التقنيات المتقدمة، تعلّم كيف تستفيد من تصميم SignalStore
            المتين والقابل للتوسعة لإدارة حالة التطبيق بكفاءة.
          </p>
        </ngrx-styled-box>
        <ngrx-styled-box>
          <h3>أنماط إدارة الحالة</h3>
          <p>
            افهم متى وكيف تطبّق استراتيجيات إدارة الحالة المحلية والعامة. تعلّم
            كيف تفصل المسؤوليات بوضوح بين طبقات حالة التطبيق المختلفة لبناء بنى
            قابلة للصيانة.
          </p>
        </ngrx-styled-box>
        <ngrx-styled-box>
          <h3>التطوير بمساعدة الذكاء الاصطناعي</h3>
          <p>
            اكتشف كيف تتعاون بفعالية مع مساعدي الذكاء الاصطناعي الحديثين لتسريع
            التطوير دون التضحية بوضوح البنية. من خلال أمثلة عملية، تعلّم كيف
            تساعد المطالبات (prompts) المنظّمة والمهارات (skills) القابلة لإعادة
            الاستخدام في توليد منطق إدارة حالة يمكن التنبؤ بسلوكه وصيانته.
          </p>
        </ngrx-styled-box>
      </div>

      <h2>جدول الورشة</h2>

      <div class="agenda">
        <div class="day">
          <div class="day-header">
            <h4>اليوم 1</h4>
            <h3>أساسيات الـ Global Store</h3>
          </div>
          <ul>
            <li>مقدمة في إدارة الحالة وبنية Redux</li>
            <li>لبنات البناء: الـ actions والـ reducers والـ selectors</li>
            <li>ميزات Store الحديثة: الـ Action Group والـ Feature Creators</li>
            <li>إدارة الـ effects: الأسلوب الوظيفي والأسلوب القائم على الأصناف</li>
            <li>
              تحسين تجربة المطور: الاستفادة من الـ Devtools والـ Router Store
              والـ Entities
            </li>
            <li>اختبار الـ Store: التحقق من سلوك التطبيق المتوقع</li>
          </ul>
        </div>
        <div class="day">
          <div class="day-header">
            <h4>اليوم 2</h4>
            <h3>الـ Signals والـ SignalStore</h3>
          </div>
          <ul>
            <li>الـ Signals في Angular: المفاهيم الأساسية والفوائد</li>
            <li>
              امتدادات الـ signals: الـ Deep Signals والـ SignalState والـ
              SignalMethod
            </li>
            <li>التعامل مع الحالة: بناء updaters مخصصة</li>
            <li>الربط بين عالمين: تكامل RxJS مع الـ signals</li>
            <li>SignalStore: المفاهيم الأساسية والبنية</li>
            <li>أنماط إدارة الحالة: استراتيجيات الحالة المحلية والعامة</li>
          </ul>
        </div>
        <div class="day">
          <div class="day-header">
            <h4>اليوم 3</h4>
            <h3>الجوانب المتقدمة من SignalStore ومساعدو الذكاء الاصطناعي</h3>
          </div>
          <ul>
            <li>قابلية توسعة SignalStore: بناء store features مخصصة</li>
            <li>
              إدارة الـ entities: العمل مع المجموعات باستخدام الـ Entities
              Plugin
            </li>
            <li>
              التكامل مع الـ Resource: إدارة جلب البيانات باستخدام الـ resources
              في Angular
            </li>
            <li>
              سير العمل القائم على الأحداث: تنسيق المنطق المعقد باستخدام الـ
              Events Plugin
            </li>
            <li>
              اختبار SignalStore: أفضل الممارسات لمنطق Store موثوق
            </li>
            <li>
              التطوير بمساعدة الذكاء الاصطناعي: استخدام الـ skills لتوليد منطق
              إدارة حالة يمكن التنبؤ بسلوكه
            </li>
          </ul>
        </div>
      </div>

      <h2>خيارات حضور مرنة</h2>

      <p>اختر خيار الورشة الأنسب لاحتياجات فريقك:</p>

      <ul>
        <li>
          <strong>التجربة الكاملة لـ NgRx:</strong> احضر الأيام الثلاثة لتتعلم
          NgRx من الأساسيات حتى أكثر المواضيع تقدمًا.
        </li>
        <li>
          <strong>NgRx التقليدي:</strong> يركّز اليوم الأول على الأنماط المجرّبة
          لإدارة الحالة العامة باستخدام NgRx Store.
        </li>
        <li>
          <strong>حزمة SignalStore:</strong> يستكشف اليومان الثاني والثالث عالم
          إدارة الحالة القائمة على الـ signals والتطوير بمساعدة الذكاء الاصطناعي.
        </li>
      </ul>

      <p>
        صُممت كل الأيام لتكون مستقلة ويمكن حضورها منفصلة، مع أن الورشة الكاملة
        ذات الأيام الثلاثة تقدّم تجربة التعلّم الأشمل.
      </p>

      <!--      <h2 id="upcoming">Upcoming Workshops</h2>-->

      <!--      <div class="upcoming">-->
      <!--        <div class="workshop-item">-->
      <!--          <div class="workshop-meta">-->
      <!--            <span class="workshop-date">May 13&ndash;15, 2026</span>-->
      <!--            <span class="workshop-tz">US-friendly timezone</span>-->
      <!--            <span class="workshop-time">-->
      <!--              Start time: 8 AM (PT) / 11 AM (ET)-->
      <!--            </span>-->
      <!--            <span class="workshop-duration">8 hours / day</span>-->
      <!--          </div>-->
      <!--          <a-->
      <!--            href="https://ti.to/ngrx/workshop-may-2025-us?source=ngrx_io"-->
      <!--            target="_blank"-->
      <!--            class="workshop-register"-->
      <!--          >-->
      <!--            Register-->
      <!--          </a>-->
      <!--        </div>-->
      <!--        <div class="workshop-item">-->
      <!--          <div class="workshop-meta">-->
      <!--            <span class="workshop-date">May 20&ndash;22, 2026</span>-->
      <!--            <span class="workshop-tz">EU-friendly timezone</span>-->
      <!--            <span class="workshop-time">Start time: 10 AM (CET)</span>-->
      <!--            <span class="workshop-duration">8 hours / day</span>-->
      <!--          </div>-->
      <!--          <a-->
      <!--            href="https://ti.to/ngrx/workshop-may-2025-eu?source=ngrx_io"-->
      <!--            target="_blank"-->
      <!--            class="workshop-register"-->
      <!--          >-->
      <!--            Register-->
      <!--          </a>-->
      <!--        </div>-->
      <!--      </div>-->

      <h2 id="team">أعضاء فريق NgRx المشاركون</h2>

      <div class="team">
        <div class="member">
          <div class="member-photo">
            <img src="images/bios/alex-okrushko.jpg" alt="Alex Okrushko" />
          </div>
          <div class="member-info">
            <h3>Alex Okrushko</h3>
            <div class="member-bio">
              عضو أساسي في فريق NgRx، وعضو في برنامج Google Developer Experts
              لـ Angular، ومن منظمي مجموعة AngularToronto، ومن المنظمين
              المشاركين لخادم
              <a href="https://discord.gg/angular" target="_blank"
                >Angular Discord</a
              >
              الرسمي.
              <p>
                المساهمة في NgRx منذ عام 2018. ومن المساهمات: دوال الإنشاء
                (creator factories) مثل <code>createAction()</code> و
                <code>createReducer()</code>، وتشديد الأنواع (type strictness) في
                شيفرة NgRx عمومًا، وإضافة مكتبة
                <code>&#64;ngrx/component-store</code>.
              </p>
              <p>
                خبرة تمتد 17 عامًا في شركات مثل Google وCisco وSnowflake، شملت بناء
                تطبيقات ويب حديثة وعمليات وفرق عمل.
              </p>
              <p>
                في وقت الفراغ: التعلّم ومشاركة المعرفة، وتقديم ورش عمل عن NgRx،
                والمساهمة في
                <a href="https://ts.dev/style" target="_blank">ts.dev/style</a>
                - دليل الأسلوب الشائع للغة TypeScript.
              </p>
            </div>
          </div>
        </div>

        <div class="member">
          <div class="member-photo">
            <img src="images/bios/marko.jpg" alt="Marko Stanimirović" />
          </div>
          <div class="member-info">
            <h3>Marko Stanimirović</h3>
            <div class="member-bio">
              عضو أساسي في فريق NgRx (المساهمة منذ عام 2020)، وعضو في برنامج Google
              Developer Experts لـ Angular، ومن المنظمين المشاركين لمؤتمر NG
              Belgrade.
              <p>
                تشمل مساهمات Marko Stanimirović الدالة <code>createFeature()</code>،
                والدالة <code>createActionGroup()</code>، والـ effects الوظيفية،
                وإعادة بناء مكتبة <code>&#64;ngrx/component</code>، والصيانة
                المستمرة لمنصة NgRx. ومن المؤلفين الرئيسيين لمكتبة
                <code>&#64;ngrx/signals</code>.
              </p>
              <p>
                من الاهتمامات: المساهمة في البرمجيات مفتوحة المصدر، ومشاركة المعرفة عبر المقالات التقنية والمحاضرات، وعزف
                الغيتار.
              </p>
              <p>
                الشهادات: ماجستير في هندسة البرمجيات من جامعة
                بلغراد.
              </p>
            </div>
          </div>
        </div>

        <div class="member">
          <div class="member-photo">
            <img src="images/bios/rainer.jpg" alt="Rainer Hahnekamp" />
          </div>
          <div class="member-info">
            <h3>Rainer Hahnekamp</h3>
            <div class="member-bio">
              عضو أساسي في فريق NgRx (المساهمة منذ عام 2023)، وعضو في برنامج Google
              Developer Experts لـ Angular، وعضو في شبكة خبراء Angular Architects
              للتدريب والاستشارات، مع نشرة أسبوعية عن Angular باسم ng-news.
              <p>
                يشمل عمل Rainer Hahnekamp على الـ package <code>&#64;ngrx/signals</code>
                عدة ميزات رئيسية، منها <code>signalMethod()</code> و
                <code>withLinkedState()</code> و <code>withFeature()</code>،
                إلى جانب الصيانة المستمرة لمنصة NgRx. ومن مهام الصيانة أيضًا NgRx
                Toolkit، وهي مجموعة من الـ plugins يقودها المجتمع لـ NgRx
                SignalStore.
              </p>
            </div>
          </div>
        </div>
      </div>

      <h2>التواصل</h2>

      <p>
        هل تهتم بورشة مخصصة لفريقك، حضورية أو عبر الإنترنت؟ هل لديك أسئلة عن
        ورش العمل؟ يمكنك التواصل مباشرة مع فريق NgRx على
        <a href="mailto:marko@ngrx.io">marko&#64;ngrx.io</a>
      </p>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        padding: 0 24px 24px;

        @media only screen and (max-width: 1280px) {
          padding-top: 62px;
        }
      }

      .article-width {
        max-width: 960px;
        margin: 0 auto;
      }

      .cta-button {
        display: inline-block;
        margin: 24px 0 24px;
        padding: 12px 28px;
        border-radius: 8px;
        background-color: rgba(170, 27, 182, 0.15);
        border: 1px solid rgba(170, 27, 182, 0.35);
        color: var(--ngrx-link);
        font-weight: 600;
        font-size: 1rem;
        text-decoration: none;
        transition:
          background-color 0.15s ease,
          border-color 0.15s ease;
      }

      .cta-button:hover {
        background-color: rgba(170, 27, 182, 0.25);
        border-color: rgba(170, 27, 182, 0.55);
      }

      ngrx-styled-box {
        padding: 16px 24px 24px;
      }

      .features {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 24px;
        margin: 24px 0;
      }

      .agenda {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 16px 0;
      }

      .agenda .day {
        display: grid;
        grid-template-columns: 200px 1fr;
        gap: 0 32px;
        padding: 24px 28px;
        border-radius: 8px;
        border-inline-start: 4px solid rgba(170, 27, 182, 0.5);
      }

      .agenda .day:nth-child(1) {
        background-color: rgba(170, 27, 182, 0.06);
        border-inline-start-color: rgba(170, 27, 182, 0.3);
      }

      .agenda .day:nth-child(2) {
        background-color: rgba(170, 27, 182, 0.12);
        border-inline-start-color: rgba(170, 27, 182, 0.5);
      }

      .agenda .day:nth-child(3) {
        background-color: rgba(170, 27, 182, 0.2);
        border-inline-start-color: rgba(170, 27, 182, 0.7);
      }

      .agenda .day-header {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        padding-top: 4px;
        border-inline-end: 1px solid rgba(170, 27, 182, 0.2);
        padding-inline-end: 32px;
      }

      .agenda h4 {
        text-transform: uppercase;
        color: var(--ngrx-accent-strong);
        margin: 0 0 6px;
        font-size: 0.75rem;
        letter-spacing: 0.08em;
      }

      .agenda h3 {
        margin: 0;
        font-size: 1rem;
        line-height: 1.4;
      }

      .agenda ul {
        padding: 0 0 0 20px;
        margin: 0;
        line-height: 1.8;
      }

      @media only screen and (max-width: 640px) {
        .agenda .day {
          grid-template-columns: 1fr;
        }

        .agenda .day-header {
          border-inline-end: none;
          border-bottom: 1px solid rgba(170, 27, 182, 0.2);
          padding-inline-end: 0;
          padding-bottom: 12px;
          margin-bottom: 12px;
        }
      }

      .upcoming {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px 0;
      }

      .workshop-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding: 20px 28px;
        border-radius: 8px;
        border-inline-start: 4px solid rgba(170, 27, 182, 0.5);
        background-color: rgba(170, 27, 182, 0.06);
      }

      .workshop-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 8px;
      }

      .workshop-date {
        flex: 0 0 100%;
        font-weight: 600;
        font-size: 1rem;
        margin-bottom: 2px;
      }

      .workshop-tz,
      .workshop-time,
      .workshop-duration {
        font-size: 0.8rem;
        padding: 2px 10px;
        border-radius: 20px;
        background-color: rgba(170, 27, 182, 0.1);
        border: 1px solid rgba(170, 27, 182, 0.2);
        color: var(--ngrx-link);
        opacity: 0.85;
      }

      .workshop-register {
        flex-shrink: 0;
        display: inline-block;
        padding: 8px 20px;
        border-radius: 6px;
        background-color: rgba(170, 27, 182, 0.15);
        color: var(--ngrx-link);
        font-weight: 600;
        font-size: 0.875rem;
        text-decoration: none;
        border: 1px solid rgba(170, 27, 182, 0.3);
        transition:
          background-color 0.15s ease,
          border-color 0.15s ease;
      }

      .workshop-register:hover {
        background-color: rgba(170, 27, 182, 0.25);
        border-color: rgba(170, 27, 182, 0.5);
      }

      @media only screen and (max-width: 640px) {
        .workshop-item {
          flex-direction: column;
          align-items: flex-start;
        }
      }

      .team {
        display: flex;
        flex-direction: column;
        gap: 24px;
        padding: 16px 0;
      }

      .member {
        display: grid;
        grid-template-columns: 160px 1fr;
        gap: 32px;
        align-items: start;
        padding: 28px;
        border-radius: 8px;
        background-color: rgba(170, 27, 182, 0.06);
        border-inline-start: 4px solid rgba(170, 27, 182, 0.35);
      }

      .member-photo {
        width: 160px;
        height: 160px;
        border-radius: 50%;
        overflow: hidden;
        flex-shrink: 0;
        border: 3px solid rgba(170, 27, 182, 0.3);
      }

      .member-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
        display: block;
      }

      .member-info h3 {
        margin: 0 0 12px;
        font-size: 1.2rem;
      }

      .member-bio {
        line-height: 1.7;
        font-size: 0.95rem;
      }

      .member-bio p {
        margin: 10px 0 0;
      }

      @media only screen and (max-width: 640px) {
        .member {
          grid-template-columns: 1fr;
        }

        .member-photo {
          width: 120px;
          height: 120px;
        }
      }
    `,
  ],
})
export default class WorkshopsPageComponent {}
