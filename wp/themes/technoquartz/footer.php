<?php
/**
 * 共通フッター
 *
 * 使う場所：全テンプレート（get_footer() で読み込み）
 *
 * @package technoquartz
 */

defined( 'ABSPATH' ) || exit;
?>
<footer class="l-footer">
	<small>&copy; <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?></small>
</footer>
<?php wp_footer(); ?>
</body>
</html>
