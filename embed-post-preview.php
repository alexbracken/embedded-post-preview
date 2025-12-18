<?php
/**
 * Plugin Name: Embedded Post Preview
 * Plugin URI: https://github.com/alexbracken/embed-post-preview
 * Description: A WordPress block for embedding post previews with full-site editing support. Allows nesting core blocks with context override to display any post's content.
 * Version: 1.0.0
 * Author: Alex Bracken
 * Author URI: https://alexbracken.com
 * License: MIT
 * License URI: https://opensource.org/licenses/MIT
 * Requires at least: 6.4
 * Requires PHP: 8.0
 * Text Domain: embed-post-preview
 * Domain Path: /languages
 *
 * @package AlexBracken\EmbedPostPreview
 */

namespace AlexBracken\EmbedPostPreview;

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Define plugin constants.
define( 'EMBED_POST_PREVIEW_VERSION', '1.0.0' );
define( 'EMBED_POST_PREVIEW_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'EMBED_POST_PREVIEW_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'EMBED_POST_PREVIEW_PLUGIN_FILE', __FILE__ );

// Require autoloader if available (Composer).
$autoload_file = EMBED_POST_PREVIEW_PLUGIN_DIR . 'vendor/autoload.php';
if ( file_exists( $autoload_file ) ) {
	require_once $autoload_file;
}

// Require plugin files.
require_once EMBED_POST_PREVIEW_PLUGIN_DIR . 'src/Plugin.php';

// Initialize the plugin.
Plugin::instance();
