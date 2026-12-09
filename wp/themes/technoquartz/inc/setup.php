<?php
/**
 * テーマ機能の有効化・メニュー登録
 *
 * 使う場所：functions.php から読み込み
 *
 * @package technoquartz
 */

defined( 'ABSPATH' ) || exit;

/**
 * テーマが対応する機能を宣言する。
 */
function technoquartz_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'editor-styles' );

	register_nav_menus(
		array(
			'global' => __( 'グローバルナビ', 'technoquartz' ),
			'footer' => __( 'フッターナビ', 'technoquartz' ),
		)
	);
}
add_action( 'after_setup_theme', 'technoquartz_setup' );
