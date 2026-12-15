# テクノクオーツ コーポレートサイト

静的コーディング（`src/`）と WordPress テーマ（`wp/themes/technoquartz/`）を管理するリポジトリです。

## ドキュメント

| ファイル                                   | 内容                                                          |
| ------------------------------------------ | ------------------------------------------------------------- |
| [CLAUDE.md](./CLAUDE.md)                   | コーディング規約・構成・作業の流れ（Claude も人もこれに従う） |
| [docs/review.md](./docs/review.md)         | レビュー手順とチェック観点                                    |
| [docs/security.md](./docs/security.md)     | セキュリティ方針                                              |
| [docs/pages.md](./docs/pages.md)           | 画面一覧と Figma の対応、実装状況                             |
| [docs/components.md](./docs/components.md) | 部品一覧                                                      |
| [docs/plugins.md](./docs/plugins.md)       | 利用ライブラリ・プラグイン一覧                                |
| [docs/wordpress.md](./docs/wordpress.md)   | WordPress 化の仕様（投稿タイプ・編集範囲・URL など）          |

## 必要なもの

- Node.js（`.nvmrc` のバージョン）
- Docker Desktop（WordPressのローカル環境 wp-env 用）
- Composer（PHPの規約チェック用）

## 環境構築

```bash
npm install
composer install
```

## よく使うコマンド

| コマンド            | 内容                                                                            |
| ------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`       | 静的コーディングの開発サーバーを起動                                            |
| `npm run build`     | 本番用にビルド（`dist/` に出力。テーマへの組み込みは WP 実装時に追加）          |
| `npm run fix`       | 整形・自動修正できる指摘をまとめて直す                                          |
| `npm run lint`      | Prettier / Stylelint / ESLint で検査                                            |
| `npm run wp:start`  | ローカルのWordPressを起動（http://localhost:8888、管理画面は admin / password） |
| `npm run wp:stop`   | ローカルのWordPressを停止                                                       |
| `composer run lint` | PHPをWordPress Coding Standardsで検査                                           |

## ブランチと作業の流れ

`main` から `feature/〇〇` を切って作業し、プルリクエストでレビューを受けてからマージします。詳しくは [docs/review.md](./docs/review.md)。

## デプロイ

<!-- サーバー確定後に記入：ステージング／本番のURL、デプロイ方法 -->
