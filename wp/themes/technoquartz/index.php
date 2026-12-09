<?php
/**
 * 最終的なフォールバック用テンプレート
 *
 * 個別のテンプレート（front-page.php、page.php など）が無いときに使われる。
 * 各画面のテンプレートは WP 実装フェーズで作る。
 *
 * @package technoquartz
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main>
	<div class="l-container">
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<h1><?php the_title(); ?></h1>
			<?php the_content(); ?>
		<?php endwhile; ?>
	</div>
</main>
<?php
get_footer();
