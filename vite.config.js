// Vite 設定
// - src/pages/ 配下の HTML をすべてビルド対象にする（画面を追加しても設定変更は不要）
// - 出力先は dist/。WordPress テーマへの組み込みは WP 実装フェーズで設定を追加する
import { resolve } from 'node:path';
import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';

const root = resolve(import.meta.dirname, 'src/pages');

/** src/pages/ 配下の .html を再帰的に集めて、Vite の入力に渡す */
function collectPages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) return collectPages(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

export default defineConfig({
  root,
  publicDir: resolve(import.meta.dirname, 'public'),
  resolve: {
    alias: { '@': resolve(import.meta.dirname, 'src') },
  },
  build: {
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: { input: collectPages(root) },
  },
  server: { open: true },
});
