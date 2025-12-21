<?php
/**
 * Block Renderer Class - Handles context passing to nested blocks
 *
 * @package AlexBracken\EmbedPostPreview
 */

namespace AlexBracken\EmbedPostPreview;

/**
 * Block_Renderer class to handle rendering and context passing.
 */
class Block_Renderer {
	/**
	 * Temporary storage for the embedded post ID.
	 *
	 * @var int|null
	 */
	private static ?int $embedded_post_id = null;

	/**
	 * Set the embedded post ID for context passing.
	 *
	 * @param int|null $post_id The post ID or null to unset.
	 *
	 * @return void
	 */
	public static function set_embedded_post_id( ?int $post_id ): void {
		self::$embedded_post_id = $post_id;
	}

	/**
	 * Get the current embedded post ID.
	 *
	 * @return int|null
	 */
	public static function get_embedded_post_id(): ?int {
		return self::$embedded_post_id;
	}

	/**
	 * Render the block.
	 *
	 * @param array  $attributes Block attributes.
	 * @param string $content    Block content.
	 *
	 * @return string The rendered block HTML.
	 */
	public static function render( $attributes, $content ) {
		// Get the block attributes.
		$post_id = isset( $attributes['postId'] ) ? absint( $attributes['postId'] ) : 0;

		// Validate the post exists and is publicly queryable.
		if ( ! $post_id ) {
			// Show notice in editor only.
			if ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
				return '<div class="notice notice-warning" style="padding: 12px; margin: 0 0 20px 0; border-left: 4px solid #ffb900;"><p>' .
					esc_html__( 'Embedded Post Preview: Please select a post to display.', 'embed-post-preview' ) .
				'</p></div>';
			}
			return '';
		}

		$embedded_post = get_post( $post_id );

		// Check if post exists and is publicly queryable.
		if ( ! $embedded_post ) {
			if ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
				return '<div class="notice notice-error" style="padding: 12px; margin: 0 0 20px 0; border-left: 4px solid #dc3545;"><p>' .
					esc_html__( 'Embedded Post Preview: The selected post no longer exists.', 'embed-post-preview' ) .
				'</p></div>';
			}
			return '';
		}

		$post_type = get_post_type_object( $embedded_post->post_type );

		// Check if post type is publicly queryable.
		if ( ! $post_type || ! $post_type->publicly_queryable ) {
			if ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
				return '<div class="notice notice-error" style="padding: 12px; margin: 0 0 20px 0; border-left: 4px solid #dc3545;"><p>' .
					esc_html__( 'Embedded Post Preview: The selected post type is not publicly queryable.', 'embed-post-preview' ) .
				'</p></div>';
			}
			return '';
		}

		// Check if post is published.
		if ( 'publish' !== $embedded_post->post_status ) {
			if ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
				return '<div class="notice notice-warning" style="padding: 12px; margin: 0 0 20px 0; border-left: 4px solid #ffb900;"><p>' .
					sprintf(
						esc_html__( 'Embedded Post Preview: The selected post has status "%s" and will not display on the frontend.', 'embed-post-preview' ),
						esc_html( $embedded_post->post_status )
					) .
				'</p></div>';
			}
			// Don't render on frontend if not published.
			return '';
		}

		// Apply the context filter to nested blocks.
		add_filter( 'render_block_data', [ self::class, 'filter_block_context' ], 10, 2 );

		// Set the temporary embedded post ID for context.
		self::set_embedded_post_id( $post_id );

		// Temporarily set the global post to the embedded post for nested blocks.
		// phpcs:ignore WordPress.Variables.GlobalVariables.OverrideProhibited
		global $post, $wp_query;
		$original_post  = $post;
		$original_query = isset( $wp_query ) ? $wp_query : null;
		$post           = $embedded_post;
		setup_postdata( $post );

		// Re-render the content with the embedded post context.
		// This ensures all nested blocks use the embedded post's data.
		$output_content = do_blocks( $content );

		// Restore the original post.
		// phpcs:ignore WordPress.Variables.GlobalVariables.OverrideProhibited
		$post = $original_post;
		if ( $original_post ) {
			setup_postdata( $original_post );
		} else {
			wp_reset_postdata();
		}

		// Build the output.
		$output = sprintf(
			'<div class="wp-block-alexbracken-embed-post-preview" role="article" aria-label="%s">%s</div>',
			esc_attr( sprintf( __( 'Preview of: %s', 'embed-post-preview' ), $embedded_post->post_title ) ),
			wp_kses_post( $output_content )
		);

		// Unset the temporary embedded post ID.
		self::set_embedded_post_id( null );

		// Remove the context filter.
		remove_filter( 'render_block_data', [ self::class, 'filter_block_context' ], 10 );

		return $output;
	}

	/**
	 * Filter block data to override context for nested blocks.
	 *
	 * This hook allows us to pass the embedded post context to all nested blocks
	 * so they render using the embedded post's data instead of the current post.
	 *
	 * @param array $parsed_block The parsed block data.
	 * @param array $source_block The source block.
	 *
	 * @return array The modified block data.
	 */
	public static function filter_block_context( array $parsed_block, array $source_block ): array {
		$embedded_post_id = self::get_embedded_post_id();

		// Only apply context if we're inside an embedded post preview block.
		if ( ! $embedded_post_id ) {
			return $parsed_block;
		}

		// Don't modify the container block itself.
		if ( 'alexbracken/embed-post-preview' === $parsed_block['blockName'] ) {
			return $parsed_block;
		}

		// Add the embedded post ID to the block's context.
		if ( ! isset( $parsed_block['attrs']['context'] ) ) {
			$parsed_block['attrs']['context'] = [];
		}

		// Override the postId context for nested blocks.
		$parsed_block['attrs']['context']['postId'] = $embedded_post_id;

		return $parsed_block;
	}
}
