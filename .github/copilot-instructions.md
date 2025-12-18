# Embedded Post Preview - Development Instructions

## Project Overview

A WordPress block for embedding post previews with full-site editing support. The block allows nesting of core WordPress blocks with automatic context override to display any post's content.

### Key Architecture

- **Block Type**: Dynamic block (server-rendered)
- **Context Passing**: Uses `render_block_data` filter hooks
- **Post Selection**: React ComboboxControl with search
- **Frontend**: Renders semantic HTML with ARIA roles

## Setup Checklist

- [x] Verify workspace structure created
- [x] Install Node dependencies
- [x] Build JavaScript assets
- [x] Verify composer.json configuration
- [x] Test block registration
- [x] Documentation review

## Build & Development

### Commands

```bash
# Install all dependencies
npm install
composer install

# Development build (watch mode)
npm run dev

# Production build
npm run build

# Linting
npm run lint
npm run format
```

### Key Files

- `embed-post-preview.php` - Main plugin file
- `src/Plugin.php` - Plugin initialization
- `src/Block_Renderer.php` - Context passing logic
- `build/index.php` - Block registration
- `build/render.php` - Block render template
- `blocks/` - JavaScript/React components
- `blocks/block.json` - Block configuration
- `blocks/edit.js` - Editor UI
- `blocks/post-selector.js` - Post search component
- `blocks/save.js` - Frontend render

## Important Implementation Notes

1. **Context Override**: The `Block_Renderer::filter_block_context()` method intercepts all nested block rendering and injects the embedded post ID into their context.

2. **Error Handling**: 
   - Backend: Shows admin notices for missing/invalid posts
   - Frontend: Silently hides blocks if post is not published

3. **Post Validation**: Only shows publicly queryable, published posts

4. **ARIA Attributes**: Container uses `role="article"` with aria-label containing post title

## Testing Checklist

- [ ] Block registers without errors
- [ ] Post search works with autocomplete
- [ ] Context passes to nested core blocks
- [ ] Featured Image displays embedded post image
- [ ] Post Title displays embedded post title
- [ ] Post Excerpt displays embedded post excerpt
- [ ] Admin notices show for missing posts
- [ ] Unpublished posts hidden on frontend
- [ ] ARIA roles present and correct
- [ ] Block works with full-site editing

## Deployment

This plugin is ready for:
- Bedrock WordPress installations via Composer
- Traditional WordPress installations
- Full-site editing (FSE) sites
- Block pattern libraries

No additional configuration needed beyond standard WordPress plugin activation.
