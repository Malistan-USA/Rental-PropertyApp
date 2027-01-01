
import * as z from 'zod';
import { ZodSchema } from 'zod';

export const profileSchema = z.object({
    firstName: z.string().min(2, {
        message: 'first name must be at least 2 characters',
    }),
    lastName: z.string().min(2, {
        message: 'last name must be at least 2 characters',
    }),
    username: z.string().min(2, {
        message: 'username must be at least 2 characters',
    })
});

export const imageSchema = z.object({
    image: validateFile(),
});

function validateFile() {
    const maxUploadSize = 5 * 1024 * 1024;

    return z
        .instanceof(File)
        .refine(
            (file) => file.size <= maxUploadSize,
            'File size must be less than 5MB'
        )
        .refine(
            (file) => file.type.startsWith('image/'),
            'File must be an image'
        );
}

export function validateWithZodSchema<T>(
    schema: ZodSchema<T>,
    data: unknown
): T {
    const result = schema.safeParse(data);
    if (!result.success) {
        const errors = result.error.errors.map((error) => `${error.path.join('.')}: ${error.message}`);
        throw new Error(errors.join(', '))
    }

    return result.data;
}

//Property Schem validation

export const propertySchema = z.object({
    name: z
        .string()
        .min(2, { message: 'name must be at least 2 characters' })
        .max(100, { message: 'name must be at most 100 characters' }),
    tagline: z
        .string()
        .min(2, { message: 'tagline must be at least 2 characters' })
        .max(100, { message: 'tagline must be at most 100 characters' }),
    price: z.coerce.number().int().min(0, { message: 'price cannot be negative' }),
    category: z.string(),
    description: z.string().refine(
        (description) => {
            const wordCount = description.trim().split(/\s+/).length;
            return wordCount >= 10 && wordCount <= 1000;
        },
        { message: 'description must be between 10 and 1000 words' }
    ),
    country: z.string(),
    guests: z.coerce.number().int().min(0, { message: 'guests cannot be negative' }),
    bedrooms: z.coerce.number().int().min(0, { message: 'bedrooms cannot be negative' }),
    beds: z.coerce.number().int().min(0, { message: 'beds cannot be negative' }),
    baths: z.coerce.number().int().min(0, { message: 'baths cannot be negative' }),
    amenities: z.string(),
});


export const createReviewSchema = z.object({
    propertyId: z.string(),
    rating: z.coerce.number().int().min(1).max(5),
    comment: z
        .string()
        .min(10, { message: 'comment must be at least 10 characters' })
        .max(1000, { message: 'comment must be at most 1000 characters' }),
});


const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'invalid date' });

export const createBookingSchema = z.object({
    propertyId: z.string(),
    checkIn: dateString,
    checkOut: dateString
})