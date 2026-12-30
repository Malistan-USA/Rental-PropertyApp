
import { fetchPropertyReviews } from "@/utils/actions";
import Title from "../properties/Title";
import ReviewCard from "./ReviewCard";


async function PropertyReviews({ propertyId }: { propertyId: string }) {

    const reviews = await fetchPropertyReviews(propertyId);
    if (reviews.length === 0) return null;

    return (
        <div className="mt-8">
            <Title text="Reviews" />
            <div className="grid md:grid-cols-2 gap-9 mt-4">
                {reviews.map(({ id, comment, rating, profile }) => (
                    <ReviewCard
                        key={id}
                        reviewInfo={{ comment, rating, name: profile.firstName, image: profile.profileImage }}
                    />
                ))}
            </div>
        </div>
    )
}

export default PropertyReviews;