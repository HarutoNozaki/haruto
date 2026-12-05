#!/usr/bin/env python3
"""ボタン1つだけのページ /go/ 。押すとAmazon（タグ付き）が開く。
?u=<AmazonのURL> を付けると、そのURL（タグを付け直して）を開くボタンになる。自動転送はしない（規約上、タップが必要）。"""
from publish import upsert
TAG = 'fpsgearlab-22'
body = """<style>
.header-container,.breadcrumb,.entry-title,.date-tags,.sns-share,.sns-follow,.toc,.footer,.go-to-top,.mobile-footer-menu-buttons,#navi,.sidebar,.author-info{display:none!important}
body{background:#f6f1ea!important}.main{background:none!important;border:none!important;box-shadow:none!important}
#go{display:block;margin:35vh auto 0;max-width:420px;padding:22px;border-radius:50px;background:#ff9900;color:#111!important;
text-align:center;font-size:22px;font-weight:700;text-decoration:none!important;box-shadow:0 4px 0 #c77700}
.go-note{text-align:center;font-size:11px;color:#999;margin-top:28px}
</style>
<a id="go" href="https://www.amazon.co.jp/?tag=""" + TAG + """" rel="nofollow sponsored noopener">Amazonで開く</a>
<p class="go-note">#PR Amazonのアソシエイトとして、当サイトは適格販売により収入を得ています。</p>
<script>
(function(){var u=new URLSearchParams(location.search).get('u');if(!u)return;try{var x=new URL(u);
if(!/(^|\\.)amazon\\.co\\.jp$/.test(x.hostname))return;x.searchParams.set('tag','""" + TAG + """');document.getElementById('go').href=x.toString();}catch(e){}})();
</script>"""
r = upsert('pages', 'go', {'title': 'Amazon', 'slug': 'go', 'status': 'publish', 'content': body})
print(r.get('link'))
