'use server';

import {
    imageSchema,
    profileSchema,
    validateWithZodSchema,
    propertySchema,
    createReviewSchema
} from "./schemas";
import db from './db';
import { clerkClient, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from 'next/navigation';
import { uploadImage } from './supabase';
import { render } from "react-dom";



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
            profile: { select: { firstName: true, profileImage: true } }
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