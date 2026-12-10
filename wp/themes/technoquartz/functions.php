<?php
/**
 * テーマの入口
 *
 * 機能ごとに inc/ 配下のファイルへ分けて読み込む。
 * 新しい機能を追加するときは inc/ にファイルを作り、下の一覧に追記する。
 *
 * @package technoquartz
 */

defined( 'ABSPATH' ) || exit;

define( 'TECHNOQUARTZ_VERSION', '0.1.0' );

require_once get_template_directory() . '/inc/setup.php';    // テーマ機能の有効化・メニュー登録.
require_once get_template_directory() . '/inc/security.php'; // セキュリティ対策（docs/security.md 参照）.
