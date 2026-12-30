import type { MarkedExtension, Token } from 'marked';

/**
 * Markdown additions of the Arabic site:
 * - `## عنوان {#english-id}` keeps the id of the English heading, so links to
 *   a heading are the same as on ngrx.io;
 * - links and images that start with "/" become relative to <base href>, so
 *   they work below /ngrx-ar/;
 * - English link texts and package names (@ngrx/store) keep their own
 *   direction, otherwise the "@" jumps to the other end;
 * - the article stays on the line of its English word («الـ store»).
 */
const ARABIC = /[\u0600-\u06ff]/;
const escapeAttribute = (value: string) =>
  value
    .replace(/&(?!#?\w+;)/g, '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;');
const toRelative = (url: string) => url.replace(/^\/(?!\/)/, '');

export const arabicMarkdown: MarkedExtension = {
  extensions: [
    {
      name: 'headingId',
      level: 'inline',
      start: (src) => src.indexOf('{#'),
      tokenizer(src) {
        const match = /^\{#(.+)\}\s*$/.exec(src);
        return match
          ? { type: 'headingId', raw: match[0], id: match[1] }
          : undefined;
      },
      renderer: () => '',
    },
  ],
  renderer: {
    link({ href, title, tokens }) {
      const html = this.parser.parseInline(tokens);
      const direction = ARABIC.test(html) ? '' : ' dir="ltr"';
      const tooltip = title ? ` title="${escapeAttribute(title)}"` : '';
      return `<a href="${escapeAttribute(href)}"${tooltip}${direction}>${html}</a>`;
    },
    text(token) {
      const text = token.text.replace(/ـ (?=[A-Za-z@]|$)/g, 'ـ\u00a0');
      if (
        ('tokens' in token && token.tokens) ||
        (text === token.text && !text.includes('@ngrx/'))
      ) {
        return false;
      }
      return text.replace(
        /@ngrx\/[\w/-]+/g,
        (name) => `<bdi dir="ltr">${name}</bdi>`
      );
    },
    heading({ tokens, depth }) {
      const id = tokens.find((token) => token.type === 'headingId') as
        | (Token & { id: string })
        | undefined;
      if (!id) return false;

      const attribute = escapeAttribute(id.id);
      const html = this.parser.parseInline(tokens).trim();
      return `<h${depth} id="${attribute}" data-id="${attribute}">${html}</h${depth}>\n`;
    },
  },
  walkTokens(token) {
    if (token.type === 'link' || token.type === 'image') {
      token.href = toRelative(token.href);
    } else if (token.type === 'html') {
      token.text = token.text.replace(
        /\b(href|src)="\/(?!\/)/g,
        (_: string, name: string) => `${name}="`
      );
    }
  },
};
