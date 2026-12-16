#!/usr/bin/env python3
"""يولّد صفحات الحالات المنشورة (c/<slug>/) + sitemap.xml من Firestore."""
import json, os, re, shutil, urllib.parse, urllib.request, html, datetime

KEY = os.environ.get("FB_KEY", "AIzaSyCiVxRa_M7yedAV6D46-0JVdcdkWe__SRo")
PROJECT = os.environ.get("PROJECT", "sijli-8bc11")
BASE = "https://sijli.itqan-ifrs.com"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def val(v):
    if v is None:
        return ""
    if "stringValue" in v:
        return v["stringValue"]
    if "booleanValue" in v:
        return v["booleanValue"]
    if "integerValue" in v:
        return int(v["integerValue"])
    if "doubleValue" in v:
        return float(v["doubleValue"])
    if "timestampValue" in v:
        return v["timestampValue"]
    if "arrayValue" in v:
        return [val(x) for x in v["arrayValue"].get("values", [])]
    return ""


def fetch_all():
    docs, token = [], None
    while True:
        url = ("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/sharedEntries?key=%s&pageSize=300"
               % (PROJECT, KEY))
        if token:
            url += "&pageToken=" + urllib.parse.quote(token)
        with urllib.request.urlopen(url, timeout=30) as r:
            data = json.load(r)
        docs.extend(data.get("documents", []))
        token = data.get("nextPageToken")
        if not token:
            break
    return docs


def esc(s):
    return html.escape(str(s or ""), quote=True)


PAGE = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — سجلّي</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="سجلّي — يوميات المحاسب">
<meta property="og:title" content="{title} — سجلّي">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta name="theme-color" content="#0d7d74">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230d7d74'/%3E%3Cpath d='M18 16h20a8 8 0 0 1 8 8v24a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V16z' fill='%23fff' opacity='.95'/%3E%3Cpath d='M24 26h16M24 34h16M24 42h10' stroke='%230d7d74' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<style>
.pub-head{{background:#fff;border-bottom:1px solid var(--line);padding:16px 0}}
.pub-head .wrap{{display:flex;align-items:center;gap:10px;flex-wrap:wrap}}
.pub-body{{padding:28px 0 70px}}
.pub-card{{background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px;box-shadow:var(--shadow)}}
.pub-card h1{{font-size:24px;letter-spacing:-.4px;margin-bottom:10px}}
.pub-meta{{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:12.5px;color:var(--muted);margin-bottom:16px}}
.pub-sec{{margin-top:18px}}
.pub-sec h2{{font-size:13px;font-weight:700;color:#334155;margin-bottom:6px}}
.pub-text{{font-size:15px;white-space:pre-wrap;background:#fbfcfd;border:1px solid var(--line);border-radius:12px;padding:14px;line-height:1.85}}
.pub-cta{{background:linear-gradient(135deg,#0d7d74,#0a6159);color:#fff;border-radius:18px;padding:22px;margin-top:18px}}
.pub-cta h2{{font-size:17px;margin-bottom:6px}}
.pub-cta p{{font-size:13.5px;opacity:.92;margin-bottom:12px}}
.pub-cta a{{background:#fff;color:#0a6159;border-radius:11px;padding:9px 16px;font-weight:700;font-size:14px;display:inline-block}}
</style>
<script type="application/ld+json">{ld}</script>
</head>
<body>
<header class="pub-head">
  <div class="wrap">
    <a class="brand" href="/" style="text-decoration:none">
      <span class="brand-mark" style="color:var(--primary)">
        <svg viewBox="0 0 64 64" width="28" height="28"><rect width="64" height="64" rx="15" fill="currentColor"/><path d="M18 15h19a9 9 0 0 1 9 9v25a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V15z" fill="#fff" opacity=".96"/><path d="M24.5 26h15M24.5 34h15M24.5 42h9" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>
      </span>
      <span class="brand-text"><strong>سجلّي</strong><small>يوميات المحاسب</small></span>
    </a>
    <span style="margin-inline-start:auto"></span>
    <a class="btn btn-outline btn-sm" href="/">افتح سجلّي</a>
  </div>
</header>
<main class="pub-body">
  <div class="wrap">
    <article class="pub-card">
      <h1>{title}</h1>
      <div class="pub-meta">{meta}</div>
      {body}
    </article>
    <div class="pub-cta">
      <h2>عندك مشاكل شغل بتتكرر؟</h2>
      <p>سجلّي بيحوّل كل مشكلة قابلتك لقاعدة معرفة شخصية قابلة للبحث — مجانًا.</p>
      <a href="/">جرّب سجلّي</a>
    </div>
  </div>
</main>
<footer class="site-foot"><div class="wrap foot-in"><span>سجلّي — يوميات المحاسب · قاعدة معرفة شخصية</span></div></footer>
</body>
</html>
"""


def main():
    docs = fetch_all()
    pubs = []
    for d in docs:
        f = {k: val(v) for k, v in (d.get("fields") or {}).items()}
        if not f.get("isPublic"):
            continue
        slug = re.sub(r"[^a-z0-9-]", "", str(f.get("slug") or "").lower())
        if not slug or not f.get("title"):
            continue
        f["slug"] = slug
        pubs.append(f)

    cdir = os.path.join(ROOT, "c")
    os.makedirs(cdir, exist_ok=True)
    keep = set()
    for f in pubs:
        slug = f["slug"]
        keep.add(slug)
        url = BASE + "/c/" + slug + "/"
        desc = re.sub(r"\s+", " ", str(f.get("problem") or f.get("solution") or ""))[:155]
        tags = "".join('<span class="chip tag">#%s</span>' % esc(t) for t in (f.get("tags") or []))
        meta = ('<span class="status-pill %s">%s</span>' % ("solved" if f.get("status") == "solved" else "open",
                                                           "اتحلت" if f.get("status") == "solved" else "معلقة"))
        if f.get("category"):
            meta += '<span class="chip cat">%s</span>' % esc(f["category"])
        if f.get("standardCode"):
            meta += '<span class="chip std">%s</span>' % esc(f["standardCode"])
        meta += tags
        body = ""
        if f.get("problem"):
            body += '<div class="pub-sec"><h2>المشكلة</h2><div class="pub-text">%s</div></div>' % esc(f["problem"])
        if f.get("solution"):
            body += '<div class="pub-sec"><h2>الحل</h2><div class="pub-text">%s</div></div>' % esc(f["solution"])
        if f.get("standardCode") or f.get("standardRef"):
            body += '<div class="pub-sec"><h2>المرجع النظامي</h2><div class="pub-text">%s</div></div>' % esc(
                " — ".join([x for x in [f.get("standardCode"), f.get("standardRef")] if x]))
        ld = json.dumps({
            "@context": "https://schema.org", "@type": "Article",
            "headline": f.get("title"), "inLanguage": "ar",
            "datePublished": datetime.datetime.utcfromtimestamp((f.get("publishedAt") or 0) / 1000).isoformat() + "Z"
            if f.get("publishedAt") else None,
            "publisher": {"@type": "Organization", "name": "سجلّي"},
            "mainEntityOfPage": url,
        }, ensure_ascii=False)
        out_dir = os.path.join(cdir, slug)
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8") as fh:
            fh.write(PAGE.format(title=esc(f.get("title")), desc=esc(desc), url=url, meta=meta, body=body, ld=ld))

    for name in os.listdir(cdir):
        p = os.path.join(cdir, name)
        if os.path.isdir(p) and name not in keep:
            shutil.rmtree(p)

    today = datetime.date.today().isoformat()
    urls = [(BASE + "/", today)] + [(BASE + "/c/" + f["slug"] + "/", today) for f in pubs]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, mod in urls:
        sm.append("  <url><loc>%s</loc><lastmod>%s</lastmod></url>" % (u, mod))
    sm.append("</urlset>")
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(sm) + "\n")
    print("public entries: %d" % len(pubs))


if __name__ == "__main__":
    main()
