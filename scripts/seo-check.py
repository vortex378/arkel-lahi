#!/usr/bin/env python3
"""Crawl a running build and check the SEO basics on every sitemap URL.

Usage: python3 scripts/seo-check.py http://localhost:3123
Checks: status 200, <html lang>, exactly one <h1>, unique <title> and meta description, self-referencing
canonical, reciprocal hreflang with x-default, JSON-LD that parses, no noindex on listed pages, internal links
that resolve, and that drafts stay out of the sitemap.
"""
import json, re, sys, urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3123"
SITE = "https://www.arkellahi.com"
problems = []

def get(path):
    try:
        with urllib.request.urlopen(BASE + path) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.h1 = 0; self.title = ""; self._t = False; self.meta = {}; self.links = []; self.alts = {}
        self.canonical = None; self.lang = None; self.jsonld = []; self._j = False; self._buf = ""; self.hrefs = []
    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "html": self.lang = a.get("lang")
        if tag == "h1": self.h1 += 1
        if tag == "title": self._t = True
        if tag == "meta" and a.get("name"): self.meta[a["name"]] = a.get("content", "")
        if tag == "meta" and a.get("property"): self.meta.setdefault(a["property"], a.get("content", ""))
        if tag == "link" and a.get("rel") == "canonical": self.canonical = a.get("href")
        if tag == "link" and a.get("rel") == "alternate" and a.get("hreflang"): self.alts[a["hreflang"]] = a.get("href")
        if tag == "script" and a.get("type") == "application/ld+json": self._j = True; self._buf = ""
        if tag == "a" and a.get("href"): self.hrefs.append(a["href"])
    def handle_endtag(self, tag):
        if tag == "title": self._t = False
        if tag == "script" and self._j:
            self._j = False
            try: self.jsonld.append(json.loads(self._buf))
            except Exception as e: self.jsonld.append(e)
    def handle_data(self, d):
        if self._t: self.title += d
        if self._j: self._buf += d

status, xml = get("/sitemap.xml")
urls = re.findall(r"<loc>(.*?)</loc>", xml)
paths = [u.replace(SITE, "") or "/" for u in urls]
print(f"{len(paths)} URLs in the sitemap")
if any("overlap-checks-ef-core" in p for p in paths): problems.append("draft article listed in sitemap")

titles, descs, internal, pages = {}, {}, set(), {}
for p in paths:
    code, html = get(p)
    if code != 200: problems.append(f"{p}: status {code}"); continue
    pg = Page(); pg.feed(html); pages[p] = pg
    want_lang = "sq" if p == "/sq" or p.startswith("/sq/") else "en"
    if pg.lang != want_lang: problems.append(f"{p}: html lang={pg.lang}, expected {want_lang}")
    if pg.h1 != 1: problems.append(f"{p}: {pg.h1} <h1> elements")
    if not pg.title.strip(): problems.append(f"{p}: empty title")
    titles.setdefault(pg.title.strip(), []).append(p)
    d = pg.meta.get("description", "")
    if not (50 <= len(d) <= 200): problems.append(f"{p}: description length {len(d)}")
    descs.setdefault(d, []).append(p)
    if "noindex" in pg.meta.get("robots", ""): problems.append(f"{p}: noindex on a sitemap page")
    for k in ("og:image", "twitter:image"):
        if not pg.meta.get(k, "").startswith(SITE): problems.append(f"{p}: {k} missing or not absolute, shared links show no picture")
    expected = SITE + ("" if p == "/" else p)
    if pg.canonical != expected: problems.append(f"{p}: canonical {pg.canonical}, expected {expected}")
    for j in pg.jsonld:
        if isinstance(j, Exception): problems.append(f"{p}: JSON-LD does not parse: {j}")
    if not pg.jsonld: problems.append(f"{p}: no JSON-LD")
    if p != "/" and p != "/sq":
        types = json.dumps([j for j in pg.jsonld if not isinstance(j, Exception)])
        if "BreadcrumbList" not in types: problems.append(f"{p}: no BreadcrumbList")
    for h in pg.hrefs:
        u = urlparse(urljoin(BASE + p, h))
        if u.netloc == urlparse(BASE).netloc: internal.add(u.path)

# hreflang must be reciprocal
for p, pg in pages.items():
    if not pg.alts: continue
    if set(pg.alts) != {"en", "sq", "x-default"}: problems.append(f"{p}: hreflang set {sorted(pg.alts)}")
    me = SITE + ("" if p == "/" else p)
    if me not in pg.alts.values(): problems.append(f"{p}: hreflang does not include itself")
    for lang, href in pg.alts.items():
        other = href.replace(SITE, "") or "/"
        o = pages.get(other)
        if not o: problems.append(f"{p}: hreflang {lang} -> {other} not in sitemap"); continue
        if me not in o.alts.values(): problems.append(f"{p}: {other} does not link back")
    if pg.alts.get("x-default") != pg.alts.get("en"): problems.append(f"{p}: x-default is not English")

for t, ps in titles.items():
    if len(ps) > 1: problems.append(f"duplicate title {t!r}: {ps}")
for d, ps in descs.items():
    if len(ps) > 1: problems.append(f"duplicate description: {ps}")

broken = []
for path in sorted(internal):
    if path.startswith("/_next") or path.endswith((".mp4", ".webp", ".jpg", ".png", ".svg", ".txt", ".xml")): continue
    code, _ = get(path)
    if code != 200: broken.append((path, code))
for b in broken: problems.append(f"internal link {b[0]} -> {b[1]}")

# drafts: reachable but noindex
code, html = get("/engineering/overlap-checks-ef-core")
pg = Page(); pg.feed(html)
if code != 200 or "noindex" not in pg.meta.get("robots", ""): problems.append("draft article is not noindex")

print(f"{len(internal)} internal links checked")
print("\n".join(problems) if problems else "All checks passed")
sys.exit(1 if problems else 0)
