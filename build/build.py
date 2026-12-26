"""Writes the pages of the site from content.py.   python build/build.py"""
import html
import json
import random
from pathlib import Path

from content import GH, HOME, LINKEDIN, MORE, PROJECTS, SITE, UI

ROOT = Path(__file__).resolve().parent.parent
LANGS = ("en", "es", "pt-BR")
LANG_NAMES = ("English", "Español", "Português")
FOLDER = ("projects", "proyectos", "projetos")
HOMEPAGE = ("index.html", "es.html", "pt.html")
LOGO = ('<svg class="logo" viewBox="0 0 64 48" aria-hidden="true"><path fill="#E2B23C" d="M2 34 13 27h38l11 7-11 8H13z"/><path fill="#B5871F" d="M2 34h60l-11 8H13z"/>'
        '<path fill="#F0C75A" d="M18 32 23 7l9-3v31z"/><path fill="#C9982B" d="M32 4l9 3 5 25-14 3z"/><path fill="#D63F2C" d="M18.8 28 20 22l12 2.500v7z"/><path fill="#A82C1E" d="M32 24.500 44 22l1.200 6L32 31.500z"/>'
        '<path fill="#2A5BD7" d="m18 32 .8-4L32 31.500V35z"/><path fill="#173A96" d="M32 31.500 45.200 28l.8 4-14 3z"/></svg>')
MOON = '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.500 14.500 20 8 19l-4-5.500L5 7l5-3.500-.5 5L13 13.500z"/></svg>'
SUN = '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 7 4 2 1 4-3 4h-4l-3-4 1-4zM11 1h2v3h-2zM11 20h2v3h-2zM1 11h3v2H1zM20 11h3v2h-3zM3.500 5 5 3.500 7 5.600 5.600 7zM17 18.400 18.400 17l2.100 2L19 20.500zM3.500 19l2.100-2L7 18.400 5 20.500zM17 5.600 19 3.500 20.500 5l-2.100 2z"/></svg>'


def e(s):
    return html.escape(s, quote=True)


def url(lang, project=None):
    """Path of a page from the root of the site."""
    return HOMEPAGE[lang] if project is None else f"{FOLDER[lang]}/{project['slug'][lang]}.html"


# These pages choose their language with ?lang=, so each version of the site opens them in its own.
SPEAK = ("https://filosofocaucano.github.io/creciente/", "https://colombiasepuebla.com/", "https://filosofocaucano.github.io/cenit/", "https://filosofocaucano.github.io/music-machine-learning-frontend/")


def spoken(address, lang):
    return f"{address}?lang={LANGS[lang][:2]}" if address in SPEAK else address


def head(lang, title, desc, project=None, image="assets/og.jpg", image_alt=""):
    up = "../" if project else ""
    full = lambda i: f"{SITE}/" + ("" if project is None and i == 0 else url(i, project))
    return f"""<!doctype html>
<html lang="{LANGS[lang]}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="{project['bg'] if project else '#1747D6'}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Willian David Correa">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:url" content="{full(lang)}">
  <meta property="og:image" content="{SITE}/{image}">
  <meta property="og:image:alt" content="{e(image_alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="{full(lang)}">
{chr(10).join(f'  <link rel="alternate" hreflang="{code}" href="{full(i)}">' for i, code in enumerate(LANGS))}
  <link rel="alternate" hreflang="x-default" href="{full(0)}">
  <link rel="icon" type="image/svg+xml" href="{up}assets/favicon.svg">
  <link rel="icon" type="image/png" href="{up}assets/favicon.png">
  <link rel="preload" as="font" type="font/woff2" href="{up}assets/fonts/rubik-800.woff2" crossorigin>
  <link rel="stylesheet" href="{up}assets/style.css">
  <script>
    /* Apply a saved theme before first paint, so the page does not flash. */
    try {{ var t = localStorage.getItem('theme'); if (t) document.documentElement.setAttribute('data-theme', t); }} catch (e) {{}}
  </script>
</head>
"""


def bar(lang, project=None):
    home = f"../{HOMEPAGE[lang]}" if project else ""
    there = lambda i: f"../{url(i, project)}" if project else HOMEPAGE[i]
    langs = "".join(f'<a href="{there(i)}" lang="{code}" hreflang="{code}" title="{LANG_NAMES[i]}" aria-label="{LANG_NAMES[i]}"{" aria-current=true" if i == lang else ""}>{code[:2].upper()}</a>' for i, code in enumerate(LANGS))
    t = lambda k: e(UI[k][lang])
    return f"""  <header class="bar">
    <a class="brand" href="{home or '#top'}">{LOGO}<span>FilosofoCaucano</span></a>
    <nav aria-label="{'Main' if lang == 0 else 'Principal'}">
      <a class="wide" href="{home}#projects">{t('projects')}</a>
      <a class="wide" href="{home}#about">{t('about')}</a>
      <a class="wide" href="{home}#contact">{t('contact')}</a>
      <span class="langs">{langs}</span>
      <button class="toggle" id="theme-toggle" type="button" title="{t('theme')}">{MOON}{SUN}<span class="to-dark">{t('to_dark')}</span><span class="to-light">{t('to_light')}</span></button>
    </nav>
  </header>
"""


def model(pid, alt, up="", size=480, lazy=True):
    base = f"{up}assets/dioramas/{pid}"
    return (f'<img src="{base}.webp" srcset="{base}-480.webp 480w, {base}.webp 960w" sizes="(max-width: 860px) 86vw, {size}px" '
            f'width="960" height="960" alt="{e(alt)}"{" loading=lazy" if lazy else " fetchpriority=high"}>')


def link(href, text, cls=""):
    return f'<a{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} href="{e(href)}">{e(text)}</a>'


def home(lang):
    p = lambda pair: e(pair[lang])
    stops = "".join(f"""
        <li class="stop">
          <a class="model" href="{url(lang, x)}" tabindex="-1" aria-hidden="true">{model(x['id'], '')}</a>
          <div class="words">
            <h3><a href="{url(lang, x)}">{p(x['name'])}</a></h3>
            <p class="line">{p(x['line'])}</p>
            <p class="meta">{p(x['status'])}<br>{e(x['stack'])}</p>
            <p class="actions">{link(url(lang, x), UI['story'][lang], 'btn')}{link(spoken(x['links'][0][0], lang), x['links'][0][1][lang], 'plain')}</p>
          </div>
        </li>""" for x in PROJECTS)
    more = "".join(f"""
          <li><a href="{GH}/{x['id']}">{model(x['id'], x['alt'][lang], size=220)}<span><strong>{p(x['name'])}</strong><span>{p(x['text'])}</span><small>{e(x['stack'])}</small></span></a></li>""" for x in MORE)
    facts = "".join(f"<dt>{p(a)}</dt><dd>{p(b)}</dd>" for a, b in HOME["facts"])
    about = "".join(f"<p>{p(x)}</p>" for x in HOME["about_p"])
    return head(lang, HOME["title"][lang], HOME["desc"][lang], image_alt=HOME["scene_alt"][lang]) + f"""<body class="home">
  <a class="skip" href="#projects">{e(UI['skip'][lang])}</a>
  <div class="hero" id="top">
    <div class="scene" id="valley" role="img" aria-label="{p(HOME['scene_alt'])}"></div>
{bar(lang)}
    <div class="wrap intro">
      <h1>Willian David Correa</h1>
      <p class="lede">{p(HOME['lede'])}</p>
      <p class="actions">{link(GH, 'GitHub', 'btn sun')}{link(LINKEDIN, 'LinkedIn', 'btn sky')}{link(f'assets/cv-{LANGS[lang][:2]}.pdf', HOME['cv'][lang], 'btn sky')}</p>
    </div>
  </div>

  <main>
    <section id="projects" class="ground" aria-labelledby="projects-title">
      <div class="wrap route">
        <div class="heading"><h2 id="projects-title">{e(UI['projects'][lang])}</h2><p>{p(HOME['projects_lead'])}</p></div>
        <ol class="stops">{stops}
        </ol>
      </div>
      <div class="wrap">
        <h2 class="small">{p(HOME['more'])}</h2>
        <ul class="more">{more}
        </ul>
      </div>
    </section>

    <section id="about" class="about" aria-labelledby="about-title">
      <div class="wrap">
        <img src="assets/avatar.webp" width="360" height="360" loading="lazy" alt="{p(HOME['avatar_alt'])}">
        <div><h2 id="about-title">{e(UI['about'][lang])}</h2>{about}</div>
        <dl>{facts}</dl>
      </div>
    </section>

    <section id="contact" class="contact" aria-labelledby="contact-title">
      <div class="wrap">
        <div>
          <h2 id="contact-title">{e(UI['contact'][lang])}</h2>
          <p>{p(HOME['contact_p'])}</p>
          <p class="actions">{link(LINKEDIN, 'LinkedIn', 'btn sun')}{link('mailto:williamdavidcv@gmail.com', HOME['email'][lang], 'btn sky')}</p>
        </div>
        {model('portfolio', HOME['home_alt'][lang], size=420)}
      </div>
    </section>
  </main>
  <footer class="wrap foot"><p>{p(HOME['foot'])}</p></footer>
  <script src="assets/script.js" defer></script>
</body>
</html>
"""


def block(b, lang):
    kind, p = b[0], lambda pair: e(pair[lang])
    pic = lambda f: f if isinstance(f, str) else f[lang]
    zoom = lambda src, img: f'<a class="zoom" href="{src}" title="{e(UI["enlarge"][lang])}">{img}</a>'
    if kind == "h":
        return f"<h2>{p(b[1])}</h2>"
    if kind == "p":
        return f"<p>{p(b[1])}</p>"
    if kind == "list":
        return "<ul>" + "".join(f"<li>{p(x)}</li>" for x in b[1]) + "</ul>"
    if kind == "code":
        return f'<figure class="code"><pre tabindex="0" role="region" aria-label="{p(b[2])}"><code>{e(b[1])}</code></pre><figcaption>{p(b[2])}</figcaption></figure>'
    if kind == "img":
        cap = f"<figcaption>{p(b[3])}</figcaption>" if b[3] else ""
        src = f"../assets/img/{pic(b[1])}"
        return '<figure class="shot">' + zoom(src, f'<img src="{src}" width="880" height="{SIZES[pic(b[1])]}" loading="lazy" alt="{p(b[2])}">') + f"{cap}</figure>"
    if kind == "video":
        return f'<figure class="shot"><video controls preload="none" playsinline width="960" height="540" poster="../assets/shots/{b[2]}" src="{b[1]}" aria-label="{p(b[3])}"></video><figcaption>{p(b[4])}</figcaption></figure>'
    if kind == "shots":
        return '<div class="shots">' + "".join(zoom(f"../assets/shots/{pic(f)}", f'<img src="../assets/shots/{pic(f)}" width="640" height="360" loading="lazy" alt="{p(a)}">') for f, a in b[1]) + "</div>"
    if kind == "figures":
        num = lambda n: n if lang == 0 else n.replace(",", ".")
        return '<dl class="figures">' + "".join(f"<div><dt>{p(t)}</dt><dd>{num(n)}</dd></div>" for n, t in b[1]) + "</dl>"
    if kind == "bars":
        pct = " %" if lang == 1 else "%"
        return '<figure class="bars"><dl>' + "".join(f'<div{" class=best" if i == 0 else " class=small" if v < 15 else ""}><dt>{p(t)}</dt><dd style="--v:{v}%">{"<i></i>" if v < 15 else ""}<span>{v}{pct}</span></dd></div>' for i, (t, v) in enumerate(b[1])) + f"</dl><figcaption>{p(b[2])}</figcaption></figure>"
    if kind == "steps":
        return '<figure class="steps"><ol>' + "".join(f"<li><code>{e(c)}</code><span>{e(r)}</span></li>" for c, r in b[1]) + f"</ol><figcaption>{p(b[2])}</figcaption></figure>"
    raise ValueError(kind)


def story(lang, i):
    x, n = PROJECTS[i], PROJECTS[(i + 1) % len(PROJECTS)]
    p, t = lambda pair: e(pair[lang]), lambda k: e(UI[k][lang])
    arrow = lambda d: f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{"M15 4 7 12l8 8" if d < 0 else "m9 4 8 8-8 8"}"/></svg>'
    title = f"{x['name'][lang]} · Willian David Correa"
    blocks = "\n".join("      " + block(b, lang) for b in x["story"])
    # Opened by script.js. Without it, the link of each picture opens the picture.
    side = lambda k, d: f'<button type="button" data-go="{d}" aria-label="{t(k)}">{arrow(d)}</button>'
    viewer = f"""  <dialog class="viewer" aria-label="{t('enlarged')}"><p aria-live="polite"></p><div>{side('before', -1)}<button type="button" data-go="0" class="btn">{t('close')}</button>{side('after', 1)}</div></dialog>
""" if 'class="zoom"' in blocks else ""
    return head(lang, title, x["line"][lang], x, f"assets/covers/{x['id']}.jpg", x["alt"][lang]) + f"""<body class="case">
  <a class="skip" href="#story">{t('skip')}</a>
  <div class="band {x['ink']}" style="--bg:{x['bg']}">
{bar(lang, x)}
    <div class="wrap top">
      <div>
        <p class="back"><a href="../{HOMEPAGE[lang]}#projects">{t('all')}</a></p>
        <h1>{p(x['name'])}</h1>
        <p class="lede">{p(x['line'])}</p>
        <p class="actions">{"".join(link(spoken(h, lang), s[lang], 'btn sun' if j == 0 else 'btn sky') for j, (h, s) in enumerate(x['links']))}</p>
      </div>
      <div class="turn" data-model="{x['id']}">
        {model(x['id'], x['alt'][lang], '../', 560, lazy=False)}
        <p class="hint"><button type="button" data-turn="-1" aria-label="{t('turn_left')}">{arrow(-1)}</button><span>{t('turn_hint')}</span><button type="button" data-turn="1" aria-label="{t('turn_right')}">{arrow(1)}</button></p>
      </div>
    </div>
  </div>
  <main id="story" class="wrap story">
    <dl class="facts"><dt>{t('status')}</dt><dd>{p(x['status'])}</dd><dt>{t('year')}</dt><dd>{x['year']}</dd><dt>{t('made_with')}</dt><dd>{e(x['stack'])}</dd></dl>
    <article>
{blocks}
    </article>
  </main>
  <a class="nextstop {n['ink']}" style="--bg:{n['bg']}" href="{n['slug'][lang]}.html"><span class="wrap"><span><small>{t('next')}</small><strong>{p(n['name'])}</strong><span>{p(n['line'])}</span></span>{model(n['id'], '', '../', 300)}</span></a>
  <footer class="wrap foot"><p>{p(HOME['foot'])}</p></footer>
{viewer}  <script src="../assets/script.js" defer></script>
</body>
</html>
"""


def facets():
    """Big flat triangles, as the sky of the valley. A tile that repeats without a seam."""
    r, n, m, w, h = random.Random(4), 6, 5, 960, 800
    jit = {(i, j): (r.uniform(-.3, .3), r.uniform(-.3, .3)) for i in range(n) for j in range(m)}
    pt = lambda i, j: (round((i + jit[i % n, j % m][0]) * w / n), round((j + jit[i % n, j % m][1]) * h / m))
    tone, out = {}, []
    for i in range(-1, n + 1):
        for j in range(-1, m + 1):
            a, b, c, d = pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)
            for k, tri in enumerate(((a, b, c), (a, c, d)) if (i + j) % 2 else ((a, b, d), (b, c, d))):
                v = tone.setdefault((i % n, j % m, k), r.choice((0, 0, 1, 2, 3)))
                if v:
                    out.append((v, "M" + "L".join(f"{x} {y}" for x, y in tri) + "z"))
    fill = {1: "#fff' fill-opacity='.05", 2: "#000' fill-opacity='.045", 3: "#fff' fill-opacity='.025"}
    body = "".join(f"<path fill='{fill[v]}' d='{''.join(d for k, d in out if k == v)}'/>" for v in fill)
    return f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'>{body}</svg>\n"


SIZES = json.loads((ROOT / "build/image-heights.json").read_text())


def pages():
    out = {}
    for lang in range(len(LANGS)):
        out[HOMEPAGE[lang]] = home(lang)
        for i, x in enumerate(PROJECTS):
            out[url(lang, x)] = story(lang, i)
    urls = "".join(f"  <url><loc>{SITE}/{'' if k == 'index.html' else k}</loc></url>\n" for k in out)
    out["sitemap.xml"] = f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n'
    out["assets/facets.svg"] = facets()
    out["assets/favicon.svg"] = LOGO.replace(' class="logo"', ' xmlns="http://www.w3.org/2000/svg"').replace('viewBox="0 0 64 48"', 'viewBox="0 -9 64 64"').replace(' aria-hidden="true"', "") + "\n"
    return out


if __name__ == "__main__":
    for name, text in pages().items():
        f = ROOT / name
        f.parent.mkdir(exist_ok=True)
        f.write_text(text, encoding="utf-8", newline="\n")
    print(len(pages()), "files written")
