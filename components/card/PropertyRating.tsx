import { FaStar } from 'react-icons/fa';
import { fetchPropertyRating } from '@/utils/actions';

type PropertyRatingProps = {
    propertyId: string;
    inPage?: boolean;
};

async function PropertyRating({ propertyId, inPage = false }: PropertyRatingProps) {
    const { rating, count } = await fetchPropertyRating(propertyId);
    if (count === 0) return null;

    const label = count === 1 ? 'review' : 'reviews';

    return (
        <span className={`flex gap-1 items-center ${inPage ? 'text-base' : 'text-xs'}`}>
            <FaStar className='w-3 h-3' />
            {rating} ({count}){inPage && ` ${label}`}
        </span>
    );
}

export default PropertyRating;