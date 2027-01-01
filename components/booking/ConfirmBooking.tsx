'use client';

import { SignInButton, useAuth } from '@clerk/nextjs';
import { SubmitButton } from '../form/Buttons';
import FormContainer from '../form/FormContainer';
import { Button } from '../ui/button';
import { createBookingAction } from '@/utils/actions';
import { toDateString } from '@/utils/calendar';

type ConfirmBookingProps = {
    propertyId: string;
    checkIn: Date;
    checkOut: Date;
};

function ConfirmBooking({ propertyId, checkIn, checkOut }: ConfirmBookingProps) {
    const { userId } = useAuth();

    if (!userId) {
        return (
            <SignInButton mode='modal'>
                <Button type='button' className='w-full'>
                    Sign in to complete booking
                </Button>
            </SignInButton>
        );
    }

    const createBooking = createBookingAction.bind(null, {
        propertyId,
        checkIn: toDateString(checkIn),
        checkOut: toDateString(checkOut),
    });

    return (
        <FormContainer action={createBooking}>
            <SubmitButton text='reserve' className='w-full' />
        </FormContainer>
    );
}

export default ConfirmBooking;