# Embedded Post Preview

A WordPress block for embedding post previews with full-site editing support. This block allows you to display any post's content using nested core blocks with context override, making it simple to create flexible post preview layouts.

## Features

- 🎯 **Context Override**: Nested blocks automatically use the embedded post's context instead of the current post
- 🔗 **Post Search**: Built-in post selection with search functionality
- 🏗️ **Flexible Layout**: Use any WordPress core blocks to build your preview layout
- 🎨 **No Hardcoded Styles**: Styling is handled by blocks and theme
- ♿ **Accessible**: Proper ARIA roles and semantic HTML
- 📱 **Responsive**: Works with full-site editing and block patterns
- ✅ **Native**: Uses WordPress core APIs and functions
- 🔒 **Safe**: Only displays published posts from publicly queryable post types

## Requirements

- WordPress 6.4+
- PHP 8.0+

## Installation

### Via Composer (Recommended for Bedrock)

Add to your `composer.json`:

```json
{
  "repositories": [
    {
      "type": "vcs",
      "url": "https://github.com/alexbracken/embed-post-preview"
    }
  ],
  "require": {
    "alexbracken/embed-post-preview": "*"
  }
}
```

Then run:

```bash
composer require alexbracken/embed-post-preview
```

### Manual Installation

1. Download the plugin
2. Extract to `/wp-content/plugins/embed-post-preview/`
3. Activate in WordPress admin

## Development

### Setup

```bash
# Install dependencies
npm install
composer install
```

### Build

```bash
# Development build with watch
npm run dev

# Production build
npm run build
```

### Linting

```bash
npm run lint
npm run format
```

## Usage

1. Add the "Embedded Post Preview" block to any post or page
2. Search for and select a post to embed
3. Add any WordPress core blocks inside the container
4. Those blocks will automatically use the embedded post's context

### Example

1. Create a new page
2. Add the "Embedded Post Preview" block
3. Search for and select a blog post
4. Inside the container, add:
   - Featured Image block
   - Post Title block
   - Post Excerpt block
   - Read More link block
5. Publish the page

The preview will display the selected post's featured image, title, excerpt, and link without any manual context configuration.

## How It Works

### Context Passing Mechanism

The block uses WordPress's filter hooks to override the `postId` context for all nested blocks:

1. When the "Embedded Post Preview" block renders, it sets a temporary embedded post ID
2. A filter hook (`render_block_data`) intercepts all nested block rendering
3. The filter adds the embedded post ID to each nested block's context
4. Core blocks (like Featured Image, Post Title) use this context instead of the global post
5. After rendering, the temporary context is cleared

This approach ensures:
- ✅ No core block modifications needed
- ✅ Fully compatible with all WordPress core blocks
- ✅ Clean separation of concerns
- ✅ Minimal performance impact

## Block Attributes

### `postId` (number)

The ID of the post to embed. Defaults to `0` (no post selected).

## Context Provided

The block provides the following context to nested blocks:

- `postId`: The ID of the embedded post
- `embedPostId`: Alias for `postId`

## Error Handling

### Backend (Editor)

- ℹ️ **No post selected**: Shows an informational notice
- ⚠️ **Post deleted**: Shows a warning notice
- ⚠️ **Post unpublished**: Shows a warning notice with the post status
- ⚠️ **Not publicly queryable**: Shows a warning notice

### Frontend

- Non-published posts are hidden from view
- Deleted or non-public posts don't display
- No errors are shown to website visitors

## Accessibility

- Uses `role="article"` for semantic meaning
- Includes `aria-label` with the embedded post's title
- Follows WordPress accessibility guidelines
- Compatible with screen readers

## Styling

The block wraps content in:

```html
<div class="wp-block-alexbracken-embed-post-preview" role="article" aria-label="Preview of: Post Title">
  <!-- Nested blocks render here -->
</div>
```

You can style this container in your theme's stylesheet:

```css
.wp-block-alexbracken-embed-post-preview {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 4px;
}
```

## License

MIT License - See LICENSE file for details

## Support

For issues, feature requests, or contributions, please visit: https://github.com/alexbracken/embed-post-preview

## Changelog

### 1.0.0

- Initial release
- Full-site editing support
- Post search with autocomplete
- Context override for nested blocks
- Proper error handling and accessibility
