/**
 * WordPress dependencies
 */
import { registerBlockType } from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import metadata from '../blocks/block.json';
import Edit from '../blocks/edit';
import save from '../blocks/save';

/**
 * Register the block
 */
registerBlockType( metadata.name, {
  ...metadata,
  edit: Edit,
  save,
} );
