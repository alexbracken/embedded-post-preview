# Embedded Post Preview

A WordPress block for embedding post previews. Use nested blocks to display any post's content with context override.

## Requirements

- WordPress 6.4+
- PHP 8.0+

## Installation

### Composer

```bash
composer require alexbracken/embed-post-preview
```

### Manual

1. Download to `/wp-content/plugins/embed-post-preview/`
2. Activate in WordPress admin

## Usage

1. Add the "Embedded Post Preview" block
2. Search for and select a post
3. Add nested blocks inside (Featured Image, Title, Excerpt, etc.)
4. Nested blocks render the embedded post's data

## Development

```bash
npm install
npm run dev      # watch mode
npm run build    # production
npm run lint
npm run format
```

## How It Works

Uses `render_block_data` hook to override the `postId` context for nested blocks, making them render the embedded post instead of the current page.

See `src/Block_Renderer.php` for implementation details.

## License

MIT
