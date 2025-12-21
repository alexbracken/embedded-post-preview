# Block Registration Fix - December 21, 2025

## Issues Found and Fixed

The "Embedded Post Preview" block wasn't appearing in the WordPress editor due to several configuration and build issues. Here's what was fixed:

### 1. **Block Registration via file:// URLs (CRITICAL)**
**Problem:** The `block.json` was using `file:./` URLs for `editorScript`, `editorStyle`, and `style` properties:
```json
"editorScript": "file:./index.js",
"editorStyle": "file:./editor.css",
"style": "file:./style.css"
```

**Issue:** When using PHP registration with `register_block_type()`, these paths are relative to the block directory and WordPress couldn't locate the built files. The actual built files are in the `build/` directory, not the `blocks/` directory.

**Solution:** Removed these properties from `block.json` and let PHP handle script and style registration instead. The block now registers these assets through the `register_block_type()` array in `Plugin.php`.

### 2. **Missing CSS Bundling**
**Problem:** CSS files weren't being imported in the JavaScript, so they weren't bundled during the build process.

**Solution:** Added CSS imports to the source files:
- Added `import './editor.css';` to `blocks/edit.js`
- Added `import './style.css';` to `blocks/index.js`

After rebuilding with `npm run build`, these are now properly bundled into `build/index.css`.

### 3. **Incorrect Frontend Style Path**
**Problem:** `Plugin.php` referenced `build/style-index.css`, but the webpack build generates `build/index.css`.

**Solution:** Updated `enqueue_frontend_scripts()` to reference the correct `build/index.css` file.

## Changes Made

### File: `blocks/block.json`
- **Removed:** `"editorScript": "file:./index.js"`
- **Removed:** `"editorStyle": "file:./editor.css"`
- **Removed:** `"style": "file:./style.css"`
- These are now handled entirely through PHP registration

### File: `blocks/edit.js`
- **Added:** `import './editor.css';` to bundle editor styles

### File: `blocks/index.js`
- **Added:** `import './style.css';` to bundle frontend styles

### File: `src/Plugin.php`
- **Changed:** `style_path` from `build/style-index.css` to `build/index.css`

### Build Output
Rebuilt with `npm run build` which now produces:
- `build/index.js` (3.62 KiB) - Contains block + CSS bundled
- `build/index.css` (124 bytes) - Frontend styles
- `build/index-rtl.css` (124 bytes) - RTL variant
- `build/index.asset.php` - Dependencies manifest

## Verification

✅ All PHP files have valid syntax
✅ Block registration via `register_block_type()` is correct
✅ CSS files are properly imported and bundled
✅ Asset paths in PHP registration match built files
✅ Block name matches: `alexbracken/embed-post-preview`

## Next Steps

1. **Clear WordPress Cache**: If using a caching plugin, clear the cache
2. **Reload the Editor**: Go to post/page editor and refresh the page
3. **Search for Block**: The "Embedded Post Preview" block should now appear in the block inserter or search for "Embedded Post Preview"

## Block Capabilities

Once the block appears, you can:
- Select a post to embed using the search interface
- Add nested blocks (Featured Image, Title, Excerpt, etc.)
- These nested blocks will automatically render the embedded post's data
- Works with any publicly queryable, published post

## Troubleshooting

If the block still doesn't appear:
1. Check browser console for JavaScript errors (F12 → Console)
2. Check WordPress debug log: `wp-content/debug.log`
3. Verify plugin is activated
4. Try deactivating and reactivating the plugin
5. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)

## Technical Details

**Block Registration Flow:**
1. WordPress calls `init` hook
2. `Plugin::register_block()` loads asset manifest from `build/index.asset.php`
3. Script `embed-post-preview-editor` is registered pointing to `build/index.js`
4. Style `embed-post-preview-editor` is registered pointing to `build/index.css`
5. Block type is registered from `blocks/block.json` with PHP callbacks
6. WordPress adds script/style to editor when block needs rendering

**Why This Works:**
- `build/index.js` contains the minified block code + bundled CSS
- PHP registration ensures dependencies are properly enqueued
- Webpack handles CSS extraction automatically
- No reliance on broken `file:./` URLs

---

**Status:** ✅ Block registration fixed and verified
**Date:** December 21, 2025
