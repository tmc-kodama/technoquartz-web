# CLAUDE.md

このリポジトリで作業するClaudeと人が、同じルールで作業するための規約です。
迷ったら「後から別の人が読んで分かるか」を優先してください。

## 1. プロジェクト概要

- 対象：株式会社テクノクオーツ コーポレートサイト
- デザイン：Figma（ページ「デザイン」）。PC 1600px／SP 375px。画面と node-id の対応は `docs/pages.md`
- 進め方：静的コーディング（`src/`）→ WordPressテーマ化（`wp/themes/technoquartz/`）
- 「旧デザイン」セクションは対象外

## 2. 技術スタック

| 項目       | 採用                                                                          |
| ---------- | ----------------------------------------------------------------------------- |
| CSS設計    | FLOCSS ＋ BEM                                                                 |
| CSS記法    | Sass（Dart Sass、`@use` のみ。`@import` 禁止）                                |
| ビルド     | Vite                                                                          |
| JS         | 素のJS（ES Modules）。スライダーのみ Swiper                                   |
| 整形・検査 | Prettier / Stylelint / ESLint / PHP_CodeSniffer（WordPress Coding Standards） |
| WordPress  | クラシックテーマ、ACF、wp-env（ローカル）                                     |

新しいライブラリやプラグインを追加するときは、PRの説明に「追加理由・代替案・メンテナンス状況」を書き、`docs/plugins.md` を更新すること。

## 3. ディレクトリ構成

```
src/
  pages/            静的HTML（画面ごと。URL と同じ階層で置く：company/index.html など）
  partials/         共通パーツ（ヘッダー・フッターなど）。ページから <!-- @include ファイル名 --> で読み込む
  scss/
    foundation/     変数・関数・mixin・リセット・ベース
    layout/         l-header, l-footer, l-container など
    object/
      component/    c-button, c-card など再利用部品
      project/      p-top-hero など画面固有
      utility/      u-visually-hidden など
  js/
    modules/        1機能1ファイル（例：drawer.js）
  images/
wp/themes/technoquartz/
  inc/              functions.php から読み込む機能別ファイル
  template-parts/   共通パーツ
docs/               規約・レビュー・セキュリティ・画面一覧・部品一覧
```

## 4. コーディング規約

### HTML

- 見出しは h1 を1ページ1つ、階層を飛ばさない
- 画像は必ず `alt`。装飾画像は `alt=""`
- `<img>` に `width` `height` を指定し、ファーストビュー以外は `loading="lazy"`
- 画像・JS のパスは `@/images/...` `@/js/...` と書く（どの階層のページでも同じ書き方で済む）
- ページの `<body>` に `data-category="company"` のようにカテゴリーを書くと、ヘッダーの該当項目に下線が付く
- ボタンは `<button>`、遷移は `<a>`。`div` にクリックイベントを付けない

### CSS（FLOCSS＋BEM）

- 接頭辞：`l-` レイアウト / `c-` コンポーネント / `p-` プロジェクト / `u-` ユーティリティ / `is-` `js-` 状態とJSフック
- BEM：`.c-card__title--large`。ネストはBlock直下の1段まで
- JSから触るクラスは `js-` を付け、`js-` にスタイルを書かない
- 色・余白・文字サイズは `foundation/_variables.scss` の変数のみ使う（直書き禁止）
- 単位は rem。可変サイズは `clamp()`（`fluid()` 関数）。ブレイクポイントは 768px／1024px の mixin を使う。1280px（`xl`）はヘッダー・フッターの PC 表示専用
- `!important` は utility 以外で使わない

### JS

- 1機能1ファイル、ファイル冒頭に役割をコメント
- `innerHTML` に外部入力を入れない（`textContent` を使う）
- 要素が無いページでもエラーにならないよう、存在チェックしてから処理する

### PHP（WordPress）

- 各テンプレート・関数の冒頭に「役割・使う場所」をコメント（PHPDoc）
- 関数名は `technoquartz_`、定数は `TECHNOQUARTZ_` 接頭辞（WordPress Coding Standards の要件）
- 出力は必ずエスケープ（`docs/security.md` 参照）

## 5. コメントとドキュメント

- コメントは日本語で「なぜそうしたか」を書く。「何をしているか」はコードで分かるようにする
- 新しい部品を作ったら `docs/components.md`、画面を作ったら `docs/pages.md` の状況を更新
- コミットメッセージとPR説明は日本語。PRは `.github/pull_request_template.md` に沿って書く

## 6. 作業の流れ

1. `main` から作業ブランチを切る（`feature/画面名`、`fix/内容`）
2. 実装し、`npm run lint`・`npm run build`・`composer run lint` が通ることを確認
3. PRを作成（テンプレートに沿って記入）
4. Claudeによるレビュー（`docs/review.md` の観点で `/code-review`、加えて `/security-review`）
5. 指摘を修正
6. 児玉さんが最終確認してマージ

`main` へ直接コミットしない。

## 7. 禁止事項

- デザインに無い要素・文言を勝手に追加しない（必要なら PR に質問として書く）
- `@import`、IDセレクタでのスタイル指定、インラインstyle
- 外部CDNからのスクリプト読み込み（npmで管理する）
- 秘密情報（パスワード、APIキー、`.env`、`wp-config.php`）のコミット
- 管理画面で編集されたコンテンツをテーマ内に直書きで上書きすること
