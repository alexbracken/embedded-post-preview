/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	InnerBlocks,
	useBlockProps,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import { PanelBody, Placeholder, Button } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';

/**
 * Internal dependencies
 */
import PostSelector from './post-selector';
import './editor.css';

/**
 * The edit component for the Embedded Post Preview block
 *
 * @param {Object}   props                   - Block props
 * @param {Object}   props.attributes        - Block attributes
 * @param {number}   props.attributes.postId - The ID of the post to embed
 * @param {Function} props.setAttributes     - Function to update attributes
 * @param {string}   props.clientId          - Block client ID
 *
 * @return {JSX.Element} The edit component
 */
export default function Edit( { attributes, setAttributes, clientId } ) {
	const { postId } = attributes;
	const [ selectedPost, setSelectedPost ] = useState( null );

	// Fetch the selected post data
	useSelect(
		( select ) => {
			if ( postId ) {
				apiFetch( { path: `/wp/v2/posts/${ postId }` } )
					.then( ( post ) => {
						setSelectedPost( post );
					} )
					.catch( () => {
						setSelectedPost( null );
					} );
			}
		},
		[ postId ]
	);

	const blockProps = useBlockProps();
	const isSelected = useSelect(
		( select ) =>
			select( blockEditorStore ).hasSelectedInnerBlock( clientId, true ),
		[ clientId ]
	);

	// Show placeholder if no post is selected
	if ( ! postId ) {
		return (
			<div { ...blockProps }>
				<Placeholder
					icon="link"
					label={ __(
						'Embedded Post Preview',
						'embed-post-preview'
					) }
				>
					<PostSelector
						onSelectPost={ ( post ) => {
							setAttributes( { postId: post.id } );
							setSelectedPost( post );
						} }
					/>
				</Placeholder>
			</div>
		);
	}

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Embedded Post', 'embed-post-preview' ) }
					initialOpen={ true }
				>
					<div style={ { marginBottom: '12px' } }>
						{ selectedPost && (
							<>
								<p>
									<strong>
										{ __( 'Post:', 'embed-post-preview' ) }
									</strong>
									<br />
									{ selectedPost.title?.rendered ||
										selectedPost.title }
								</p>
								<p
									style={ {
										fontSize: '12px',
										color: '#666',
									} }
								>
									ID: { postId }
								</p>
							</>
						) }
					</div>
					<PostSelector
						onSelectPost={ ( post ) => {
							setAttributes( { postId: post.id } );
							setSelectedPost( post );
						} }
					/>
					<Button
						isDestructive
						variant="secondary"
						onClick={ () => {
							setAttributes( { postId: 0 } );
							setSelectedPost( null );
						} }
						style={ { marginTop: '12px', width: '100%' } }
					>
						{ __( 'Clear Selection', 'embed-post-preview' ) }
					</Button>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ isSelected && (
					<div
						style={ {
							border: '2px dashed #ccc',
							borderRadius: '4px',
							padding: '12px',
							backgroundColor: '#f9f9f9',
							marginBottom: '12px',
						} }
					>
						<p
							style={ {
								margin: '0 0 8px 0',
								fontSize: '12px',
								fontWeight: 'bold',
								color: '#666',
								textTransform: 'uppercase',
							} }
						>
							{ __(
								'Embedded Post Preview',
								'embed-post-preview'
							) }
						</p>
						{ selectedPost && (
							<p style={ { margin: '0', fontSize: '14px' } }>
								{ selectedPost.title?.rendered ||
									selectedPost.title }
							</p>
						) }
					</div>
				) }
				<InnerBlocks
					allowedBlocks={ undefined }
					template={ [] }
					templateLock={ false }
				/>
			</div>
		</>
	);
}
