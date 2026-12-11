// エントリーポイント：フォント・スタイル・各機能を読み込む

// Web フォント（npm の @fontsource から自前配信。外部 CDN は使わない）
// Noto Sans JP は可変フォント（1 ファイルで全ての太さ）。文字範囲ごとに分割されており、
// ページで使う文字の分だけダウンロードされる。Roboto Condensed は英字見出し用に 400（環境の活動番号）・500（拠点詳細の英字社名）・600（H2）・700（H1）。
import '@fontsource-variable/noto-sans-jp/wght.css';
import '@fontsource/roboto-condensed/400.css';
import '@fontsource/roboto-condensed/500.css';
import '@fontsource/roboto-condensed/600.css';
import '@fontsource/roboto-condensed/700.css';

import '../scss/style.scss';
import { initDrawer } from './modules/drawer.js';
import { initMegaMenu } from './modules/mega-menu.js';
import { initAccordion } from './modules/accordion.js';
import { initMapEmbed } from './modules/map-embed.js';
import { initDisclosureGroup } from './modules/disclosure-group.js';
import { initCardFilter } from './modules/card-filter.js';
import { initTabs } from './modules/tabs.js';

initDrawer();
initMegaMenu();
initAccordion();
initMapEmbed();
initDisclosureGroup();
initCardFilter();
initTabs();
