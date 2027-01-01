'use server';

import {
    imageSchema,
    profileSchema,
    validateWithZodSchema,
    propertySchema,
    createReviewSchema,
    createBookingSchema
} from "./schemas";
import db from './db';
import { clerkClient, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from 'next/navigation';
import { uploadImage } from './supabase';
import { calculateTotals } from './calculateTotals';
import { toUtcDate } from './calendar';




const getAuthUser = async () => {
    const user = await currentUser();
    if (!user) {
        throw new Error('You must be logged in to access this route');
    }

    if (!user.privateMetadata.hasProfile) redirect('/profile/create');

    return user;
}


const renderError = (error: unknown): { message: string } => {
    console.log(error);
    return {
        message: error instanceof Error ? error.message : 'An error occurred'
    }
};

export const createProfileAction = async (prevState: any, formData: FormData) => {
    try {
        const user = await currentUser();
        if (!user) throw new Error('Please login to create a profile');
        const rawData = Object.fromEntries(formData);
        const validatedFields = validateWithZodSchema(profileSchema, rawData);

        await db.profile.create({
            data: {
                clerkId: user.id,
                email: user.emailAddresses[0].emailAddress,
                profileImage: user.imageUrl ?? '',
                ...validatedFields
            }
        });

        const client = await clerkClient();
        await client.users.updateUserMetadata(user.id, {
            privateMetadata: { hasProfile: true }
        })
    } catch (error) {

        return renderError(error)

    }

    redirect('/')
}

export const fetchProfileImage = async () => {
    const user = await currentUser();
    if (!user) return null;
    const profile = await db.profile.findUnique({
        where: { clerkId: user.id },
        select: { profileImage: true }
    })

    return profile?.profileImage;
};

export const fetchProfile = async () => {
    const user = await currentUser();
    if (!user) return null;
    const profile = await db.profile.findUnique({
        where: { clerkId: user.id }
    });

    if (!profile) redirect('/profile/create');
    return profile
}


export const updateProfileAction = async (
    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        const rawData = Object.fromEntries(formData);
        const validatedFields = validateWithZodSchema(profileSchema, rawData);
        await db.profile.update({
            where: { clerkId: user.id },
            data: validatedFields,
        });

        revalidatePath('/profile');
        return { message: 'Profile updated successfully' }
    } catch (error) {
        return renderError(error);
    }
};

export const updateProfileImageAction = async (

    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        const image = formData.get('image') as File;
        const validated = validateWithZodSchema(imageSchema, { image });

        const fullPath = await uploadImage(validated.image);

        await db.profile.update({
            where: { clerkId: user.id },
            data: { profileImage: fullPath }
        });

        revalidatePath('/profile')

        return { message: 'Profile Image updated successfully' };

    } catch (error) {
        return renderError(error)
    }
}


export const createPropertyAction = async (
    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        const rawData = Object.fromEntries(formData);
        const image = formData.get('image') as File;

        const validatedFields = validateWithZodSchema(propertySchema, rawData);
        const validatedImage = validateWithZodSchema(imageSchema, { image });

        const fullPath = await uploadImage(validatedImage.image);

        await db.property.create({
            data: {
                ...validatedFields,
                image: fullPath,
                profileId: user.id,
            },
        });

    } catch (error) {
        return renderError(error);
    }

    redirect('/');
};


export const fetchProperties = async ({
    search = '',
    category,
}: {
    search?: string;
    category?: string;
}) => {

    return db.property.findMany({
        where: {
            category,
            OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { tagline: { contains: search, mode: 'insensitive' } }
            ],
        },
        select: {
            id: true,
            name: true,
            tagline: true,
            country: true,
            image: true,
            price: true
        },

        orderBy: { createdAt: 'desc' }
    })
}

export const fetchFavoriteId = async ({ propertyId }: { propertyId: string }) => {
    const user = await getAuthUser();
    if (!user.id) return null;
    const userId = user.id;
    const favorite = await db.favorite.findFirst({
        where: { propertyId, profileId: userId },
        select: { id: true },
    });

    return favorite?.id ?? null;

}

export const toggleFavoriteAction = async (
    data: { propertyId: string; favoriteId: string | null; pathname: string },
    prevState: any
): Promise<{ message: string }> => {
    const user = await getAuthUser();
    const { propertyId, favoriteId, pathname } = data;

    try {
        if (favoriteId) {
            await db.favorite.deleteMany({
                where: { id: favoriteId, profileId: user.id },
            });
        } else {
            await db.favorite.create({
                data: { propertyId, profileId: user.id },
            });
        }

        revalidatePath(pathname);
        return { message: favoriteId ? 'Removed from favorites' : 'Added to favorites' };
    } catch (error) {
        return renderError(error);
    }
};


export const fetchFavorites = async () => {

    const user = await getAuthUser();

    const favorites = await db.favorite.findMany({
        where: { profileId: user.id },
        select: {
            property: {
                select: {
                    id: true,
                    name: true,
                    tagline: true,
                    country: true,
                    image: true,
                    price: true
                }
            }
        },
        orderBy: { createdAt: 'desc' }
    });

    return favorites.map(favorite => favorite.property)
};

export const fetchPropertyDetails = async (id: string) => {

    return db.property.findUnique({
        where: { id },
        include: {
            profile: { select: { firstName: true, profileImage: true } },
            bookings: {
                where: { checkOut: { gte: new Date() } },
                select: { checkIn: true, checkOut: true }
            }
        }
    })
}

export const canReviewProperty = async (propertyId: string) => {
    const user = await currentUser();
    if (!user) return false;

    const property = await db.property.findUnique({
        where: { id: propertyId },
        select: {
            profileId: true,
            reviews: { where: { profileId: user.id }, select: { id: true } },
        },
    });
    if (!property) return false;

    return property.profileId !== user.id && property.reviews.length === 0;
};

export const createReviewAction = async (
    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        const rawData = Object.fromEntries(formData);
        const validatedFields = validateWithZodSchema(createReviewSchema, rawData);

        const canReview = await canReviewProperty(validatedFields.propertyId);
        if (!canReview) throw new Error('You cannot review this property');

        await db.review.create({
            data: { ...validatedFields, profileId: user.id },
        });

        revalidatePath(`/properties/${validatedFields.propertyId}`);
        return { message: 'Review submitted successfully' };
    } catch (error) {
        return renderError(error);
    }
};

export const fetchPropertyReviews = async (propertyId: string) => {
    return db.review.findMany({
        where: { propertyId },
        select: {
            id: true,
            rating: true,
            comment: true,
            profile: { select: { firstName: true, profileImage: true } },
        },
        orderBy: { createdAt: 'desc' },
    });
};

export const fetchPropertyRating = async (propertyId: string) => {
    const result = await db.review.aggregate({
        where: { propertyId },
        _avg: { rating: true },
        _count: true,
    });

    return {
        rating: result._avg.rating?.toFixed(1) ?? '0',
        count: result._count,
    };
};

export const fetchUserReviews = async () => {
    const user = await getAuthUser();

    return db.review.findMany({
        where: { profileId: user.id },
        select: {
            id: true,
            rating: true,
            comment: true,
            property: { select: { name: true, image: true } },
        },
        orderBy: { createdAt: 'desc' },
    });
};

export const deleteReviewAction = async (
    data: { reviewId: string },
    prevState: any
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        await db.review.deleteMany({
            where: { id: data.reviewId, profileId: user.id },
        });

        revalidatePath('/reviews');
        return { message: 'Review deleted successfully' };
    } catch (error) {
        return renderError(error);
    }
};


export const createBookingAction = async (
    data: { propertyId: string; checkIn: string; checkOut: string },
    prevState: any
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        const validated = validateWithZodSchema(createBookingSchema, data);
        const { propertyId } = validated;
        const checkIn = toUtcDate(validated.checkIn);
        const checkOut = toUtcDate(validated.checkOut);

        const oneDay = 24 * 60 * 60 * 1000;
        const totalNights = (checkOut.getTime() - checkIn.getTime()) / oneDay;
        if (!(totalNights > 0)) throw new Error('Check out must be after check in');

        // two days of slack, because "today" depends on the time zone
        if (checkIn.getTime() < Date.now() - 2 * oneDay) {
            throw new Error('Check in cannot be in the past');
        }

        const property = await db.property.findUnique({
            where: { id: propertyId },
            select: { price: true },
        });
        if (!property) throw new Error('Property not found');

        const overlapping = await db.booking.findFirst({
            where: {
                propertyId,
                checkIn: { lt: checkOut },
                checkOut: { gt: checkIn },
            },
            select: { id: true },
        });
        if (overlapping) throw new Error('Some of these dates are already booked');

        const { orderTotal } = calculateTotals({ totalNights, price: property.price });

        await db.booking.create({
            data: {
                checkIn,
                checkOut,
                totalNights,
                orderTotal,
                propertyId,
                profileId: user.id,
            },
        });
    } catch (error) {
        return renderError(error);
    }

    redirect('/bookings');
};


export const fetchBookings = async () => {
    const user = await getAuthUser();

    return db.booking.findMany({
        where: { profileId: user.id },
        include: {
            property: { select: { id: true, name: true, country: true } },
        },
        orderBy: { checkIn: 'desc' },
    });
};


export const deleteBookingAction = async (
    data: { bookingId: string },
    prevState: any
): Promise<{ message: string }> => {
    const user = await getAuthUser();

    try {
        await db.booking.deleteMany({
            where: { id: data.bookingId, profileId: user.id },
        });

        revalidatePath('/bookings');
        return { message: 'Booking deleted successfully' };
    } catch (error) {
        return renderError(error);
    }
};

export const fetchRentals = async () => {

    const user = await getAuthUser();

    const rentals = await db.property.findMany({
        where: { profileId: user.id },
        select: {
            id: true,
            name: true,
            price: true,
            bookings: { select: { totalNights: true, orderTotal: true } }
        },
        orderBy: { createdAt: 'desc' }
    });

    return rentals.map(({ bookings, ...rental }) => ({
        ...rental,
        totalNights: bookings.reduce((sum, booking) => sum + booking.totalNights, 0),
        totalIncome: bookings.reduce((sum, booking) => sum + booking.orderTotal, 0)
    }))
}

export const fetchRentalDetails = async (propertyId: string) => {

    const user = await getAuthUser();

    return db.property.findFirst({
        where: { id: propertyId, profileId: user.id }
    })
};

export const updatePropertyAction = async (
    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {
    const user = await getAuthUser();
    const propertyId = String(formData.get('id'));

    try {
        const rawData = Object.fromEntries(formData);
        const cleanData = validateWithZodSchema(propertySchema, rawData);

        const result = await db.property.updateMany({
            where: { id: propertyId, profileId: user.id },
            data: cleanData
        });

        if (result.count === 0) throw new Error('Rental not found');


    } catch (error) {

        return renderError(error)
    }

    revalidatePath('/rentals');
    redirect('/rentals')
}

export const updatePropertyImageAction = async (
    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {

    const user = await getAuthUser();

    const propertyId = String(formData.get('id'));

    try {

        const rental = await fetchRentalDetails(propertyId);
        if (!rental) throw new Error('Rental not found');

        const image = formData.get('image') as File;
        const cleanImage = validateWithZodSchema(imageSchema, { image });

        const fullPath = await uploadImage(cleanImage.image);

        await db.property.updateMany({
            where: { id: propertyId, profileId: user.id },
            data: { image: fullPath },
        });

        revalidatePath(`/rentals/${propertyId}/edit`);
        return { message: 'Image updated successfully' };

    } catch (error) {
        return renderError(error)
    }
}

export const deleteRentalAction = async (
    data: { propertyId: string },
    prevState: any
): Promise<{ message: string }> => {
    const user = await getAuthUser();
    const { propertyId } = data;

    try {
        const upcomingBooking = await db.booking.findFirst({
            where: {
                propertyId,
                property: { profileId: user.id },
                checkOut: { gte: new Date() }
            },

            select: { id: true }
        });

        if (upcomingBooking) throw new Error('This rental has upcoming bookings');

        await db.property.deleteMany({
            where: { id: propertyId, profileId: user.id }
        });

        revalidatePath('/rentals');
        return { message: 'Rental deleted successfully' };

    } catch (error) {

        return renderError(error)
    }
}

export const fetchReservations = async () => {
    const user = await getAuthUser();

    return db.booking.findMany({
        where: { property: { profileId: user.id } },
        include: {
            property: { select: { id: true, name: true, country: true } },
            profile: { select: { firstName: true, lastName: true } }
        },

        orderBy: { checkIn: 'desc' }
    })
}

export const fetchReservationsStats = async () => {
    const user = await getAuthUser();
    const [properties, totals] = await Promise.all([
        db.property.count({ where: { profileId: user.id } }),
        db.booking.aggregate({
            where: { property: { profileId: user.id } },
            _sum: { totalNights: true, orderTotal: true }
        })
    ]);

    return {
        properties,
        nights: totals._sum.totalNights ?? 0,
        amount: totals._sum.orderTotal ?? 0
    }
}