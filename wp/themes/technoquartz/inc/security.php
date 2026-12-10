<?php
/**
 * セキュリティ対策
 *
 * 方針は docs/security.md を参照。
 * 使う場所：functions.php から読み込み
 *
 * @package technoquartz
 */

defined( 'ABSPATH' ) || exit;

// WordPress のバージョン番号を HTML に出さない（攻撃者に情報を与えないため）.
remove_action( 'wp_head', 'wp_generator' );
add_filter( 'the_generator', '__return_empty_string' );

// XML-RPC を無効化する（ブルートフォース攻撃の入口になりやすく、本サイトでは使わないため）.
add_filter( 'xmlrpc_enabled', '__return_false' );

/**
 * ログインしていない人には REST API のユーザー一覧を返さない（ユーザー名の漏えい対策）。
 *
 * @param array $endpoints REST API のエンドポイント一覧.
 * @return array
 */
function technoquartz_disable_user_endpoints( $endpoints ) {
	if ( ! is_user_logged_in() ) {
		unset( $endpoints['/wp/v2/users'], $endpoints['/wp/v2/users/(?P<id>[\d]+)'] );
	}
	return $endpoints;
}
add_filter( 'rest_endpoints', 'technoquartz_disable_user_endpoints' );

/**
 * ?author=1 のようなアクセスでユーザー名が分かる「著者アーカイブ」を無効化する。
 */
function technoquartz_block_author_archive() {
	if ( is_author() ) {
		wp_safe_redirect( home_url( '/' ), 301 );
		exit;
	}
}
add_action( 'template_redirect', 'technoquartz_block_author_archive' );

/**
 * セキュリティ関連の HTTP ヘッダーを付ける。
 *
 * @param array $headers 送信するヘッダー.
 * @return array
 */
function technoquartz_security_headers( $headers ) {
	$headers['X-Content-Type-Options'] = 'nosniff';
	$headers['X-Frame-Options']        = 'SAMEORIGIN';
	$headers['Referrer-Policy']        = 'strict-origin-when-cross-origin';
	return $headers;
}
add_filter( 'wp_headers', 'technoquartz_security_headers' );
