/**
 * アコーディオン（＋ボタンで下層リンクを開閉）
 * 使う場所：サイトメニュー（SP フッター・SP ドロワー）、拠点カードの「Googleマップを見る」
 *
 * HTML 側の約束：
 *   <li class="js-accordion">
 *     <button class="js-accordion-toggle" aria-expanded="false">
 *     <ul class="js-accordion-panel">
 * 開いているときは li に is-open が付き、CSS で panel を表示する。
 * 同じメニューがフッターとドロワーに 2 つあるため、id ではなく親子関係で対応づけている。
 */
export function initAccordion() {
  document.querySelectorAll('.js-accordion').forEach((item) => {
    const toggle = item.querySelector('.js-accordion-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      item.classList.toggle('is-open', open);
    });
  });
}
