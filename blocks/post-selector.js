/**
 * WordPress dependencies
 */
import { SelectControl } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';

/**
 * Post selector component with search functionality
 *
 * @param {Object}   props              - Component props
 * @param {Function} props.onSelectPost - Callback when a post is selected
 *
 * @return {JSX.Element} The post selector component
 */
export default function PostSelector( { onSelectPost } ) {
	const posts = useSelect( ( select ) => {
		const { getEntityRecords } = select( coreStore );
		return (
			getEntityRecords( 'postType', 'post', {
				per_page: 100,
				_fields: [ 'id', 'title' ],
			} ) || []
		);
	}, [] );

	const options = [
		{ label: '-- Select a post --', value: 0 },
		...posts.map( ( post ) => ( {
			label: post.title?.rendered || post.title,
			value: post.id,
		} ) ),
	];

	return (
		<SelectControl
			label="Select Post"
			options={ options }
			onChange={ ( postId ) => {
				if ( postId ) {
					const selected = posts.find( ( p ) => p.id === postId );
					if ( selected ) {
						onSelectPost( selected );
					}
				}
			} }
		/>
	);
}
