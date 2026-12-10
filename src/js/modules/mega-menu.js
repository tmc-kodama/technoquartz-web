/**
 * PC ヘッダーのメガメニューの開閉
 * 使う場所：共通ヘッダーの「企業情報」「サステナビリティ」
 *
 * 操作：
 *   - マウス：項目に乗せると開き、離れると少し待ってから閉じる
 *   - クリック／タップ・キーボード（Enter / Space）：開閉を切り替える
 *   - Esc キー、パネルの外をクリック、フォーカスが外に出たとき：閉じる
 *
 * HTML 側の約束：
 *   <li class="js-mega">
 *     <button class="js-mega-toggle" aria-expanded="false" aria-controls="mega-xxx">
 *     <div id="mega-xxx" class="js-mega-panel" hidden>
 */
const CLOSE_DELAY = 200; // マウスが一瞬外れただけで閉じないための待ち時間（ミリ秒）

export function initMegaMenu() {
  const items = [...document.querySelectorAll('.js-mega')];
  if (items.length === 0) return;

  const menus = items
    .map((item) => ({
      item,
      toggle: item.querySelector('.js-mega-toggle'),
      panel: item.querySelector('.js-mega-panel'),
    }))
    .filter(({ toggle, panel }) => toggle && panel);

  const setOpen = (menu, open) => {
    menu.toggle.setAttribute('aria-expanded', String(open));
    menu.panel.hidden = !open;
  };

  const closeAll = (except) => {
    menus.forEach((menu) => {
      if (menu !== except) setOpen(menu, false);
    });
  };

  const canHover = window.matchMedia('(any-hover: hover)').matches;

  menus.forEach((menu) => {
    let closeTimer;

    menu.toggle.addEventListener('click', (event) => {
      // マウス操作（event.detail > 0）では、乗せた時点で開いているので閉じずに開いたままにする。
      // キーボード（detail が 0）とタッチ端末では開閉を切り替える。
      const isMouseClick = canHover && event.detail > 0;
      const open = isMouseClick || menu.toggle.getAttribute('aria-expanded') !== 'true';
      closeAll(menu);
      setOpen(menu, open);
    });

    if (canHover) {
      menu.item.addEventListener('mouseenter', () => {
        clearTimeout(closeTimer);
        closeAll(menu);
        setOpen(menu, true);
      });
      menu.item.addEventListener('mouseleave', () => {
        closeTimer = setTimeout(() => setOpen(menu, false), CLOSE_DELAY);
      });
    }

    // Tab キーでパネルの外へ移動したら閉じる
    menu.item.addEventListener('focusout', (event) => {
      if (!menu.item.contains(event.relatedTarget)) setOpen(menu, false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const opened = menus.find((menu) => !menu.panel.hidden);
    if (opened) {
      setOpen(opened, false);
      opened.toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!items.some((item) => item.contains(event.target))) closeAll();
  });
}
