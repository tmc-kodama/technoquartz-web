/**
 * Googleマップの埋め込み
 * 使う場所：
 *   - 国内・海外拠点の各拠点カード（c-map-accordion）：「Googleマップを見る」を開いたときに読み込む
 *   - 拠点詳細の「アクセス」（p-location-access）：ページを開いたときに読み込む（iframe の loading="lazy" で画面に近づいてから）
 *
 * HTML 側の約束：
 *   <iframe class="js-map-embed" data-map-query="住所" loading="lazy">
 *   開閉の中に置くときは、iframe を <div class="js-accordion"> の中に入れ、
 *   同じ中に <button class="js-accordion-toggle" aria-expanded="false"> を置く（開閉は accordion.js が行う）。
 * 開閉の中の地図は、初めて開いたときだけ URL を入れる。
 * 最初から入れると、閉じたままでも 10 か所分の地図を読み込んでページが重くなるため。
 * 住所は data-map-query に日本語のまま書き、URL への変換（エンコード）はここで行う。
 */
const MAP_EMBED_URL = 'https://www.google.com/maps';

function buildMapUrl(query) {
  const url = new URL(MAP_EMBED_URL);
  url.searchParams.set('q', query);
  url.searchParams.set('output', 'embed');
  return url.href;
}

export function initMapEmbed() {
  document.querySelectorAll('.js-map-embed').forEach((frame) => {
    const query = frame.dataset.mapQuery;
    if (!query) return;

    const toggle = frame.closest('.js-accordion')?.querySelector('.js-accordion-toggle');
    if (!toggle) {
      frame.src = buildMapUrl(query);
      return;
    }

    toggle.addEventListener('click', () => {
      if (!frame.src) frame.src = buildMapUrl(query);
    });
  });
}
