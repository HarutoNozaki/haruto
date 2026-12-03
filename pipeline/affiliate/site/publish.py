#!/usr/bin/env python3
"""暮らしらくナビ (kurashiraku-navi.site) へ「今日のおすすめ商品」記事を投稿し、/today 固定ページを更新する。
使い方: python3 publish.py data/2026-12-04.json
認証はネットワークプロキシが自動で付ける（スクリプトにパスワードは書かない）。同じ slug は上書き更新。
"""
import json, sys, os, html, subprocess, urllib.parse, urllib.request

B = "https://kurashiraku-navi.site/wp-json/wp/v2"
AMZ_TAG = "fpsgearlab-22"
RAKU_ID = "5a51877d.b041dad3.5a51877e.52f0c3f6"
CAT_NAME = "今日のおすすめ商品"
HERE = os.path.dirname(os.path.abspath(__file__))


def api(method, path, data=None, raw=None, headers=None):
    h = {"Accept": "application/json"}
    body = None
    if raw is not None:
        body = raw
    elif data is not None:
        body = json.dumps(data).encode()
        h["Content-Type"] = "application/json"
    h.update(headers or {})
    req = urllib.request.Request(B + path, data=body, method=method, headers=h)
    with urllib.request.urlopen(req) as r:
        return json.loads(r.read())


def amazon(kw):
    return f"https://www.amazon.co.jp/s?k={urllib.parse.quote(kw)}&tag={AMZ_TAG}"


def rakuten(kw):
    u = f"https://search.rakuten.co.jp/search/mall/{urllib.parse.quote(kw)}/"
    return f"https://hb.afl.rakuten.co.jp/hgc/{RAKU_ID}/?pc={urllib.parse.quote(u, safe='')}"


E = html.escape
BTN = ("display:block;margin:10px auto;max-width:420px;padding:14px 10px;border-radius:40px;"
       "font-weight:bold;font-size:17px;text-align:center;text-decoration:none;box-shadow:0 3px 0 rgba(0,0,0,.25);")
DISCLOSURE = ('<p style="font-size:13px;color:#666;border:1px solid #ddd;padding:8px 12px;border-radius:6px;">'
              '<strong>#PR</strong> この記事には広告（アフィリエイトリンク）が含まれます。'
              'Amazonのアソシエイトとして、暮らしらくナビは適格販売により収入を得ています。</p>')
PRTAG = '<p style="text-align:right;margin:0 0 8px;"><span style="font-size:12px;color:#fff;background:#999;border-radius:4px;padding:2px 8px;">PR・広告を含みます</span></p>'

STYLE = """<style>
body{background:#fbf4ea radial-gradient(#ecd6bd 1.3px,transparent 1.4px) 0 0/22px 22px fixed !important;}
.sns-share,.sns-follow,.toc{display:none!important}
.header-container{background:linear-gradient(135deg,#3b2f4a,#7b4b6a 55%,#e07a5f)!important}
.header-container .site-name-text{color:#fff!important;letter-spacing:.15em;font-weight:700;text-shadow:0 2px 8px rgba(0,0,0,.25)}
.main{background:rgba(255,255,255,.92)!important;border:none!important;border-radius:18px;box-shadow:0 6px 24px rgba(120,80,50,.12)}
.article h2{background:linear-gradient(90deg,#e07a5f,#f2b880)!important;color:#fff!important;border:none!important;border-radius:14px;padding:14px 18px!important;font-size:21px;box-shadow:0 4px 12px rgba(224,122,95,.3)}
.article h3{border:none!important;padding:0!important;background:none!important}
.article h3.kr-name{display:inline-block;color:#3b2f4a!important;background:linear-gradient(transparent 58%,#ffe27a 58%)!important;padding:0 4px!important}
.kami-card{background:#fff!important;border-width:0 0 0 6px!important;box-shadow:0 4px 16px rgba(0,0,0,.08)}
.kami-card a:hover{opacity:.85;transform:translateY(-1px)}
.footer{background:#3b2f4a!important}
.kr-reel summary::-webkit-details-marker{display:none}.kr-reel .kr-close{display:none}.kr-reel[open] .kr-open{display:none}.kr-reel[open] .kr-close{display:inline}.kr-reel[open] .kr-btn{background:#999!important}.footer,.footer *{color:#fff!important}
#index-top .widget,.index-top{margin-bottom:16px}
</style>"""
TODAY_STYLE = """<style>.page .entry-title,.page .date-tags{display:none!important}</style>"""
HERO = ('<div style="text-align:center;padding:30px 16px 24px;margin:0 0 22px;border-radius:20px;'
        'background:linear-gradient(135deg,#3b2f4a,#7b4b6a 55%,#e07a5f);color:#fff;box-shadow:0 8px 24px rgba(59,47,74,.3);">'
        "<div style='font-size:14px;letter-spacing:.3em;opacity:.85;'>TODAY'S PICK</div>"
        '<div style="font-size:clamp(22px,7vw,34px);font-weight:900;margin:6px 0 8px;white-space:nowrap;">🎁 今日のおすすめ商品</div>'
        '<div style="display:inline-block;background:#fff;color:#7b4b6a;font-weight:bold;border-radius:20px;padding:4px 16px;font-size:15px;">{date} 更新</div>'
        '<div style="font-size:14px;margin-top:12px;opacity:.95;">Instagram・Threadsで紹介した商品をまとめています</div></div>')


MEDAL = {1: "#d4a017", 2: "#5b8db8", 3: "#c0702f"}


def item_html(it):
    medal = MEDAL.get(it["rank"], "#888")
    return f'''
<div class="kami-card" style="border:2px solid {medal};border-color:{medal};border-radius:14px;padding:16px 18px;margin:22px 0;background:#fffdf6;">
<p style="margin:0 0 6px;"><span style="background:{medal};color:#fff;font-weight:bold;padding:4px 14px;border-radius:20px;">第{it["rank"]}位</span></p>
<h3 class="kr-name" style="margin:8px 0 12px;font-size:23px;">{E(it["name"])}</h3>
<p style="margin-bottom:4px;">👍 <strong>ここがおすすめ</strong></p>
<ul style="list-style:none;padding:0 0 0 4px;margin:0 0 14px;">{"".join(f'<li style="margin:6px 0;">✅ {E(g)}</li>' for g in (it["good"] if isinstance(it["good"], list) else [it["good"]]))}</ul>
<p>⚠️ <strong>注意点：</strong>{E(it["bad"])}</p>
<p>💡 <strong>選び方のコツ：</strong>{E(it["tip"])}</p>
<a href="{amazon(it["kw"])}" target="_blank" rel="nofollow sponsored noopener" style="{BTN}background:linear-gradient(#ffd814,#f7ca00);color:#111;">Amazonで最新価格を見る</a>
<a href="{rakuten(it["kw"])}" target="_blank" rel="nofollow sponsored noopener" style="{BTN}background:#bf0000;color:#fff;">楽天市場で探す</a>
</div>'''


def post_html(s):
    items = sorted(s["items"], key=lambda x: -x["rank"])  # 3位→1位の順（リールと同じ）
    body = STYLE + PRTAG + f'<p>{E(s["lead"])}</p>' + reel_card(s, show_title=False)
    body += ('<p style="font-size:13px;color:#666;">※価格・在庫は変動します。購入前にリンク先で最新情報をご確認ください。</p>'
             '<p style="font-size:13px;color:#666;">リール動画の音声：VOICEVOX</p>') + DISCLOSURE
    return "<!-- wp:html -->\n" + body + "\n<!-- /wp:html -->"

def media_url(mid):
    try:
        return api("GET", f"/media/{mid}")["source_url"] if mid else ""
    except Exception:
        return ""


def reel_card(s, p=None, show_title=True):
    """/today 用: リール1本 = 1枚のカード。押すとその場で下に3商品が開く（<details>、JS不要）。"""
    img = media_url(p.get("featured_media")) if p else ""
    names = "".join(f'<span style="display:inline-block;background:{MEDAL.get(i["rank"], "#888")};color:#fff;font-weight:bold;border-radius:16px;padding:5px 12px;margin:4px 5px 4px 0;font-size:15px;box-shadow:0 2px 4px rgba(0,0,0,.15);">{"👑 " if i["rank"] == 1 else ""}{i["rank"]}位 {E(i["name"])}</span>'
                    for i in sorted(s["items"], key=lambda x: x["rank"]))
    pic = f'<img src="{img}" alt="" style="width:100%;display:block;aspect-ratio:1200/630;object-fit:cover;">' if img else ""
    items = "".join(item_html(i) for i in sorted(s["items"], key=lambda x: -x["rank"]))
    return f'''<details class="kr-reel" style="margin:18px 0 26px;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.12);">
<summary style="list-style:none;cursor:pointer;">{pic}
<div style="padding:14px 16px 18px;">
<span style="background:#3b2f4a;color:#fff;font-size:12px;font-weight:bold;border-radius:10px;padding:3px 10px;">🎬 {E(s["slot"])}のリール</span>
{f'<div style="font-size:19px;font-weight:bold;margin:10px 0 8px;line-height:1.5;">{E(s["title"])}</div>' if show_title else '<div style="height:10px"></div>'}
<div>{names}</div>
<div class="kr-btn" style="margin-top:14px;text-align:center;background:linear-gradient(90deg,#e07a5f,#f2b880);color:#fff;font-weight:bold;border-radius:30px;padding:12px;"><span class="kr-open">この3商品を見る ▼</span><span class="kr-close">閉じる ▲</span></div>
</div></summary>
<div style="padding:0 12px 16px;">{items}<button type="button" onclick="var d=this.closest(\'details\');d.open=false;d.scrollIntoView({{behavior:\'smooth\',block:\'start\'}});" style="display:block;width:100%;margin:6px 0 0;border:none;cursor:pointer;background:#999;color:#fff;font-weight:bold;font-size:16px;border-radius:30px;padding:12px;">閉じる ▲</button></div>
</details>'''


def past_card(r):
    m = (r.get("_embedded", {}).get("wp:featuredmedia") or [{}])[0].get("source_url", "")
    pic = f'<img src="{m}" alt="" style="width:110px;height:58px;object-fit:cover;border-radius:8px;flex:none;">' if m else ""
    return (f'<a href="{r["link"]}" style="display:flex;gap:10px;align-items:center;text-decoration:none;color:inherit;'
            f'background:#fff;border-radius:12px;padding:8px;margin:10px 0;box-shadow:0 2px 8px rgba(0,0,0,.08);">{pic}'
            f'<span style="font-size:14px;font-weight:bold;line-height:1.4;">{r["title"]["rendered"]}</span></a>')


def ensure_cat():
    r = api("GET", "/categories?search=" + urllib.parse.quote(CAT_NAME))
    for c in r:
        if c["name"] == CAT_NAME:
            return c["id"]
    return api("POST", "/categories", {"name": CAT_NAME, "slug": "osusume"})["id"]


def upload(path, name):
    found = api("GET", "/media?search=" + urllib.parse.quote(name))
    for m in found:
        if m.get("slug") == name:
            return m["id"]
    with open(os.path.join(HERE, path), "rb") as f:
        data = f.read()
    m = api("POST", "/media", raw=data, headers={
        "Content-Type": "image/jpeg", "Content-Disposition": f'attachment; filename="{name}.jpg"'})
    return m["id"]


def ensure_widget(sidebar, marker, content):
    """サイト全体に効く カスタムHTML ウィジェット（marker で自分のものを識別して上書き）。"""
    content = f"<!-- {marker} -->" + content
    for w in api("GET", "/widgets?context=edit"):
        raw = ((w.get("instance") or {}).get("raw") or {})
        if marker in (raw.get("content") or ""):
            return api("PUT", f"/widgets/{w['id']}", {"sidebar": sidebar, "instance": {"raw": {"title": "", "content": content}}})
    w = api("POST", "/widgets", {"id_base": "custom_html", "sidebar": sidebar,
                                 "instance": {"raw": {"title": "", "content": content}}})
    return api("PUT", f"/widgets/{w['id']}", {"sidebar": sidebar})  # POSTだけだと使用停止中に入ることがある


def upsert(kind, slug, payload):
    r = api("GET", f"/{kind}?slug={slug}&status=publish,draft,private&context=edit")
    if r:
        return api("POST", f"/{kind}/{r[0]['id']}", payload)
    return api("POST", f"/{kind}", dict(payload, slug=slug))


def main(fn):
    d = json.load(open(fn))
    # サイト全体のデザイン（トップ・一覧も同じ見た目）＋トップの「今日のおすすめ」バナー
    ensure_widget("content-top", "kr-style", STYLE)
    ensure_widget("index-top", "kr-banner", '<a href="/today/" style="text-decoration:none;">'
                  + HERO.format(date=d["date"].replace("-", "/")).replace("紹介した商品をまとめています", "紹介した商品はこちら ▶") + "</a>")
    cat = ensure_cat()
    done = []
    for s in d["sets"]:
        if s.get("eye"):  # 読みやすいアイキャッチを生成（eyecatch.mjs）
            e = dict(s["eye"]); frame = e.pop("frame")
            subprocess.run(["node", os.path.join(HERE, "eyecatch.mjs"), os.path.join(HERE, frame),
                            os.path.join(HERE, s["img"]), json.dumps(e, ensure_ascii=False)], check=True)
        media = upload(s["img"], s["slug"] + "-eye") if s.get("img") else 0
        p = upsert("posts", s["slug"], {
            "title": s["title"], "content": post_html(s), "status": "publish",
            "categories": [cat], "featured_media": media, "excerpt": "【PR】" + s["lead"],
        })
        done.append((s, p))
        print("post", p["id"], p["link"])

    # /today 固定ページ: 今日の全セット＋最近の記事一覧
    parts = [STYLE, TODAY_STYLE, HERO.format(date=d["date"].replace("-", "/")), PRTAG]
    parts.append('<p style="text-align:center;font-weight:bold;margin:8px 0 4px;">見たいリールをタップすると商品が開きます 👇</p>')
    for s, p in done:
        parts.append(reel_card(s, p))
    recent = [r for r in api("GET", f"/posts?categories={cat}&per_page=12&_embed=wp:featuredmedia")
              if r["id"] not in {p["id"] for _, p in done}]
    if recent:
        parts.append("<h2>過去のおすすめ商品</h2>" + "".join(past_card(r) for r in recent))
    parts.append(DISCLOSURE)
    pg = upsert("pages", "today", {"title": "今日のおすすめ商品", "status": "publish",
                                   "content": "<!-- wp:html -->\n" + "".join(parts) + "\n<!-- /wp:html -->"})
    print("page", pg["id"], pg["link"])


if __name__ == "__main__":
    main(sys.argv[1])
