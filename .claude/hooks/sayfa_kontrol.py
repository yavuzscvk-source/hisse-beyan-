#!/usr/bin/env python3
"""PostToolUse: kok dizindeki bir .html yazilinca CLAUDE.md'deki sayfa yapisini kontrol eder.

Kontroller: sitemap.xml kaydi, Vercel Analytics betigi, footer'da freelancervergi.com.tr linki,
yasal sayfalar disinda JSON-LD sema. Eksik varsa cikis kodu 2 ve stderr mesaji.
"""
import json
import os
import sys

YASAL = {"hakkinda.html", "iletisim.html", "gizlilik-politikasi.html", "color-factory-privacy.html", "last-hold-privacy.html"}

try:
    veri = json.load(sys.stdin)
except Exception:
    sys.exit(0)

dosya = (veri.get("tool_input") or {}).get("file_path") or ""
kok = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
yol = os.path.relpath(os.path.abspath(dosya), kok).replace(os.sep, "/")
if "/" in yol or not yol.endswith(".html") or not os.path.exists(os.path.join(kok, yol)):
    sys.exit(0)

with open(os.path.join(kok, yol), encoding="utf-8") as f:
    html = f.read()
try:
    with open(os.path.join(kok, "sitemap.xml"), encoding="utf-8") as f:
        sitemap = f.read()
except OSError:
    sitemap = ""

eksik = []
ad = yol[: -len(".html")]
loc = "/</loc>" if ad == "index" else "/" + ad + "</loc>"
if loc not in sitemap:
    eksik.append(f"sitemap.xml'e {ad} kaydi")
if "_vercel/insights" not in html and "va.vercel" not in html:
    eksik.append("Vercel Web Analytics betigi")
if "freelancervergi.com.tr" not in html:
    eksik.append("footer'da freelancervergi.com.tr linki")
if yol not in YASAL and "application/ld+json" not in html:
    eksik.append("JSON-LD sema (rehberde Article + Breadcrumb + FAQPage)")

if eksik:
    print(f"Sayfa kontrolu ({yol}) eksik: " + "; ".join(eksik), file=sys.stderr)
    sys.exit(2)
