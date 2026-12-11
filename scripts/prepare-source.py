"""Extract text/assets from the supplied HTML snapshots, without executing source JS."""
from html.parser import HTMLParser
from pathlib import Path
import hashlib, json, re, shutil

ROOT = Path(__file__).resolve().parent.parent
class Node:
    def __init__(self, tag='', attrs=()):
        self.tag, self.attrs, self.children = tag, dict(attrs), []
    def find(self, tag=None, cls=None):
        return [n for n in self.walk() if (tag is None or n.tag == tag) and (cls is None or cls in n.attrs.get('class','').split())]
    def walk(self):
        for child in self.children:
            if isinstance(child, Node):
                yield child
                yield from child.walk()
    def text(self):
        return ' '.join(''.join(c.text() if isinstance(c,Node) else c for c in self.children).split())
class Parser(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.root = Node(); self.stack = [self.root]; self.feed(source)
    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs); self.stack[-1].children.append(node)
        if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}: self.stack.append(node)
    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1, 0, -1):
            if self.stack[i].tag == tag:
                self.stack = self.stack[:i]; break
    def handle_data(self, data): self.stack[-1].children.append(data)

def parse(file): return Parser((ROOT/file).read_text(encoding='utf-8')).root
def image(n): return '/legacy' + n.find('img')[0].attrs['src']
def background(n): return '/legacy' + re.search(r'url\(([^)]+)\)', n.attrs['style']).group(1)
def products(root):
    items = []
    for p in root.find(cls='product'):
        pid = re.search(r'/product/(\d+)', next(n.attrs['onclick'] for n in p.walk() if 'onclick' in n.attrs and '/product/' in n.attrs['onclick'])).group(1)
        items.append(dict(id=pid, name=p.find(cls='prod-title')[0].text(), image=image(p), priceText=p.find(cls='price-sale')[0].text()))
    return items

home, menu, contact = parse('home/index.html'), parse('menu/shop.html'), parse('contact/contact.html')
data = {
    'slides': [dict(image=background(n), title=n.find('h1')[0].text(), subtitle=n.find('h1')[1].text()) for n in home.find(cls='slider-item')],
    'services': [dict(icon=n.find(cls='icon')[0].find('span')[0].attrs['class'], title=n.find('h3')[0].text(), text=n.find(cls='media-body')[0].find('span')[0].text()) for n in home.find(cls='services')],
    'categories': [dict(image=background(n), label=n.find('h2')[0].text()) for n in home.find(cls='category-wrap')],
    'homeProducts': products(home), 'menuProducts': products(menu),
    'menuCategories': [dict(id=str(i), label=n.text()) for i,n in enumerate(menu.find(cls='product-category')[0].find('li'))],
    'testimonials': [dict(image=background(n.find(cls='user-img')[0]), text=n.find(cls='line')[0].text(), name=n.find(cls='name')[0].text(), position=n.find(cls='position')[0].text()) for n in home.find(cls='testimony-wrap')],
    'maps': [n.attrs['src'] for n in contact.find('iframe')],
}
(ROOT/'data').mkdir(exist_ok=True)
(ROOT/'data/source.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

collisions = []; placeholders = []; copied = {}
for folder in ['home','menu','contact']:
    for part in ['img','fonts','fonts.gstatic.com']:
        origin = ROOT/folder/part
        if not origin.exists(): continue
        for file in origin.rglob('*'):
            if not file.is_file(): continue
            relative = Path(part)/file.relative_to(origin)
            payload = file.read_bytes()
            if payload.startswith(b'No Content:'):
                placeholders.append(str(file.relative_to(ROOT))); continue
            digest = hashlib.sha256(payload).hexdigest()
            if str(relative) in copied and copied[str(relative)] != digest:
                collisions.append(str(file.relative_to(ROOT))); continue
            copied[str(relative)] = digest
            dest = ROOT/'public/legacy'/relative
            dest.parent.mkdir(parents=True,exist_ok=True); shutil.copy2(file,dest)
if collisions: raise RuntimeError(f'Asset content collisions require explicit mapping: {collisions}')

css_root = ROOT/'public/legacy/css'; css_root.mkdir(parents=True,exist_ok=True)
for name in ['style.css','styles.css','nav.css','animate.css','owl.carousel.min.css','owl.theme.default.min.css','flaticon.css']:
    text = (ROOT/'home/css'/name).read_text(encoding='utf-8')
    # Retain only available modern font formats. Dead legacy fallbacks caused 404s in source.
    if name == 'flaticon.css':
        text = re.sub(r'@font-face\s*\{.*?\}', '@font-face { font-family: Flaticon; src: url("../fonts/flaticon/font/Flaticon.woff") format("woff"); }', text, count=1, flags=re.S)
        text = re.sub(r'@media screen and \(-webkit-min-device-pixel-ratio:0\)\s*\{.*?\}\s*\}', '', text, flags=re.S)
    if name == 'owl.carousel.min.css':
        text = re.sub(r'url\([\'\"]?owl\.video\.play\.png[\'\"]?\)', 'none', text)
    if name == 'styles.css':
        text = text.replace('url("../img/client/shop/product-26.webp")', 'none')
    (css_root/name).write_text(text,encoding='utf-8')
for name, family, fontpath, fmt in [('icomoon.css','icomoon','../fonts/icomoon/icomoon.ttf','truetype'),('ionicons.min.css','Ionicons','../fonts/ionicons/fonts/ionicons.woff2','woff2')]:
    text = (ROOT/'home/css'/name).read_text(encoding='utf-8')
    text = re.sub(r'@font-face\s*\{.*?\}', f'@font-face {{ font-family: "{family}"; src: url("{fontpath}") format("{fmt}"); font-weight:normal; font-style:normal; font-display:block; }}', text, count=1, flags=re.S)
    (css_root/name).write_text(text,encoding='utf-8')
fonts = '\n'.join(p.read_text(encoding='utf-8') for p in sorted((ROOT/'home/fonts.googleapis.com').glob('*.css')))
fonts = fonts.replace('https://fonts.gstatic.com/', '/legacy/fonts.gstatic.com/')
(css_root/'fonts.css').write_text(fonts,encoding='utf-8')

(ROOT/'public/brand').mkdir(parents=True,exist_ok=True)
logo = Path(r'C:\Users\NYX\.codex\generated_images\01a2630d-8629-7c90-a548-ec144b5f07c8\exec-0381ad11-6821-48e7-a644-a88cdee63fa1.png')
if logo.exists(): shutil.copy2(logo, ROOT/'public/brand/logo.png')

audit = ROOT/'docs/migration/three-page-audit.md'
audit.write_text('# Source audit\n\nSources: home/index.html, menu/shop.html, contact/contact.html.\n\n'
    f'Extracted {len(data["slides"])} hero slides, {len(data["homeProducts"])} home products, {len(data["menuProducts"])} menu products, {len(data["testimonials"])} testimonials, {len(data["maps"])} maps.\n\n'
    f'{len(copied)} unique asset paths; conflicting names with different content: {len(collisions)}. Skipped {len(placeholders)} No Content placeholder files; complete home fonts used instead.\n\n'
    'Menu pages 2/3 and product category mapping are not supplied. No source cart script/token is copied into the application. Dead font-format fallbacks removed; existing TTF/WOFF/WOFF2 retained. Open Iconic is absent from the source; the mobile menu uses CSS bars.\n',encoding='utf-8')
print(f'Prepared {len(copied)} assets and source.json; menu products: {len(data["menuProducts"])}; collisions: {len(collisions)}')
