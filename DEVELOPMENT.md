# Development Guide

## Quick Start

```bash
# Install dependencies
npm install
composer install

# Watch for changes
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
npm run format
```

## Project Structure

```
embed-post-preview/
├── blocks/                 # Block source files (React/JSX)
│   ├── block.json         # Block definition
│   ├── edit.js            # Block editor component
│   ├── save.js            # Block save function
│   ├── post-selector.js   # Post search component
│   ├── index.js           # Block registration (older)
│   ├── editor.css         # Editor styles
│   └── style.css          # Frontend styles
├── src/                   # PHP source files
│   ├── index.js           # Block entry point (webpack)
│   ├── Plugin.php         # Main plugin class
│   └── Block_Renderer.php # Context passing logic
├── build/                 # Built assets (generated)
│   ├── index.js           # Compiled block script
│   ├── index.asset.php    # Dependencies & version
│   └── render.php         # Block server-side renderer
├── embed-post-preview.php # Plugin bootstrap file
├── composer.json          # PHP dependencies
├── package.json          # NPM dependencies
├── README.md             # User documentation
└── .github/              # GitHub config
    └── copilot-instructions.md
```

## Key Files Explained

### Plugin Bootstrap: `embed-post-preview.php`
- Defines plugin headers (name, version, requirements)
- Sets up constants for paths and URLs
- Loads PSR-4 autoloader from Composer
- Initializes the main Plugin class

### Plugin Class: `src/Plugin.php`
- Registers hooks at plugin initialization
- Registers the block type with WordPress
- Enqueues frontend stylesheets
- Singleton pattern for single instance

### Block Renderer: `src/Block_Renderer.php`
- **`render()`**: Main callback that validates post and builds output
- **`set_embedded_post_id()`**: Stores the post ID in static variable
- **`filter_block_context()`**: Intercepts block rendering to inject post context

### Block Definition: `blocks/block.json`
- Defines block metadata (name, icon, category, supports)
- Specifies attributes (postId)
- Declares context (postId provided to nested blocks)

### Block Editor: `blocks/edit.js`
- React component for block editing interface
- Post search with autocomplete
- Shows selected post info in sidebar
- Displays placeholder when no post selected

### Post Selector: `blocks/post-selector.js`
- Reusable ComboboxControl component
- Searches WordPress REST API for posts
- Handles loading and error states
- Debounces search input (300ms)

### Block Save: `blocks/save.js`
- Renders `<InnerBlocks.Content />`
- Server-side rendering handles the actual output
- This just saves the structure for block storage

## How Context Override Works

1. **User adds block and selects post #42**
   - Block stores `{ postId: 42 }` in attributes

2. **User adds nested blocks (e.g., Featured Image, Post Title)**
   - These blocks are stored inside the container
   - They don't know about post #42 yet

3. **Frontend rendering**
   - `Block_Renderer::render()` is called with attributes and inner blocks content
   - It sets `embedded_post_id = 42` and adds filter hook
   - All nested blocks render with filter active
   - `filter_block_context()` injects `postId: 42` into each block's context
   - Nested blocks use this post ID instead of the current page/post
   - Filter is removed after rendering

4. **Result**
   - Featured Image block shows post #42's image
   - Post Title block shows post #42's title
   - No modification to core blocks needed

## Building for Deployment

### Development Build (Watch Mode)
```bash
npm run dev
```
- Generates unminified assets
- Includes source maps
- Auto-rebuilds on file changes
- Use for testing locally

### Production Build
```bash
npm run build
```
- Generates minified assets
- No source maps
- Ready for deployment
- Output in `build/` directory

### Linting
```bash
npm run lint    # Check for issues
npm run format  # Auto-fix formatting
```

## Testing the Block

1. **Activate the plugin in WordPress**
   ```php
   // Plugin must be in wp-content/plugins/embed-post-preview/
   // Activate from WP Admin > Plugins
   ```

2. **Add the block to a post/page**
   - Create new post/page
   - Click "+" to add block
   - Search for "Embedded Post Preview"
   - Add the block

3. **Select a post**
   - Type in the search field
   - Click a post to select it
   - See preview in editor

4. **Add nested blocks inside**
   - Click inside the block
   - Add core blocks (Featured Image, Post Title, etc.)
   - These should reference the embedded post's data

5. **Test on frontend**
   - Publish the page
   - View on frontend
   - Should display the embedded post preview
   - Unpublished posts should be hidden

## PHP Namespacing

All PHP code uses the `AlexBracken\EmbedPostPreview` namespace. Update this if using different vendor/package names.

Files using this namespace:
- `embed-post-preview.php`
- `src/Plugin.php`
- `src/Block_Renderer.php`

## Composer Integration

The plugin is Composer-ready:

```json
{
  "type": "wordpress-plugin",
  "require": {
    "php": ">=8.0",
    "composer/installers": "^2.0"
  }
}
```

Install via Composer:
```bash
composer require alexbracken/embed-post-preview
```

## WordPress Hooks Used

### Filters
- `render_block_data` - Injects post context into nested blocks

### Actions
- `init` - Register block type
- `wp_enqueue_scripts` - Enqueue frontend styles

## Common Issues

### Block doesn't appear
- Ensure PHP syntax is valid: `php -l embed-post-preview.php`
- Check WordPress version is 6.4+
- Check PHP version is 8.0+
- Clear browser cache and WordPress cache

### Build fails
```bash
# Clear node_modules and rebuild
rm -rf node_modules
npm install
npm run build
```

### Posts don't show in search
- Check REST API is enabled: `/wp-json/wp/v2/posts`
- Verify posts are published and public
- Check user capabilities for REST access

### Context not passing to nested blocks
- Verify `render_block_data` hook is firing
- Check `filter_block_context()` is injecting postId
- Ensure nested blocks have `usesContext: ['postId']` in their block.json

## Performance Considerations

- Context override is per-render only (no permanent state changes)
- Filter hook is removed immediately after block renders
- No database queries for already-rendered posts
- Search uses REST API with pagination (10 results max)
- Debounced search input (300ms) reduces API calls

## Future Enhancements

Possible improvements:
- Block variations (card, minimal, full layouts)
- Custom CSS classes per layout
- Caching of post search results
- Multiple post display (carousel)
- Custom post type filtering
- Exclude current post option
