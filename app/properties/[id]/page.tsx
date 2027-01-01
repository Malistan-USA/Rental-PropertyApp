import { redirect } from 'next/navigation';
import FavoriteToggleButton from '@/components/card/FavoriteToggleButton';
import Amenities from '@/components/properties/Amenities';
import BreadCrumbs from '@/components/properties/BreadCrumbs';
import Description from '@/components/properties/Description';
import ImageContainer from '@/components/properties/ImageContainer';
import PropertyDetails from '@/components/properties/PropertyDetails';
import UserInfo from '@/components/properties/UserInfo';
import { Separator } from '@/components/ui/separator';
import { canReviewProperty, fetchPropertyDetails } from '@/utils/actions';
import DynamicMap from '@/components/properties/DynamicMap';
import ShareButton from '@/components/properties/ShareButton';
import PropertyRating from '@/components/card/PropertyRating';
import SubmitReview from '@/components/reviews/SubmitReview';
import PropertyReviews from '@/components/reviews/PropertyReviews';
import BookingWrapper from '@/components/booking/BookingWrapper';

type PropertyDetailsPageProps = {
    params: Promise<{ id: string }>;
};

async function PropertyDetailsPage({ params }: PropertyDetailsPageProps) {
    const { id } = await params;
    const property = await fetchPropertyDetails(id);
    if (!property) redirect('/');

    const canReview = await canReviewProperty(property.id)

    const { bedrooms, baths, guests, beds } = property;

    return (
        <section>
            <BreadCrumbs name={property.name} />

            <header className='flex justify-between items-center mt-4'>
                <h1 className='text-4xl font-bold'>{property.tagline}</h1>
                <div className='flex items-center gap-x-4'>
                    {/* share button */}
                    <ShareButton propertyId={property.id} name={property.name} />
                    <FavoriteToggleButton propertyId={property.id} />
                </div>
            </header>

            <ImageContainer mainImage={property.image} name={property.name} />

            <section className='lg:grid lg:grid-cols-12 gap-x-12 mt-12'>
                <div className='lg:col-span-8'>
                    <div className='flex gap-x-4 items-center'>
                        <h2 className='text-xl font-bold'>{property.name}</h2>
                        <PropertyRating propertyId={property.id} inPage />
                    </div>
                    <PropertyDetails details={{ bedrooms, baths, guests, beds }} />
                    <UserInfo profile={property.profile} />
                    <Separator className='mt-4' />
                    <Description description={property.description} />
                    <Amenities amenities={property.amenities} />
                    {/* map */}
                    <DynamicMap countryCode={property.country} />
                </div>
                <div className='lg:col-span-4 flex flex-col items-center'>
                    <BookingWrapper
                        propertyId={property.id}
                        price={property.price}
                        bookings={property.bookings}
                    />
                </div>
            </section>
            {canReview && <SubmitReview propertyId={property.id} />}
            <PropertyReviews propertyId={property.id} />
        </section>
    );
}

export default PropertyDetailsPage;