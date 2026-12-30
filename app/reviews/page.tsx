import { IconButton } from "@/components/form/Buttons";
import FormContainer from "@/components/form/FormContainer";
import EmptyList from "@/components/home/EmptyList";
import Title from "@/components/properties/Title";
import ReviewCard from "@/components/reviews/ReviewCard";
import { deleteReviewAction, fetchUserReviews } from "@/utils/actions";


async function ReviewsPage() {
    const reviews = await fetchUserReviews();
    if (reviews.length === 0) return <EmptyList heading="No Reviews yet." />

    return (
        <>
            <Title text="Your Reviews" />
            <section className="grid md:grid-cols-2 gap-8 mt-4">
                {reviews.map(({ id, comment, rating, property }) => (
                    <ReviewCard
                        key={id}
                        reviewInfo={{
                            comment,
                            rating,
                            name: property.name,
                            image: property.image
                        }}
                    >
                        <FormContainer action={deleteReviewAction.bind(null, { reviewId: id })}>
                            <IconButton actionType="delete" />
                        </FormContainer>
                    </ReviewCard>
                ))}
            </section>
        </>
    )
}


export default ReviewsPage;