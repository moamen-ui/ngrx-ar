"""Translation kit. Pages are named as below src/app/pages/guide, without .md (store/actions, signals/index).
python3 tools/translate.py prep              work/<page>.en.md: the English page without its code blocks (⟦CODE n⟧)
python3 tools/translate.py draft <dir> [page …]  starts work/<page>.ar.md from a draft <dir>/<page>.md; keeps files that exist
python3 tools/translate.py check [page …]    compares work/<page>.ar.md with the English page;
                                             'hint' lines (named pages only): a first use in a section that may lack its brackets
python3 tools/translate.py join [page …]     writes the checked pages, with code and English heading ids, into the site
The English pages are read from the git commit in .baseline (the unchanged website sources)."""
import re, os, sys, html, subprocess, collections
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GUIDE = 'projects/www/src/app/pages/guide'
W = R + '/work/'
rd = lambda p: open(p, encoding='utf8').read()
def wr(p, t):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf8').write(t)
def git(*a): return subprocess.run(['git', '-C', R, *a], check=True, capture_output=True, text=True).stdout
BASE = rd(R + '/.baseline').strip()
def pages(): return sorted(x[len(GUIDE) + 1:-3] for x in git('ls-tree', '-r', '--name-only', BASE, GUIDE).split('\n') if x.endswith('.md'))
def source(p): return git('show', f'{BASE}:{GUIDE}/{p}.md')

# Links that are broken on ngrx.io too: old target -> the one that was meant.
LINKS = {
    'guide/store/why#why-use-ngrx-store-for-state-management': 'guide/store/why#why-use-ngrx-store-for-state-management?',
    '#comparison-with-ngif-and-async': '#comparison-with-*ngif-and-async',
    '#where-are-the-entityactions': '#where-are-the-entityactions?',
    'docs': 'guide/store/why',
}

def split(t):
    """The page without fenced code, and the code blocks."""
    out, code, fence, block = [], [], None, []
    for l in t.split('\n'):
        m = re.match(r'[ \t>]*(`{3,}|~{3,})', l)
        if fence is None and m: fence, block = m[1], [l]
        elif fence is not None:
            block.append(l)
            if re.match(r'[ \t>]*' + fence + r'+[ \t]*$', l):
                code.append('\n'.join(block)); out.append(f'⟦CODE {len(code)}⟧'); fence = None
        else: out.append(l)
    if fence: raise SystemExit('open code fence')
    return '\n'.join(out), code

def from_draft(p, t):
    """A draft of the local model without its known faults: a section written twice around </think>, code in place."""
    while '</think>' in t:
        before, after = t.split('</think>', 1)
        first = after.strip().split('\n')[0]
        i = ('\n' + before).rfind('\n' + first + '\n') if first else -1
        t = (before[:i] if i >= 0 else before) + after.lstrip('\n')
    text, code = split(t); src = split(source(p))[1]; at = 0
    for n, c in enumerate(code, 1):
        at = next((k for k in range(at, len(src)) if src[k].strip() == c.strip()), at)
        text = text.replace(f'⟦CODE {n}⟧', f'⟦code {at + 1}⟧', 1); at += 1
    return text.replace('⟦code ', '⟦CODE ').rstrip('\n') + '\n'

def heading_id(text):
    """The id ngrx.io gives a heading: made from its visible text (markdown-article.component.ts)."""
    codes = []
    def keep(m): codes.append(m[1] if m[1].strip() == '' else m[1]); return f'\0{len(codes) - 1}\0'
    t = re.sub(r'`([^`]+)`', keep, text)
    t = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', t)
    t = re.sub(r'<[^>]*>', '', t)
    t = re.sub(r'(\*\*|__)(.+?)\1', r'\2', t)
    t = re.sub(r'(?<!\w)([*_])(.+?)\1(?!\w)', r'\2', t)
    t = html.unescape(re.sub(r'\\([^\w\s])', r'\1', t))
    t = re.sub('\0(\\d+)\0', lambda m: codes[int(m[1])], t)
    return t.strip().lower().replace(' ', '-').replace(':', '').replace('@', '').replace('/', '-')

HEAD = r'(?m)^(#{1,6}) +(.+?)[ \t]*#*[ \t]*$'
def ids(p): return [heading_id(m[2]) for m in re.finditer(HEAD, split(source(p))[0])]

# TERMS.md: these stay in English, so their Arabic translations must not appear.
P = r'(?<![\u0600-\u06ff])(?:و|ف)?(?:ال|لل|بال|كال|ب|ل)?'
WRONG = [(P + ar + r'(?![\u0600-\u06ff])', en) for ar, en in (
    ('(?:مُ?خف[ّ]?ضات|مُ?خف[ّ]?ض)', 'reducer'), ('(?:مُ?كو[ّ]?نات|مُ?كو[ّ]?ن)', 'component'), ('(?:قالب|قوالب)', 'template'),
    ('(?:مُ?وج[ّ]?هات|مُ?وج[ّ]?ه)', 'directive / router'), ('(?:مُ?حد[ّ]?ِ?دات)', 'selectors'), ('(?:إشارة|إشارات)', 'signal'),
    ('(?:مزخرِ?ف|مزخرِ?فات)', 'decorator'), ('(?:حاقن|حقن (?:ال)?(?:اعتماديات|تبعيات))', 'injector / dependency injection'), ('(?:خط[ّ]?اف|خطافات)', 'hook'),
    ('(?:كيان|كيانات)', 'entity'), ('(?:تأثيرات جانبية|تأثير جانبي|التأثيرات الجانبية|آثار جانبية|الآثار الجانبية)', 'side effect'),
    ('(?:ترحيل|ترحيلات)', 'migration'), ('(?:اعتمادية|اعتماديات|تبعية|تبعيات)', 'dependency'), ('(?:[يتن]شترك|اشترك|اشتراك|اشتراكات)', 'subscribe / subscription'),
    ('(?:تسلسل(?! الهرمي)|قابلة? للتسلسل)', 'serialization / serializable'), ('(?:غير قابلة? للتغيير|ثبات البيانات)', 'immutable / immutability'),
    ('(?:[أيتن]?ُ?رسَ?لت?|إرسال|مُ?رسَ?لة?)(?= (?:(?:ال|لل|لـ|كل|هذا|هذه|أي)ـ? ?){0,2}actions?\\b)', 'dispatch'))]
# English only, so never as an explanation in brackets.
ONLY = r'[\u0600-\u06ff] \((?:dispatch|dispatched|dispatching|subscribe|subscribes|subscription|subscriptions|immutable|immutability|serializable|serialization|migration|migrations|dependency|dependencies)\)'
def terms(a):
    a, w = re.sub(r'`[^`\n]*`|<[^>]*>|\]\([^)]*\)|⟦[^⟧]*⟧', '', a), []
    for rx, en in WRONG:
        m = re.search(rx, a)
        if m: w.append(f'"{m[0]}": write {en} in English')
    m = re.search(ONLY, a)
    if m: w.append(f'"{m[0]}": English only, without Arabic and brackets')
    for part in re.split(r'(?m)^#{1,6} ', a):
        twice = [k for k, n in collections.Counter(x.lower() for x in re.findall(r'[\u0600-\u06ff] \(([A-Za-z][a-z -]+)\)', part)).items() if n > 1]
        if twice: w.append(f'brackets twice in the section "{part.strip()[:30]}": {twice[:4]}')
    return w

# First uses that probably lack the English word in brackets: hints to look at, not problems.
FIRST = (('(?:حالة|حالات)', 'state'), ('(?:دالة|دوال)(?! الصنف)', 'function'), ('(?:دالة|دوال) الصنف', 'method'), ('(?:كائن|كائنات|كائنًا)', 'object'),
    ('(?:خاصية|خصائص|خاصيتين|خاصيتان)', 'property'), ('(?:حدث|أحداث|حدثًا)', 'event'), ('(?:واجهة|واجهات)', 'interface'), ('(?:صنف|أصناف|صنفًا)', 'class'),
    ('(?:مصفوفة|مصفوفات)', 'array'), ('(?:وسيط|وسائط|وسيطًا)', 'argument'), ('(?:معامل|معاملات|معاملًا)', 'parameter'))
def hints(p):
    a, out = re.sub(r'<[^>]*>|\]\([^)]*\)|⟦[^⟧]*⟧|(?m:^[ \t]*\|.*$)', '', rd(f'{W}{p}.ar.md')), []
    for part in re.split(r'(?m)^#{1,6} ', a):
        head, _, body = part.partition('\n')
        for ar, en in FIRST:
            rx = P.replace('|ب|', '|ب|ك|') + ar + r'(?![\u0600-\u06ff])'
            for m in re.finditer(rx, body):
                if re.match(r'[^\n(.،]{0,30}\([A-Za-z]', body[m.end():]): break
                if body[m.end():].startswith(' `'): continue   # right before a name it may be left out
                if en == 'state' and re.search(r'(?:هذه|تلك|أي|إدارة) $', body[:m.start()]): continue   # "in this case", state management
                if en == 'function' and re.search(r'(?:دالة|دوال) $', body[:m.start()]): continue
                if en == 'class' and re.search(r'(?:دالة|دوال) $', body[:m.start()]): continue
                out.append(f'"{head.strip()[:25]}": {en}: …{body[max(0, m.start() - 15):m.end() + 20].strip()}…'.replace('\n', ' '))
                break
    return out

VISIBLE = r'\b(alt|title|aria-label)="[^"]*"'
def problems(p):
    e, a, w = rd(f'{W}{p}.en.md'), rd(f'{W}{p}.ar.md'), []
    for n, rx in (('code marks', r'(?m)^.*⟦CODE \d+⟧.*$'), ('headings', r'(?m)^#{1,6}(?= )'), ('front matter', r'(?m)^---$')):
        x, y = re.findall(rx, e), re.findall(rx, a)
        if x != y: w.append(f'{n} {len(x)}->{len(y)} {[z for z in x if z not in y][:3]}')
    rows = lambda t: [l.count('|') - l.count('\\|') for l in re.sub(r'`[^`\n]*`', '', t).split('\n') if l.lstrip().startswith('|')]
    if rows(e) != rows(a): w.append(f'table rows {len(rows(e))}->{len(rows(a))}')
    items = lambda t: len(re.findall(r'(?m)^[ \t]*(?:[-*+]|\d+\.) ', t))
    if items(e) != items(a): w.append(f'list items {items(e)}->{items(a)}')
    links = lambda t: sorted(re.findall(r'\]\(([^)\s]+)', t))
    if links(e) != links(a): w.append('links ' + str(list((collections.Counter(links(e)) - collections.Counter(links(a))) + (collections.Counter(links(a)) - collections.Counter(links(e))))[:4]))
    tags = lambda t: sorted(re.sub(r'\s+', ' ', re.sub(VISIBLE, r'\1', x)) for x in re.findall(r'</?[A-Za-z][^<>]*>', re.sub(r'`[^`\n]*`', '', t)))
    if tags(e) != tags(a): w.append('tags ' + str(list(set(tags(e)) ^ set(tags(a)))[:4]))
    inline = lambda t: collections.Counter(re.findall(r'`[^`\n]+`', t))
    miss = inline(e) - inline(a); more = [x for x in inline(a) if x not in inline(e)]
    if sum(miss.values()) > max(1, .05 * sum(inline(e).values())): w.append(f'inline code missing {list(miss)[:4]}')
    if more: w.append(f'inline code not in the English page {more[:4]}')
    if re.search('[\u200e\u200f\u202a-\u202e\u2066-\u2069]', a): w.append('direction mark')
    if re.search('[٠-٩]', a): w.append('Arabic-Indic digit')
    if 'اً' in a: w.append('tanween اً (write ًا)')
    if re.search('[\u0600-\u06ff]\\s*[,;?](?=\\s|$)', a): w.append('Latin , ; or ? after an Arabic word')
    if re.search(r'\{#', a): w.append('heading id (the kit adds them)')
    paragraphs = lambda t: len([x for x in re.split(r'\n\s*\n', t) if x.strip()])
    if paragraphs(e) != paragraphs(a): w.append(f'paragraphs {paragraphs(e)}->{paragraphs(a)}')
    # Terms stay in English, so only whole English sentences are suspicious.
    text = re.sub(r'`[^`\n]*`|<[^>]*>|\]\([^)]*\)|⟦[^⟧]*⟧|https?://\S+', '', a)
    left = [l.strip()[:60] for l in text.split('\n') if len(re.findall(r'[A-Za-z][A-Za-z-]+', l)) >= 6 and not re.search('[\u0600-\u06ff]', l)]
    if left: w.append(f'English lines {left[:3]}')
    return w + terms(a)

def join(p):
    _, code = split(source(p)); a = rd(f'{W}{p}.ar.md'); names = iter(ids(p))
    a = re.sub(HEAD, lambda m: f'{m[1]} {m[2]} {{#{next(names)}}}', a)
    a = re.sub(r'⟦CODE (\d+)⟧', lambda m: code[int(m[1]) - 1], a)
    a = re.sub(r'\]\((/?)([^)\s]+)', lambda m: f']({m[1]}{LINKS.get(m[2], m[2])}', a)
    wr(f'{R}/{GUIDE}/{p}.md', a)

if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''
    if c == 'prep':
        n = 0
        for p in pages():
            t, code = split(source(p)); wr(f'{W}{p}.en.md', t); n += len(t)
        print(len(pages()), 'pages', n, 'characters without code')
    elif c == 'draft':
        new = kept = none = 0
        for p in sys.argv[3:] or pages():
            f = f'{sys.argv[2]}/{p}.md'
            if os.path.exists(f'{W}{p}.ar.md'): kept += 1
            elif not os.path.exists(f): none += 1
            else: wr(f'{W}{p}.ar.md', from_draft(p, rd(f))); new += 1
        print('started from a draft', new, 'already there', kept, 'no draft', none)
    elif c in ('check', 'join'):
        todo = [re.sub(r'^(.*/)?work/|\.(ar|en)\.md$', '', x) for x in sys.argv[2:]] or pages(); bad = 0; miss = []
        for p in todo:
            if not os.path.exists(f'{W}{p}.ar.md'): miss.append(p); continue
            w = problems(p)
            if w: bad += 1; print(p, '|', ' ; '.join(w))
            elif c == 'join': join(p)
            if c == 'check' and len(sys.argv) > 2:
                for h in hints(p): print('hint', p, '|', h)
        print('pages', len(todo), 'missing', len(miss), miss[:5], 'with problems', bad)
        sys.exit(1 if bad or (miss and sys.argv[2:]) else 0)
    else: print(__doc__)
