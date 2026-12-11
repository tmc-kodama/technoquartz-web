# 部品一覧

再利用する部品（`c-`）とレイアウト（`l-`）を記録します。新しく作ったら追記してください。
同じ見た目の部品を作る前に、まずここを確認すること。

| クラス                | 役割                                                                  | 修飾子                                     | ファイル                                         |
| --------------------- | --------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------ |
| `l-container`         | コンテンツ幅を揃える枠                                                | なし                                       | `src/scss/layout/_container.scss`                |
| `c-button`            | 汎用ボタン                                                            | `--secondary`                              | `src/scss/object/component/_button.scss`         |
| `u-visually-hidden`   | 読み上げ専用テキスト                                                  | なし                                       | `src/scss/object/utility/_visually-hidden.scss`  |
| `l-header`            | 共通ヘッダー（PC ナビ／SP ハンバーガー）                              | なし                                       | `src/scss/layout/_header.scss`                   |
| `l-mega`              | メガメニューのパネル                                                  | なし                                       | `src/scss/layout/_mega.scss`                     |
| `l-drawer`            | SP メニュー（ドロワー）                                               | なし                                       | `src/scss/layout/_drawer.scss`                   |
| `l-footer`            | 共通フッター                                                          | なし                                       | `src/scss/layout/_footer.scss`                   |
| `c-site-nav`          | サイト全体のメニュー（フッター・ドロワー共通）                        | なし                                       | `src/scss/object/component/_site-nav.scss`       |
| `c-arrow-link`        | 文字＋丸矢印のリンク                                                  | なし                                       | `src/scss/object/component/_arrow-link.scss`     |
| `c-arrow-row`         | 下線付き 1 行リンク                                                   | なし                                       | `src/scss/object/component/_arrow-row.scss`      |
| `c-menu-card`         | 画像＋ラベルのリンクカード                                            | `__image--placeholder`                     | `src/scss/object/component/_menu-card.scss`      |
| `c-breadcrumb`        | ぱんくずリスト                                                        | なし                                       | `src/scss/object/component/_breadcrumb.scss`     |
| `c-page-hero`         | 第 2 階層ページの見出し（写真＋英字＋日本語）                         | なし                                       | `src/scss/object/component/_page-hero.scss`      |
| `c-section-title`     | セクション見出し（英字＋日本語）                                      | `--center` `--center-pc` `--light`         | `src/scss/object/component/_section-title.scss`  |
| `c-link-card`         | 写真＋ラベルの大きなリンクカード                                      | なし                                       | `src/scss/object/component/_link-card.scss`      |
| `c-sub-hero`          | 第 3 階層ページの見出し（淡い写真＋日本語）                           | なし                                       | `src/scss/object/component/_sub-hero.scss`       |
| `c-data-list`         | 項目名と内容の一覧（会社概要の表など、`<dl>`）                        | `--narrow` `--stack-sp`                    | `src/scss/object/component/_data-list.scss`      |
| `c-pill-button`       | 白い角丸ボタン（文字＋黒丸アイコン）                                  | `--download` `--small`                     | `src/scss/object/component/_pill-button.scss`    |
| `c-heading`           | 日本語のセクション見出し（中央揃え）。`__en` で赤い小さな英字を添える | なし                                       | `src/scss/object/component/_heading.scss`        |
| `c-anchor-nav`        | ページ内リンク（セクションへ移動）                                    | なし                                       | `src/scss/object/component/_anchor-nav.scss`     |
| `c-map-accordion`     | 「Googleマップを見る」で地図を開閉する帯                              | なし                                       | `src/scss/object/component/_map-accordion.scss`  |
| `c-dot-heading`       | 赤い丸の付いた小見出し（拠点名・アクセスなど）                        | `--en`                                     | `src/scss/object/component/_dot-heading.scss`    |
| `c-more-button`       | 「VIEW MORE」の角丸ボタン（英字）                                     | `--light`                                  | `src/scss/object/component/_more-button.scss`    |
| `c-back-link`         | 「〇〇トップへ」の戻るリンク（左向き山括弧）                          | なし                                       | `src/scss/object/component/_back-link.scss`      |
| `c-back-nav`          | ページ末尾の戻るリンクの帯（上に区切り線）                            | なし                                       | `src/scss/object/component/_back-nav.scss`       |
| `c-arrow-card`        | 白い帯のリンク（文字＋枠線の丸矢印）                                  | なし                                       | `src/scss/object/component/_arrow-card.scss`     |
| `c-tag`               | 分類の小さな枠付きラベル（「寄付」など）                              | なし                                       | `src/scss/object/component/_tag.scss`            |
| `c-file-list`         | 日付＋タイトルの PDF リンク一覧（決算公告など）                       | なし                                       | `src/scss/object/component/_file-list.scss`      |
| `c-file-card`         | 白い四角の PDF リンク（事業報告書・決算短信）                         | `--compact`                                | `src/scss/object/component/_file-card.scss`      |
| `c-pager`             | 記事末尾の前後の記事リンク＋「一覧へ戻る」                            | `--list-full-sp`                           | `src/scss/object/component/_pager.scss`          |
| `c-post-body`         | 記事の本文（管理画面で入力した HTML の p・h2・ul・img）               | なし                                       | `src/scss/object/component/_post-body.scss`      |
| `c-outline-button`    | 白地に黒い枠線の角丸ボタン（日本語＋右向き矢印）                      | なし                                       | `src/scss/object/component/_outline-button.scss` |
| `c-filter-button`     | 分類で絞り込む角丸ボタン（選択中は黒）                                | なし                                       | `src/scss/object/component/_filter-button.scss`  |
| `c-news-list`         | ニュースの一覧（日付・分類・タイトル・リンクの種類）                  | `__link--article` `--pdf` `--external`     | `src/scss/object/component/_news-list.scss`      |
| `c-form-steps`        | フォームの手順（入力 → 確認 → 完了）                                  | なし（いまの段階は `aria-current="step"`） | `src/scss/object/component/_form-steps.scss`     |
| `c-form-table`        | フォームの項目名と入力欄の表（確認画面は `<dl>`）                     | `--confirm` `__row--top`                   | `src/scss/object/component/_form-table.scss`     |
| `c-form-badge`        | 項目名の横の「任意」「必須」                                          | `--required`                               | `src/scss/object/component/_form-badge.scss`     |
| `c-form-control`      | 入力欄（input・select・textarea）                                     | `--select` `--textarea`                    | `src/scss/object/component/_form-control.scss`   |
| `c-checkbox`          | チェックボックス＋ラベル                                              | なし                                       | `src/scss/object/component/_checkbox.scss`       |
| `c-form-button`       | フォームの送信・移動ボタン（黒い角丸）                                | `--back`                                   | `src/scss/object/component/_form-button.scss`    |
| `u-br-pc` / `u-br-sp` | PC だけ／SP だけ改行                                                  | なし                                       | `src/scss/object/utility/_br.scss`               |
| `u-skip-link`         | 「本文へ移動」リンク                                                  | なし                                       | `src/scss/object/utility/_skip-link.scss`        |

## 共通パーツ（HTML）

`src/partials/` に置き、ページから `<!-- @include ファイル名 -->` で読み込みます。

| ファイル                                         | 内容                  | WordPress での置き場所          |
| ------------------------------------------------ | --------------------- | ------------------------------- |
| `header.html`                                    | ヘッダー・SP ドロワー | `header.php`                    |
| `mega-company.html` / `mega-sustainability.html` | メガメニュー          | `template-parts/mega-*.php`     |
| `site-nav.html`                                  | サイト全体のメニュー  | `wp_nav_menu()`（フッターナビ） |
| `footer.html`                                    | フッター              | `footer.php`                    |

## JS

| ファイル                      | 役割                                                                 |
| ----------------------------- | -------------------------------------------------------------------- |
| `src/js/modules/drawer.js`    | SP ドロワーの開閉                                                    |
| `src/js/modules/mega-menu.js` | メガメニューの開閉（マウス・クリック・キーボード）                   |
| `src/js/modules/accordion.js` | サイトメニューの＋ボタン開閉                                         |
| `src/js/modules/tabs.js`      | タブの切り替え（事業紹介の対象プロセス一覧）。前後の工程への移動つき |
