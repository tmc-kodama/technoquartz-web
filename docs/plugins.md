# 利用ライブラリ・プラグイン一覧

追加・削除したら必ず更新し、PR に理由を書いてください（採用基準は `docs/security.md`）。

## npm（本番に含まれるもの）

| パッケージ                        | 用途                                      | 採用理由                                                                  |
| --------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| swiper                            | スライダー                                | 利用者が多く更新が継続している。スライダーが必要な箇所のみで使う          |
| @fontsource-variable/noto-sans-jp | 本文フォント（Noto Sans JP 可変フォント） | 外部 CDN を使わず自前配信するため。可変フォントにして CSS を約 1/3 に削減 |
| @fontsource/roboto-condensed      | 英字見出し（COMPANY など）のフォント      | 同上。600 の太さのみ読み込む                                              |

## npm（開発用）

Vite、Sass、Prettier、Stylelint、ESLint、@wordpress/env、wrangler（確認用プレビューサイトを Cloudflare に公開するため。`docs/preview.md`）。
`package.json` の `overrides` で `ws` を修正版に固定している（@wordpress/env が古い版に依存していたため）。@wordpress/env 側が更新されたら外す。

## WordPress プラグイン（予定）

| プラグイン                      | 用途                         | 状態              |
| ------------------------------- | ---------------------------- | ----------------- |
| Advanced Custom Fields          | 入力欄の追加                 | 予定              |
| Snow Monkey Forms               | お問い合わせ（確認画面あり） | 予定              |
| SEO・セキュリティ・バックアップ | 未選定                       | WP 実装前に決める |
