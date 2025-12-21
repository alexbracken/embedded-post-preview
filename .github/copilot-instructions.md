# Embedded Post Preview

## Architecture

- **Block Type**: Dynamic (server-rendered)
- **Context Passing**: `render_block_data` hook
- **Post Search**: React ComboboxControl
- **Frontend**: Semantic HTML with ARIA

## Key Files

- `embed-post-preview.php` - Plugin entry point
- `src/Plugin.php` - Initialization and registration
- `src/Block_Renderer.php` - Context override logic
- `blocks/` - React block components
- `build/` - Compiled assets (git-tracked)

## Commands

```bash
npm install && composer install  # Setup
npm run dev                       # Watch
npm run build                     # Production
npm run lint && npm run format    # Quality
```

## Implementation Details

The block uses the `render_block_data` filter to intercept nested block rendering and inject the embedded post ID into their context. This allows any block using the `postId` context to automatically render the embedded post instead of the current page.
