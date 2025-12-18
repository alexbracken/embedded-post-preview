## Embedded Post Preview - Quick Reference

### 🎯 One-Liner Setup
```bash
cd /Users/alexbracken/Development/embedded-post-preview && npm install && npm run build
```

### 📦 Installation (Bedrock)
```bash
composer require alexbracken/embed-post-preview
```

### 📦 Installation (Traditional WordPress)
Copy folder to `wp-content/plugins/` and activate

### ⚙️ Development Commands
```bash
npm run dev       # Watch & rebuild
npm run build     # Production build
npm run lint      # Check code
npm run format    # Auto-format
```

### 🔑 Key Files
- **Plugin Entry**: `embed-post-preview.php`
- **Block Setup**: `blocks/block.json`
- **Editor UI**: `blocks/edit.js`
- **Backend Logic**: `src/Block_Renderer.php`
- **Built Assets**: `build/index.js` (3.7 KB)

### 🧠 How It Works (30-second version)
1. User adds block and selects post #42
2. User adds nested blocks (Title, Image, etc.)
3. On render: Block_Renderer hooks into `render_block_data` filter
4. Filter injects post #42 context into all nested blocks
5. Nested blocks render post #42 data automatically
6. No core block modifications needed

### ✅ Quick Tests
- [ ] Block appears in editor
- [ ] Search finds posts
- [ ] Featured Image shows embedded post image
- [ ] Post Title shows embedded post title
- [ ] Frontend hides unpublished posts
- [ ] Admin sees notices for invalid posts

### 📍 Where Things Happen
- **Post selection UI**: `blocks/edit.js` + `blocks/post-selector.js`
- **Context injection**: `src/Block_Renderer.php` line ~70 (filter_block_context)
- **Backend validation**: `src/Block_Renderer.php` line ~19 (render method)
- **Block registration**: `src/Plugin.php` line ~50 (register_block)

### 🐛 Quick Debug
```bash
# Check PHP syntax
php -l embed-post-preview.php src/*.php

# Check build status
ls -lh build/

# Clear cache and rebuild
rm -rf build/ && npm run build

# Check if REST API works
curl http://yoursite.local/wp-json/wp/v2/posts?search=test
```

### 🚀 Deploy
```bash
# 1. Production build
npm run build

# 2. Copy to WordPress plugins (Composer does this automatically)
cp -r . /path/to/wordpress/wp-content/plugins/embed-post-preview

# 3. Activate in WordPress Admin
# Done!
```

### 📚 Documentation Files
- `README.md` - User guide & features
- `DEVELOPMENT.md` - Architecture & troubleshooting  
- `INSTALLATION.md` - Detailed setup & testing
- `.github/copilot-instructions.md` - Dev checklist

### 💡 Pro Tips
- Use `npm run dev` while developing to auto-rebuild
- Test with WordPress core blocks (Featured Image, Post Title, Excerpt)
- The block works with any publicly queryable post type
- Styles can be customized per theme via `.wp-block-alexbracken-embed-post-preview` class
- Block context is only injected during render (no permanent state)

### 🔗 REST Endpoints Used
- `GET /wp/v2/posts` - Search posts (10 results, search parameter)
- `GET /wp/v2/posts/{id}` - Get single post data

### ⚠️ Requirements
- WordPress 6.4+
- PHP 8.0+
- Block Editor (Gutenberg)
- REST API enabled

### 🎯 About Context Override
This is the magic ✨:

```php
// In Block_Renderer::filter_block_context()
$parsed_block['attrs']['context']['postId'] = $embedded_post_id;
```

This one line makes every nested block use the embedded post instead of the current page. Works via the `render_block_data` filter that WordPress provides.

---

**Ready to deploy! 🚀**
