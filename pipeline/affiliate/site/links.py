#!/usr/bin/env python3
"""記事なし・ボタンだけのリンク集ページ（/links/）。data/*.json の商品を新しい順に並べる。
使い方: python3 links.py   （認証はプロキシが付与）"""
import json, glob, os, html
from publish import api, amazon, upsert, HERE
E = html.escape
items, seen = [], set()
for fn in sorted(glob.glob(os.path.join(HERE, 'data', '*.json')), reverse=True):
    for s in json.load(open(fn))['sets']:
        for it in sorted(s['items'], key=lambda x: x['rank']):
            if it['kw'] in seen: continue
            seen.add(it['kw']); items.append(it)
CSS = """<style>
.header-container,.breadcrumb,.entry-title,.date-tags,.sns-share,.sns-follow,.toc,.footer,.go-to-top,.mobile-footer-menu-buttons,#navi,.sidebar{display:none!important}
body{background:#f6f1ea!important}.main{background:none!important;border:none!important;box-shadow:none!important;padding:8px!important}
.lk a{display:block;margin:0 auto 12px;max-width:460px;padding:16px 18px;border-radius:14px;background:#fff;color:#222!important;
text-decoration:none!important;font-weight:700;font-size:17px;box-shadow:0 2px 8px rgba(0,0,0,.08);border-left:6px solid #ff9900}
.lk a span{float:right;color:#ff9900}
.lk-note{max-width:460px;margin:18px auto 0;font-size:11px;color:#888;text-align:center}
</style>"""
body = CSS + '<div class="lk">' + ''.join(
    f'<a href="{E(amazon(it["kw"]))}" target="_blank" rel="nofollow sponsored noopener">{E(it["name"])}<span>›</span></a>' for it in items)
body += '</div><p class="lk-note">#PR Amazonのアソシエイトとして、当サイトは適格販売により収入を得ています。</p>'
r = upsert('pages', 'links', {'title': 'リンク', 'slug': 'links', 'status': 'publish', 'content': body})
print(r.get('link'), len(items))
