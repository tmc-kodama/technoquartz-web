/**
 * SP ドロワーメニュー（ハンバーガーボタン）の開閉
 * 使う場所：共通ヘッダー（src/partials/header.html）。1280px 未満で表示
 *
 * HTML 側の約束：
 *   <button class="js-drawer-toggle" aria-controls="drawer" aria-expanded="false">
 *   <div id="drawer" class="js-drawer" hidden>
 *
 * 開いている間は、背面（ヘッダー以外）を inert にして Tab や読み上げで触れないようにする。
 */
const PC_QUERY = '(width >= 1280px)';

export function initDrawer() {
  const toggle = document.querySelector('.js-drawer-toggle');
  const drawer = document.querySelector('.js-drawer');
  // ドロワーが無いページでは何もしない
  if (!toggle || !drawer) return;

  const header = toggle.closest('header');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    // 開いている間は背面のスクロールを止める（body.is-drawer-open）
    document.body.classList.toggle('is-drawer-open', open);
    // 背面の要素（ヘッダー以外の body 直下）を操作できないようにする
    [...document.body.children]
      .filter((el) => el !== header)
      .forEach((el) => {
        el.inert = open;
      });
    if (open) drawer.querySelector('a, button')?.focus();
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Esc キーで閉じ、フォーカスをボタンに戻す（キーボード操作への配慮）
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // ドロワー内のリンクを押したら閉じる（同じページ内リンクで開いたまま残らないように）
  drawer.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // 画面を広げて PC 表示になったら閉じる（スクロール停止が残らないように）
  window.matchMedia(PC_QUERY).addEventListener('change', (event) => {
    if (event.matches && isOpen()) setOpen(false);
  });
}
