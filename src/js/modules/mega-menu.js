/**
 * PC ヘッダーのメガメニューの開閉
 * 使う場所：共通ヘッダーの「企業情報」「サステナビリティ」
 *
 * 操作：
 *   - マウス：項目に乗せると開き、離れると少し待ってから閉じる
 *   - タップ・キーボード（Enter / Space）：開閉を切り替える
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

  const isOpen = (menu) => menu.toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (menu, open) => {
    menu.toggle.setAttribute('aria-expanded', String(open));
    menu.panel.hidden = !open;
  };

  const closeAll = (except) => {
    menus.forEach((menu) => {
      if (menu !== except) setOpen(menu, false);
    });
  };

  menus.forEach((menu) => {
    let closeTimer;
    // 直前に押された入力の種類（mouse / touch / pen）。タッチ対応 PC でも 1 回ごとに判定する
    let pointerType = '';

    menu.toggle.addEventListener('pointerdown', (event) => {
      pointerType = event.pointerType;
    });

    menu.toggle.addEventListener('click', (event) => {
      // マウスは乗せた時点で開いているので、クリックでは閉じずに開いたままにする。
      // タップとキーボード（detail が 0）は開閉を切り替える。
      const isMouseClick = pointerType === 'mouse' && event.detail > 0;
      pointerType = '';
      const open = isMouseClick || !isOpen(menu);
      closeAll(menu);
      setOpen(menu, open);
    });

    // マウスの出入り（pointerType が mouse のときだけ。タッチでは反応させない）
    menu.item.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(closeTimer);
      closeAll(menu);
      setOpen(menu, true);
    });
    menu.item.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      closeTimer = setTimeout(() => {
        // キーボードでパネル内を操作中なら閉じない
        if (!menu.item.contains(document.activeElement)) setOpen(menu, false);
      }, CLOSE_DELAY);
    });

    // Tab キーでパネルの外へ移動したら閉じる。
    // パネル内の文字や余白をクリックしたとき（移動先が無い＝null）は閉じない
    menu.item.addEventListener('focusout', (event) => {
      const next = event.relatedTarget;
      if (next && !menu.item.contains(next)) setOpen(menu, false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const opened = menus.find(isOpen);
    if (opened) {
      // フォーカスがメニュー内にあったときだけトグルへ戻す（マウスで開いただけなら移動させない）
      const hadFocus = opened.item.contains(document.activeElement);
      setOpen(opened, false);
      if (hadFocus) opened.toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!items.some((item) => item.contains(event.target))) closeAll();
  });
}
