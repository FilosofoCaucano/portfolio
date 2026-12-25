"""Checks the site without installing anything.   python build/check.py"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

import build
from content import HOME, MORE, PROJECTS, UI

ROOT = Path(__file__).resolve().parent.parent
bad = []


def check(ok, text):
    if not ok:
        bad.append(text)


# 1. The published pages are the ones build.py writes.
made = build.pages()
for name, text in made.items():
    f = ROOT / name
    check(f.exists() and f.read_text(encoding="utf-8") == text, f"{name} is out of date: run python build/build.py")


# 2. Every text has the three languages.
def texts(x, where):
    if isinstance(x, tuple) and x[0] == "steps":
        x = x[2:]  # the steps themselves are code, only the caption is text
    if isinstance(x, dict):
        for k, v in x.items():
            texts(v, f"{where}.{k}")
    elif isinstance(x, tuple) and all(isinstance(s, str) for s in x):
        check(len(x) == len(build.LANGS) and all(x), f"missing language in {where}: {x}")
    elif isinstance(x, (list, tuple)):
        for i, v in enumerate(x):
            texts(v, f"{where}[{i}]")


for name, data in (("UI", UI), ("HOME", HOME), ("PROJECTS", PROJECTS), ("MORE", MORE)):
    texts(data, name)


# 3. Links, pictures, headings and ids of every page.
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids, self.heads, self.noalt = [], [], [], 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        if re.fullmatch("h[1-6]", tag):
            self.heads.append(int(tag[1]))
        if tag == "img" and "alt" not in a:
            self.noalt += 1
        for k in ("href", "src"):
            if a.get(k):
                self.refs.append(a[k])
        self.refs += [s.split()[0] for s in a.get("srcset", "").split(",") if s.strip()]


pages = {}
for name in made:
    if name.endswith(".html"):
        pages[name] = Page()
        pages[name].feed(made[name])
for name, p in pages.items():
    check(p.heads.count(1) == 1, f"{name}: it must have one h1")
    check(all(b - a <= 1 for a, b in zip(p.heads, p.heads[1:])), f"{name}: a heading level is skipped")
    check(len(p.ids) == len(set(p.ids)), f"{name}: repeated id")
    check(p.noalt == 0, f"{name}: picture without alt")
    for r in p.refs:
        if re.match("https?:|mailto:", r):
            continue
        path, _, frag = r.partition("#")
        target = (ROOT / name).parent / path if path else ROOT / name
        check(target.exists(), f"{name}: broken link {r}")
        inner = target.resolve().relative_to(ROOT).as_posix() if target.exists() else None
        if frag and inner in pages:
            check(frag in pages[inner].ids, f"{name}: there is no #{frag} in {inner}")


# The models that turn come from world.js, which is built from world/.
world = (ROOT / "assets/world.js").read_text(encoding="utf-8")
for x in PROJECTS:
    check(re.search(rf"""["']?{x['id']}["']?:\{{bg:""", world), f"{x['id']}: its model is not in assets/world.js, build it again (see README)")


# 4. Contrast of text on every colour, also on the lightest and darkest facet (WCAG AA: 4.5).
def lum(c):
    v = [x / 255 / 12.92 if x / 255 <= .03928 else ((x / 255 + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]


rgb = lambda h: [int(h[i:i + 2], 16) for i in (1, 3, 5)]
over = lambda c, to, k: [x + (to - x) * k for x in c]
BONE, INK = "#F4EFE2", "#14231C"
text_on = [(BONE if x["ink"] == "light" else INK, x["bg"], x["id"]) for x in PROJECTS]
text_on += [(INK, "#F4EFE2", "text by day"), ("#4B5A50", "#F4EFE2", "soft text by day"), ("#1747D6", "#F4EFE2", "links by day"), (BONE, "#0B1D5C", "text at night"), ("#BCC8EC", "#0B1D5C", "soft text at night"),
            ("#FFD978", "#0B1D5C", "links at night"), (INK, "#E2B23C", "gold"), (BONE, "#1747D6", "sky"), ("#4B5A50", "#FFFCF4", "card by day"), ("#BCC8EC", "#132A75", "card at night")]
for fg, bg, who in text_on:
    for shade in (rgb(bg), over(rgb(bg), 255, .05), over(rgb(bg), 0, .045)):
        a, b = sorted((lum(rgb(fg)), lum(shade)), reverse=True)
        ratio = (a + .05) / (b + .05)
        check(ratio >= 4.5, f"contrast of {who}: {ratio:.2f}")

print("\n".join(bad) if bad else f"{len(pages)} pages, all good")
sys.exit(bool(bad))
