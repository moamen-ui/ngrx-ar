import {
  Component,
  inject,
  Injector,
  PLATFORM_ID,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { MenuComponent } from './components/menu.component';
import { MarkdownSymbolLinkComponent } from './components/docs/markdown-symbol-link.component';
import { AlertComponent } from './components/docs/alert.component';
import { CodeExampleComponent } from './components/docs/code-example.component';
import { CodeTabsComponent } from './components/docs/code-tabs.component';
import { StackblitzComponent } from './components/docs/stackblitz.component';
import { InstallInstructionsComponent } from './components/docs/install-instructions.component';
import { FooterComponent } from './components/footer.component';
import { TranslationStripComponent } from './components/translation-strip.component';

@Component({
  selector: 'ngrx-root',
  imports: [
    RouterOutlet,
    MenuComponent,
    TranslationStripComponent,
    MarkdownSymbolLinkComponent,
    AlertComponent,
    CodeExampleComponent,
    StackblitzComponent,
    InstallInstructionsComponent,
    FooterComponent,
  ],
  template: `
    <ngrx-translation-strip />
    <ngrx-menu />
    <div class="content">
      <main>
        <router-outlet />
      </main>
      <ngrx-footer />
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        --top-banner-height: 40px;

        @media only screen and (max-width: 600px) {
          --top-banner-height: 56px;
        }
      }

      ngrx-menu {
        position: fixed;
        inset-inline-start: 0;
        top: 0;
      }

      .content {
        position: relative;
        width: calc(100% - 270px);
        inset-inline-start: 270px;

        @media only screen and (max-width: 1280px) {
          width: 100%;
          inset-inline-start: 0;
          padding-top: var(--top-banner-height, 0px);
        }
      }
    `,
  ],
})
export class AppComponent {
  readonly #injector = inject(Injector);
  readonly #platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.#platformId)) {
      this.installCustomElements();
    }
  }

  async installCustomElements(): Promise<void> {
    const { createCustomElement } = await import('@angular/elements');

    const symbolLinkElement = createCustomElement(MarkdownSymbolLinkComponent, {
      injector: this.#injector,
    });
    customElements.define('ngrx-docs-symbol-link', symbolLinkElement);

    const alertElement = createCustomElement(AlertComponent, {
      injector: this.#injector,
    });
    customElements.define('ngrx-docs-alert', alertElement);

    const codeExampleElement = createCustomElement(CodeExampleComponent, {
      injector: this.#injector,
    });
    customElements.define('ngrx-code-example', codeExampleElement);

    const codeTabsElement = createCustomElement(CodeTabsComponent, {
      injector: this.#injector,
    });
    customElements.define('ngrx-code-tabs', codeTabsElement);

    const stackblitzElement = createCustomElement(StackblitzComponent, {
      injector: this.#injector,
    });
    customElements.define('ngrx-docs-stackblitz', stackblitzElement);

    const installInstructionsElement = createCustomElement(
      InstallInstructionsComponent,
      { injector: this.#injector }
    );
    customElements.define('ngrx-docs-install', installInstructionsElement);
  }
}
