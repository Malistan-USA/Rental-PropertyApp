
import { formatQuantity } from "@/utils/format";

type PropertyDetailsProps = {
    details: {
        bedrooms: number;
        baths: number;
        guests: number;
        beds: number
    }
}

function PropertyDetails({ details }: PropertyDetailsProps) {

    const { bedrooms, baths, guests, beds } = details;

    return (
        <p className="font-light mt-2">
            {formatQuantity(bedrooms, 'bedroom')} &middot; {formatQuantity(baths, 'bath')} &middot;{' '}
            {formatQuantity(guests, 'guest')} &middot; {formatQuantity(beds, 'bed')}
        </p>
    )
}

export default PropertyDetails;