/**
 * ドロワーメニュー（SP のハンバーガーメニュー）の開閉
 * 使う場所：共通ヘッダー
 *
 * HTML 側の約束：
 *   <button class="js-drawer-toggle" aria-controls="drawer" aria-expanded="false">
 *   <nav id="drawer" class="js-drawer" hidden>
 */
export function initDrawer() {
  const toggle = document.querySelector('.js-drawer-toggle');
  const drawer = document.querySelector('.js-drawer');
  // ドロワーが無いページでは何もしない
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    document.body.classList.toggle('is-drawer-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Esc キーで閉じ、フォーカスをボタンに戻す（キーボード操作への配慮）
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}
