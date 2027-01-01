'use client';

import { useState } from 'react';
import { type DateRange } from 'react-day-picker';
import BookingCalendar from './BookingCalendar';
import BookingContainer from './BookingContainer';
import { type Booking } from '@/utils/types';

type BookingWrapperProps = {
    propertyId: string;
    price: number;
    bookings: Booking[];
};

function BookingWrapper({ propertyId, price, bookings }: BookingWrapperProps) {
    const [range, setRange] = useState<DateRange | undefined>();

    return (
        <>
            <BookingCalendar bookings={bookings} range={range} setRange={setRange} />
            <BookingContainer propertyId={propertyId} price={price} range={range} />
        </>
    );
}

export default BookingWrapper;