/**
 * 開閉パネルのグループ（同じグループの中では 1 つだけ開く）
 * 使う場所：サステナビリティトップの「方針とESGの取り組み」（カードの＋で下層ページの一覧を開く）
 *
 * HTML 側の約束：
 *   <div class="js-disclosure-group">
 *     <button class="js-disclosure-toggle" aria-expanded="false" aria-controls="パネルの id">
 *     <div id="パネルの id">
 * accordion.js と違い、ボタンとパネルが親子関係にない（PC ではパネルをカードの外に全幅で出すため）。
 * そのため aria-controls の id でパネルを探す。
 * パネルは HTML で hidden を付けて閉じておく（JS で閉じると、読み込み直後に一瞬開いて表示がずれるため）。
 * 同じリンクはヘッダー・フッターのメニューにもあるので、JS が動かない環境でもページにはたどり着ける。
 */
export function initDisclosureGroup() {
  document.querySelectorAll('.js-disclosure-group').forEach((group) => {
    const items = [...group.querySelectorAll('.js-disclosure-toggle')]
      .map((toggle) => ({
        toggle,
        panel: document.getElementById(toggle.getAttribute('aria-controls')),
      }))
      .filter(({ panel }) => panel);

    const setOpen = ({ toggle, panel }, open) => {
      toggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    };

    items.forEach((item) => {
      item.toggle.addEventListener('click', () => {
        const open = item.toggle.getAttribute('aria-expanded') !== 'true';
        // PC では全てのパネルが同じ位置に出るため、他は閉じてから開く
        items.forEach((other) => setOpen(other, other === item && open));
      });
    });
  });
}
