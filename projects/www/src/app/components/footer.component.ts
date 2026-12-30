import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ngrx-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="logo-and-copyright">
      <a routerLink="/" class="logo">
        <img src="ngrx-logo.svg" alt="NGRX Logo" />
      </a>
      <span>&copy; {{ currentYear }} NgRx</span>
      <span>Released under the MIT License</span>
    </div>

    <nav class="learn-ngrx" aria-label="Learn NgRx">
      <h4>Learn NgRx</h4>
      <!--      <a routerLink="/workshops">Workshops</a>-->
      <a routerLink="/api">API Reference</a>
      <a
        href="https://github.com/sponsors/ngrx"
        target="_blank"
        rel="noopener noreferrer"
        >Sponsor</a
      >
      <a routerLink="/about">About</a>
    </nav>

    <nav class="packages" aria-label="Packages">
      <h4>Packages</h4>
      <a routerLink="/guide/store">Store</a>
      <a routerLink="/guide/effects">Effects</a>
      <a routerLink="/guide/signals">Signals</a>
      <a routerLink="/guide/operators">Operators</a>
    </nav>

    <nav class="community" aria-label="Community">
      <h4>Community</h4>
      <a href="https://dev.to/ngrx" target="_blank" rel="noopener noreferrer"
        >Blog</a
      >
      <a
        href="https://github.com/ngrx/platform"
        target="_blank"
        rel="noopener noreferrer"
        >GitHub</a
      >
      <a href="https://x.com/ngrx_io" target="_blank" rel="noopener noreferrer"
        >X/Twitter</a
      >
      <a
        href="https://discord.com/invite/ngrx"
        target="_blank"
        rel="noopener noreferrer"
        >Discord</a
      >
    </nav>

    <p class="translation-note">
      هذا الموقع ترجمة عربية غير رسمية من المجتمع، وليس تابعًا لفريق NgRx ولا
      معتمدًا منه. الأصل على <a href="https://ngrx.io">ngrx.io</a> من إعداد
      فريق NgRx والمساهمين فيه، وهو مرخّص بموجب
      <a href="https://github.com/ngrx/platform/blob/main/LICENSE">رخصة MIT</a
      >. التغييرات: تُرجم المحتوى إلى العربية بمساعدة أدوات الذكاء الاصطناعي،
      وعُدّل الموقع ليناسب الكتابة من اليمين إلى اليسار. أُنجزت الترجمة ضمن
      مشروع <a href="https://github.com/moamen-ui/taareeb">تعريب</a>. نعدّ
      الزيارات بأداة GoatCounter دون ملفات تعريف ارتباط.
    </p>
  `,
  host: {
    role: 'contentinfo',
  },
  styles: [
    `
      :host {
        display: grid;
        grid-template-columns: 280px 1fr 1fr 1fr;
        gap: 32px;
        padding: 32px;
        border-top: 1px solid var(--ngrx-border-color);
        @media only screen and (max-width: 1280px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      img {
        width: 80px;
        height: auto;
      }

      span {
        opacity: 0.64;
      }

      .translation-note {
        grid-column: 1 / -1;
        margin: 0;
        font-size: 13px;
        line-height: 1.8;
        color: var(--ngrx-text-muted);
      }

      .logo-and-copyright,
      nav {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
    `,
  ],
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
