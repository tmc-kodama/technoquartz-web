# 確認用プレビューサイト

ディレクターやお客様が、ブラウザだけで実装中の画面を確認できるようにする仕組みです。
Cloudflare Workers（無料枠）に、ビルドした静的ファイルを自動で公開します。

## 仕組み

| きっかけ              | 公開される場所                                                 |
| --------------------- | -------------------------------------------------------------- |
| PR を作る・更新する   | PR ごとのプレビューURL（PR に自動でコメントされる）            |
| `main` にマージされる | 本番相当のURL（`technoquartz-web.<サブドメイン>.workers.dev`） |

- 設定はリポジトリ直下の `wrangler.jsonc`。ビルドは `npm run build`、公開するのは `dist/`
- 見られるのは Cloudflare Access で許可した人だけ（メールで届くワンタイムコードでログイン）
- 静的コーディング段階の確認用。WordPress 化した後の確認はステージング環境で行う

## 初回設定（管理者が一度だけ）

1. Cloudflare のダッシュボードで「Compute」→「Workers & Pages」→「Create application」→「From Git repository」→「Connect GitHub」
2. GitHub では「Only select repositories」で `technoquartz-web` だけを許可
3. ビルド設定
   - Build command：`npm run build`
   - Deploy command：`npx wrangler deploy`（初期値のまま）
   - Preview command：`npx wrangler preview`（初期値のまま）
   - 本番ブランチ：`main`
4. 見られる人を限定する：作成した Worker の「Access」タブ →「Protect this Worker behind Access」→ 対象は「All traffic」
   - 初回は Zero Trust の有効化（Free プラン、50 ユーザーまで）を求められる
   - 許可する人は Zero Trust の「Access」→「Applications」でメールアドレスまたはドメイン単位で追加し、ログイン方法に「One-time PIN」を入れる

## PR での使い方

- PR を作ると数分後に Cloudflare がプレビューURLをコメントする
- PR テンプレートの「確認URL」に、そのURLと確認してほしいページ（例：`/company/`）を書く
- ディレクターはURLを開き、メールのコードを入れて確認する
