/**
 * Googleマップの埋め込み（「Googleマップを見る」を開いたときに読み込む）
 * 使う場所：国内・海外拠点の各拠点カード（c-map-accordion）
 *
 * HTML 側の約束：
 *   <div class="js-accordion">
 *     <button class="js-accordion-toggle" aria-expanded="false">
 *     <iframe class="js-map-embed" data-map-query="住所">
 * 開閉そのものは accordion.js が行う。ここでは初めて開いたときだけ iframe に URL を入れる。
 * 最初から src を入れると、閉じたままでも 10 か所分の地図を読み込んでページが重くなるため。
 * 住所は data-map-query に日本語のまま書き、URL への変換（エンコード）はここで行う。
 */
const MAP_EMBED_URL = 'https://www.google.com/maps';

export function initMapEmbed() {
  document.querySelectorAll('.js-map-embed').forEach((frame) => {
    const toggle = frame.closest('.js-accordion')?.querySelector('.js-accordion-toggle');
    const query = frame.dataset.mapQuery;
    if (!toggle || !query) return;

    toggle.addEventListener('click', () => {
      if (frame.src) return;
      const url = new URL(MAP_EMBED_URL);
      url.searchParams.set('q', query);
      url.searchParams.set('output', 'embed');
      frame.src = url.href;
    });
  });
}
