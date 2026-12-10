// Vite 設定
// - src/pages/ 配下の HTML をすべてビルド対象にする（画面を追加しても設定変更は不要）
// - 共通パーツは src/partials/ に置き、HTML 内で <!-- @include header.html --> と書いて読み込む
// - 出力先は dist/。WordPress テーマへの組み込みは WP 実装フェーズで設定を追加する
import { dirname, relative, resolve } from 'node:path';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, normalizePath } from 'vite';

const root = resolve(import.meta.dirname, 'src/pages');
const srcDir = resolve(import.meta.dirname, 'src');
const partialsDir = resolve(srcDir, 'partials');

/** src/pages/ 配下の .html を再帰的に集めて、Vite の入力に渡す */
function collectPages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) return collectPages(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

/**
 * <!-- @include ファイル名 --> を src/partials/ の中身に置き換える。
 * 共通パーツの中でさらに @include してもよい（入れ子は 5 段まで）。
 * 画像などは "@/images/..." と書けば、どの階層のページに読み込まれても正しいパスに変換する。
 *   - ビルド時：ページからの相対パス（../images/...）。Vite が画像を処理して assets/ に出力する
 *   - 開発サーバー：/@fs/<src の絶対パス>/...（root の外にあるファイルを Vite に配信させる書き方）
 * WordPress 化するときは、各パーツが get_template_part() 1 つに対応する。
 */
function htmlInclude() {
  const pattern = /<!--\s*@include\s+([\w./-]+)\s*-->/g;
  const expand = (html, depth = 0) => {
    if (depth > 5) throw new Error('@include の入れ子が深すぎます（循環していませんか）');
    return html.replace(pattern, (_, file) => {
      const partial = readFileSync(resolve(partialsDir, file), 'utf-8');
      return expand(partial, depth + 1);
    });
  };
  return {
    name: 'html-include',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, { filename, server }) => {
        // 開発時は /@fs/ + 絶対パス。Windows（C:/...）でも Mac（/Users/...）でも
        // 「/@fs/」の直後にパスが続く形にするため、先頭のスラッシュを取り除いてからつなぐ
        const toSrc = server
          ? `/@fs/${normalizePath(srcDir).replace(/^\//, '')}`
          : normalizePath(relative(dirname(filename), srcDir));
        return expand(html).replace(/(["'(])@\//g, `$1${toSrc}/`);
      },
    },
    // 共通パーツは Vite の監視対象（root）の外にあるため、明示的に監視して変更時に再読み込みする
    configureServer(server) {
      server.watcher.add(partialsDir);
      server.watcher.on('change', (file) => {
        if (normalizePath(file).startsWith(normalizePath(partialsDir))) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

export default defineConfig({
  root,
  publicDir: resolve(import.meta.dirname, 'public'),
  plugins: [htmlInclude()],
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
