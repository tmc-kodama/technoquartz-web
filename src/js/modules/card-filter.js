/**
 * 分類ボタンでカードを絞り込む
 * 使う場所：地域貢献一覧（寄付・教育・文化・スポーツ・地域行事）、研究・開発の新着ニュース（展示会・社外発表・知財関連）
 *
 * HTML 側の約束：
 *   <div class="js-card-filter">
 *     <button class="js-card-filter-button" data-filter="all" aria-pressed="true">すべて</button>
 *     <button class="js-card-filter-button" data-filter="donation" aria-pressed="false">寄付</button>
 *     <ul>
 *       <li class="js-card-filter-item" data-category="donation">
 * ボタンの data-filter と同じ data-category のカードだけを表示する（"all" はすべて表示）。
 * 押されているボタンは aria-pressed="true"。見た目は CSS で aria-pressed を見て切り替える。
 * JS が動かない環境では、すべてのカードが表示されたままになる。
 */
export function initCardFilter() {
  document.querySelectorAll('.js-card-filter').forEach((root) => {
    const buttons = root.querySelectorAll('.js-card-filter-button');
    const items = root.querySelectorAll('.js-card-filter-item');
    const status = root.querySelector('.js-card-filter-status');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

        let count = 0;
        items.forEach((item) => {
          const show = filter === 'all' || item.dataset.category === filter;
          item.hidden = !show;
          if (show) count += 1;
        });

        // 読み上げソフトに絞り込み結果を伝える（画面には表示しない）
        if (status) status.textContent = `${count}件を表示しています`;
      });
    });
  });
}
