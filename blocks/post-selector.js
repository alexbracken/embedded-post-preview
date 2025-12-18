/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	ComboboxControl,
	Spinner,
} from '@wordpress/components';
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
	const [ options, setOptions ] = useState( [] );
	const [ selectedValue, setSelectedValue ] = useState( '' );

	// Fetch posts based on search value
	useEffect( () => {
		const fetchPosts = async () => {
			if ( searchValue.length < 1 ) {
				setOptions( [] );
				return;
			}

			setIsLoading( true );

			try {
				const response = await apiFetch( {
					path: addQueryArgs( '/wp/v2/posts', {
						search: searchValue,
						per_page: 10,
						_fields: 'id,title,type',
					} ),
				} );

				const mappedOptions = response.map( ( post ) => ( {
					value: post.id.toString(),
					label: post.title?.rendered || post.title || `Post #${ post.id }`,
					post,
				} ) );

				setOptions( mappedOptions );
			} catch ( error ) {
				console.error( 'Error fetching posts:', error );
				setOptions( [] );
			} finally {
				setIsLoading( false );
			}
		};

		// Debounce the search
		const timer = setTimeout( fetchPosts, 300 );

		return () => clearTimeout( timer );
	}, [ searchValue ] );

	return (
		<ComboboxControl
			label={ __( 'Search Posts', 'embed-post-preview' ) }
			value={ selectedValue }
			onChange={ ( value ) => {
				setSelectedValue( value );

				// Find the selected post in options
				const selected = options.find(
					( option ) => option.value === value
				);
				if ( selected ) {
					onSelectPost( selected.post );
					setSearchValue( '' );
					setOptions( [] );
					setSelectedValue( '' );
				}
			} }
			onFilterValueChange={ setSearchValue }
			options={ options }
			isLoading={ isLoading }
			help={ __( 'Start typing to search for posts', 'embed-post-preview' ) }
		/>
	);
}
