import { Component } from '@angular/core';
import base from '../data/translation-base.json';

const MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

/**
 * Always visible: says that this is an unofficial translation and which
 * English version it follows. Change src/app/data/translation-base.json at
 * every sync.
 */
@Component({
  selector: 'ngrx-translation-strip',
  template: `
    <span>
      ترجمة عربية غير رسمية من المجتمع لنسخة {{ date }} (<a
        [href]="commitUrl"
        target="_blank"
        rel="noopener noreferrer"
        ><bdi dir="ltr">{{ shortCommit }}</bdi></a
      >) من
      <a href="https://ngrx.io" target="_blank" rel="noopener noreferrer"
        ><bdi dir="ltr">ngrx.io</bdi></a
      >
    </span>
  `,
  host: { role: 'note' },
  styles: [
    `
      :host {
        display: flex;
        align-items: center;
        justify-content: center;
        height: var(--top-banner-height);
        margin-inline-start: 270px;
        padding: 0 16px;
        font-size: 13px;
        line-height: 1.5;
        text-align: center;
        text-wrap: balance;
        color: var(--ngrx-text);
        background-color: var(--ngrx-bg-elevated);
        border-bottom: 1px solid var(--ngrx-border-color);

        @media only screen and (max-width: 1280px) {
          position: fixed;
          top: 0;
          inset-inline: 0;
          margin-inline-start: 0;
          z-index: 3;
        }
      }

      a {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    `,
  ],
})
export class TranslationStripComponent {
  readonly shortCommit = base.commit.slice(0, 8);
  readonly commitUrl = `https://github.com/ngrx/platform/tree/${base.commit}/projects/www`;
  readonly date = (() => {
    const [year, month, day] = base.date.split('-').map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
  })();
}
