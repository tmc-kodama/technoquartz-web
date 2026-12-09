# レビュー手順

すべての変更はプルリクエスト（PR）経由で入れ、Claudeのレビューを通してから児玉さんが最終確認します。

## 流れ

1. 実装担当（Claude または人）がPRを作成
2. 実装したセッションとは**別の**Claudeセッションでレビューする
   - `/code-review high <PR番号>`：不具合・規約違反
   - `/security-review`：セキュリティ
3. 指摘を「必須」「推奨」に分けてPRにコメント
4. 実装担当が「必須」をすべて修正。「推奨」は対応するか理由を返信
5. 児玉さんが表示確認をしてマージ

## チェック観点

### 規約・可読性

- [ ] `CLAUDE.md` の命名規則（FLOCSS＋BEM、`technoquartz_` 接頭辞）に沿っている
- [ ] 変数を使い、色・余白の直書きが無い
- [ ] テンプレート・関数の冒頭に役割コメントがある
- [ ] 不要なコード・console.log・コメントアウトが残っていない
- [ ] 同じ処理の重複が無い

### 表示・デザイン再現

- [ ] Figmaとのズレが許容範囲内（PC 1600／1440／1280px、SP 375px で確認）
- [ ] 768px／1024px 前後で崩れない
- [ ] 文字が長い・画像が無いなど、実データでの崩れを考慮している

### アクセシビリティ・SEO

- [ ] 見出し階層、alt、ボタンとリンクの使い分け
- [ ] キーボード操作（ドロワー・メガメニュー・モーダル）
- [ ] フォーカスが見える、コントラスト比 4.5:1 以上
- [ ] title・description・OGP

### セキュリティ（詳細は `docs/security.md`）

- [ ] 出力のエスケープ、入力の無害化
- [ ] フォーム・管理画面処理に nonce と権限チェック
- [ ] 秘密情報がコミットされていない
- [ ] 追加したパッケージ・プラグインに既知の脆弱性が無い（`npm audit`）

### パフォーマンス

- [ ] 画像は WebP、適切なサイズ、`width`/`height` 指定
- [ ] Lighthouse（モバイル）で Performance 80 以上、Accessibility・Best Practices・SEO 90 以上

## 自動チェック（GitHub Actions）

PRごとに次を自動実行し、失敗したらマージしない。

- `npm run lint`（Prettier / Stylelint / ESLint）
- `composer run lint`（PHP_CodeSniffer + WordPress Coding Standards）
- `npm audit --audit-level=high`
- `npm run build`
