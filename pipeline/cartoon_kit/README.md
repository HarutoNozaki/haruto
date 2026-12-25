# cartoon-shorts-kit（12/26 ユーザー依頼・単発）
- キット: https://github.com/WinkLore/cartoon-shorts-kit （MIT・確認した版 168c535）。`~/.claude/skills/cartoon-shorts-kit` と作業用コピー `/home/user/my-shorts` に入れる。npm install → fetch-assets（dl.polyhaven.org は環境で許可済み）→ typecheck → check。
- 書き出しは `--browser-executable=/opt/pw-browsers/chromium_headless_shell --gl=swangle --concurrency=1 --timeout=240000`。サンプル10秒（540x960）が約6分。並列にしても速くならない。
- 字幕ありの動画は flaw_scan が字幕の切り替わりでFAILになる → 字幕なし版で調べる。
- 進め方: 段階ごとにユーザーのOK（1構成=OK済み → 2原稿 → 3静止画 → 4完成動画）。
## kyuryo「給料から引かれるお金の正体」
- 例: 月給30万・東京・独身・40歳未満・協会けんぽ・2026年度。厚生年金27,450／健保14,775＋子育て支援金345／雇用1,500／所得税（毎月の源泉）約6,340／住民税 約12,550 → 約6.3万円（約21%）。会社負担 約45,120 → 会社負担も入れた約34.5万円の約3割。
- 所得税・住民税は公式の計算式で自分で計算した額（税額表の該当行は未確認）。
- 採点: v1 7.3 → v2 7.7 → v3 7.6 → v4 7.8 → v5（オチをプロポーズに変更）未採点。
