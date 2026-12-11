/**
 * タブで内容を切り替える（WAI-ARIA の Tabs パターン）
 * 使う場所：事業紹介トップの「対象プロセス一覧」（9 工程）
 *
 * HTML 側の約束：
 *   <div class="js-tabs">
 *     <div class="js-tabs-list" aria-label="…">
 *       <button class="js-tabs-tab" id="tab-1" aria-controls="panel-1" data-label="01 熱酸化">…</button>
 *     </div>
 *     <div class="js-tabs-panel" id="panel-1" aria-labelledby="tab-1">…</div>
 *     <div class="js-tabs-pager" hidden>（前後への移動。省略可）
 *       <button class="js-tabs-prev"><span class="js-tabs-prev-label" data-prefix="前："></span></button>
 *       <span class="js-tabs-current"></span> / <span class="js-tabs-total"></span>
 *       <button class="js-tabs-next"><span class="js-tabs-next-label" data-prefix="次："></span></button>
 *     </div>
 *   </div>
 * role（tablist・tab・tabpanel）・aria-selected・tabindex は JS が付ける。
 * JS が動かない環境ではタブとして扱われず、すべてのパネルが縦に並んで表示される。
 * 最初に選ぶのは 1 つ目のタブ。
 * キーボード：← → で隣のタブ、Home / End で最初・最後のタブへ移動して切り替える。
 */
export function initTabs() {
  document.querySelectorAll('.js-tabs').forEach((root) => {
    const tabs = [...root.querySelectorAll('.js-tabs-tab')];
    if (tabs.length === 0) return;
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    root.querySelector('.js-tabs-list')?.setAttribute('role', 'tablist');
    tabs.forEach((tab) => tab.setAttribute('role', 'tab'));
    panels.forEach((panel) => {
      if (!panel) return;
      panel.setAttribute('role', 'tabpanel');
      // パネル内に操作できる要素が無くても、Tab キーで内容へ移れるようにする
      panel.tabIndex = 0;
    });

    const pager = root.querySelector('.js-tabs-pager');
    const prev = root.querySelector('.js-tabs-prev');
    const next = root.querySelector('.js-tabs-next');
    const prevLabel = root.querySelector('.js-tabs-prev-label');
    const nextLabel = root.querySelector('.js-tabs-next-label');
    const current = root.querySelector('.js-tabs-current');
    const total = root.querySelector('.js-tabs-total');
    const pad = (n) => String(n).padStart(2, '0');

    let index = 0;

    const select = (newIndex, { focus = false } = {}) => {
      index = newIndex;
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        // 選択中のタブだけを Tab キーで止まる位置にする（他は矢印キーで移動）
        tab.tabIndex = selected ? 0 : -1;
        if (panels[i]) panels[i].hidden = !selected;
      });
      if (focus) tabs[index].focus();
      scrollTabIntoView(tabs[index]);
      updatePager();
    };

    // SP ではタブ列が横スクロールするため、選んだタブが列の中央に来るようにする。
    // scrollIntoView はページ全体も縦に動かしてしまうので、タブ列だけを横に動かす。
    // offsetLeft はタブ列（position: relative）からの位置
    const scrollTabIntoView = (tab) => {
      const list = tab.parentElement;
      if (!list || list.scrollWidth <= list.clientWidth) return;
      list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
    };

    const updatePager = () => {
      if (!pager) return;
      const label = (i) => tabs[i]?.dataset.label ?? '';
      // 最初・最後の工程では、その先が無いボタンを隠す（位置は保つ）
      if (prev) prev.classList.toggle('is-hidden', index === 0);
      if (next) next.classList.toggle('is-hidden', index === tabs.length - 1);
      // 「前のプロセス：」などの前置きは data-prefix に書く（HTML の改行で余計な空白が入らないよう、まとめて差し込む）
      if (prevLabel) prevLabel.textContent = `${prevLabel.dataset.prefix ?? ''}${label(index - 1)}`;
      if (nextLabel) nextLabel.textContent = `${nextLabel.dataset.prefix ?? ''}${label(index + 1)}`;
      if (current) current.textContent = pad(index + 1);
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (event) => {
        const keys = {
          ArrowRight: (index + 1) % tabs.length,
          ArrowLeft: (index - 1 + tabs.length) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        };
        if (!(event.key in keys)) return;
        event.preventDefault();
        select(keys[event.key], { focus: true });
      });
    });

    // 前後のボタンはタブ列から離れた下端にあるため、切り替えたらタブ列の位置まで戻す。
    // 動きを減らす設定の人にはアニメーションさせない（base.scss の scroll-behavior と同じ考え方）
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const move = (newIndex) => {
      if (newIndex < 0 || newIndex >= tabs.length) return;
      select(newIndex);
      tabs[newIndex].focus({ preventScroll: true });
      root.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    };
    prev?.addEventListener('click', () => move(index - 1));
    next?.addEventListener('click', () => move(index + 1));

    if (total) total.textContent = pad(tabs.length);
    if (pager) pager.hidden = false;
    select(index);
  });
}
