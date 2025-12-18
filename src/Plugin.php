<?php
/**
 * Main Plugin Class
 *
 * @package AlexBracken\EmbedPostPreview
 */

namespace AlexBracken\EmbedPostPreview;

/**
 * Plugin class to handle all plugin functionality.
 */
class Plugin {
	/**
	 * Instance of the plugin.
	 *
	 * @var Plugin|null
	 */
	private static ?Plugin $instance = null;

	/**
	 * Get the singleton instance of the plugin.
	 *
	 * @return Plugin
	 */
	public static function instance(): Plugin {
		if ( is_null( self::$instance ) ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor.
	 */
	private function __construct() {
		$this->hooks();
	}

	/**
	 * Register plugin hooks.
	 *
	 * @return void
	 */
	private function hooks(): void {
		// Only run on WordPress 6.4+.
		if ( function_exists( 'get_block_editor_settings' ) ) {
			add_action( 'init', [ $this, 'register_block' ] );
			add_action( 'wp_enqueue_scripts', [ $this, 'enqueue_frontend_scripts' ] );
		}
	}

	/**
	 * Register the Embedded Post Preview block.
	 *
	 * @return void
	 */
	public function register_block(): void {
		// Get the asset file for dependency/version data.
		$asset_file = EMBED_POST_PREVIEW_PLUGIN_DIR . 'build/index.asset.php';
		$asset      = file_exists( $asset_file ) ? require $asset_file : [
			'dependencies' => [],
			'version'      => EMBED_POST_PREVIEW_VERSION,
		];

		// Register the editor script.
		wp_register_script(
			'embed-post-preview-editor',
			EMBED_POST_PREVIEW_PLUGIN_URL . 'build/index.js',
			$asset['dependencies'],
			$asset['version'],
			true
		);

		// Register editor styles if they exist.
		if ( file_exists( EMBED_POST_PREVIEW_PLUGIN_DIR . 'build/index.css' ) ) {
			wp_register_style(
				'embed-post-preview-editor',
				EMBED_POST_PREVIEW_PLUGIN_URL . 'build/index.css',
				[],
				$asset['version']
			);
		}

		// Register block type.
		register_block_type(
			EMBED_POST_PREVIEW_PLUGIN_DIR . 'blocks/block.json',
			[
				'editor_script'   => 'embed-post-preview-editor',
				'editor_style'    => 'embed-post-preview-editor',
				'render_callback' => [ Block_Renderer::class, 'render' ],
			]
		);
	}

	/**
	 * Enqueue frontend scripts for the block.
	 *
	 * @return void
	 */
	public function enqueue_frontend_scripts(): void {
		// Enqueue frontend stylesheet if it exists.
		$style_path = EMBED_POST_PREVIEW_PLUGIN_DIR . 'build/style-index.css';
		if ( file_exists( $style_path ) ) {
			wp_enqueue_style(
				'embed-post-preview-frontend',
				EMBED_POST_PREVIEW_PLUGIN_URL . 'build/style-index.css',
				[],
				EMBED_POST_PREVIEW_VERSION
			);
		}
	}
}
