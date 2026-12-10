# セキュリティ方針

コーディング・WordPress実装・運用の3段階で守るルールです。PRレビューではこの文書を基準にします。

## 1. コーディング（静的HTML／JS）

- 外部ライブラリは npm で管理し、バージョンを `package-lock.json` で固定する。CDN読み込みはしない
- ライブラリ追加時は、直近1年以内に更新があり利用者が多いものに限る
- `npm audit` で high 以上の脆弱性があればマージしない（CI で自動確認）。Dependabot が毎月更新のPRを作る
- 開発用ツールにだけ残る moderate 以下の脆弱性は、`docs/plugins.md` に理由を記録したうえで許容する
- JSで `innerHTML`・`eval`・`new Function` に外部由来の値を渡さない
- 外部リンクの `target="_blank"` には `rel="noopener noreferrer"`

## 2. WordPress実装

### 出力のエスケープ（必須）

出力する直前に、場所に合った関数でエスケープする。

| 出力先                   | 関数               |
| ------------------------ | ------------------ |
| テキスト                 | `esc_html()`       |
| 属性値                   | `esc_attr()`       |
| URL                      | `esc_url()`        |
| 本文HTML（許可タグのみ） | `wp_kses_post()`   |
| JSに渡す値               | `wp_json_encode()` |

ACFの値も同様（`the_field()` ではなく `get_field()` ＋エスケープ）。

### 入力の扱い

- 受け取った値は `sanitize_text_field()` `absint()` などで無害化する
- データベース操作は `$wpdb->prepare()` を使う
- フォーム送信・Ajax・管理画面の保存処理には nonce（`wp_nonce_field` / `check_admin_referer` / `check_ajax_referer`）と権限チェック（`current_user_can()`）を入れる
- ファイルアップロードは許可する拡張子を限定する

### テーマ・設定

- テーマのPHPファイル冒頭に `defined( 'ABSPATH' ) || exit;`
- `wp-config.php` で `DISALLOW_FILE_EDIT` を true、本番は `WP_DEBUG` を false
- バージョン番号の出力（`wp_generator`）・XML-RPC・ユーザー一覧のREST公開を無効化
- セキュリティヘッダ（`X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`）を付与

### プラグイン

- 最小限にし、採用基準は「直近6か月以内に更新」「有効インストール数が多い」「WordPress公式ディレクトリ掲載」
- 一覧と採用理由は `docs/plugins.md` に記録する

## 3. 運用

- WordPress本体・プラグイン・テーマを毎月更新（ステージングで確認してから本番）
- 管理画面：2段階認証、ログイン試行回数の制限、管理者アカウントの最小化、推測されにくいユーザー名
- バックアップ：ファイル＋DBを毎日、保存先はサーバー外、復元手順を確認しておく
- 公開前に WPScan などで脆弱性診断を行い、結果を記録する
- 秘密情報（DBパスワード、APIキー）はリポジトリに入れず、`.env` やサーバー側で管理する
