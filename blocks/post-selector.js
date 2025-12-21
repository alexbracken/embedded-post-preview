/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { SearchControl, Button, Spinner } from '@wordpress/components';
import { useState, useEffect } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

/**
 * Post selector component with search functionality
 *
 * @param {Object} props - Component props
 * @param {Function} props.onSelectPost - Callback when a post is selected
 *
 * @returns {JSX.Element} The post selector component
 */
export default function PostSelector( { onSelectPost } ) {
	const [ searchValue, setSearchValue ] = useState( '' );
	const [ isLoading, setIsLoading ] = useState( false );
	const [ results, setResults ] = useState( [] );

	// Fetch posts based on search value
	useEffect( () => {
		const fetchPosts = async () => {
			if ( searchValue.length < 1 ) {
				setResults( [] );
				return;
			}

			setIsLoading( true );

			try {
				const response = await apiFetch( {
					path: addQueryArgs( '/wp/v2/posts', {
						search: searchValue,
						per_page: 10,
						_fields: 'id,title',
					} ),
				} );

				setResults( response );
			} catch ( error ) {
				console.error( 'Error fetching posts:', error );
				setResults( [] );
			} finally {
				setIsLoading( false );
			}
		};

		// Debounce the search
		const timer = setTimeout( fetchPosts, 300 );

		return () => clearTimeout( timer );
	}, [ searchValue ] );

	return (
		<div>
			<SearchControl
				value={ searchValue }
				onChange={ setSearchValue }
				placeholder={ __( 'Search posts...', 'embed-post-preview' ) }
				autocomplete="off"
			/>
			{ isLoading && <Spinner /> }
			{ searchValue.length > 0 && ! isLoading && results.length === 0 && (
				<p style={ { color: '#666', marginTop: '8px' } }>
					{ __( 'No posts found', 'embed-post-preview' ) }
				</p>
			) }
			{ searchValue.length === 0 && results.length === 0 && (
				<p
					style={ {
						color: '#999',
						marginTop: '8px',
						fontStyle: 'italic',
					} }
				>
					{ __(
						'Start typing to search for posts...',
						'embed-post-preview'
					) }
				</p>
			) }
			{ results.length > 0 && (
				<div
					style={ {
						marginTop: '12px',
						maxHeight: '300px',
						overflowY: 'auto',
					} }
				>
					{ results.map( ( post ) => (
						<Button
							key={ post.id }
							onClick={ () => {
								onSelectPost( post );
								setSearchValue( '' );
								setResults( [] );
							} }
							variant="secondary"
							style={ {
								display: 'block',
								width: '100%',
								marginBottom: '8px',
								textAlign: 'left',
							} }
						>
							{ post.title?.rendered ||
								post.title ||
								`Post #${ post.id }` }
						</Button>
					) ) }
				</div>
			) }
		</div>
	);
}
