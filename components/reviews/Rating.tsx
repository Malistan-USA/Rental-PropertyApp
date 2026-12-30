import { FaRegStar, FaStar } from 'react-icons/fa';

function Rating({ rating }: { rating: number }) {
    return (
        <div className='flex items-center gap-x-1'>
            {[1, 2, 3, 4, 5].map((star) =>
                star <= rating ? (
                    <FaStar key={star} className='w-3 h-3 text-primary' />
                ) : (
                    <FaRegStar key={star} className='w-3 h-3 text-gray-400' />
                )
            )}
        </div>
    );
}

export default Rating;