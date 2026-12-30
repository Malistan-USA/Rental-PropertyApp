
import { FiCheck } from 'react-icons/fi';
import { type Amenity } from '@/utils/amenities';
import Title from './Title';

function Amenities({ amenities }: { amenities: string }) {

    const amenitiesList: Amenity[] = JSON.parse(amenities);
    const selected = amenitiesList.filter(amenity => amenity.selected);

    if (selected.length === 0) return null;

    return (
        <div className='mt-4'>
            <Title text='What this place offers' />
            <div className='grid md:grid-cols-2 gap-x-4'>
                {selected.map((amenity) => (
                    <div key={amenity.name} className='flex items-center gap-x-4 mb-2'>
                        <FiCheck className='h-5 w-5 text-primary' />
                        <span className='font-light text-sm capitalize'>{amenity.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Amenities;