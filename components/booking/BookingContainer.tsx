import { differenceInCalendarDays } from 'date-fns';
import { type DateRange } from 'react-day-picker';
import BookingForm from './BookingForm';
import ConfirmBooking from './ConfirmBooking';

type BookingContainerProps = {
    propertyId: string;
    price: number;
    range: DateRange | undefined;
};

function BookingContainer({ propertyId, price, range }: BookingContainerProps) {
    if (!range?.from || !range.to) return null;

    const totalNights = differenceInCalendarDays(range.to, range.from);
    if (totalNights < 1) return null;

    return (
        <div className='w-full'>
            <BookingForm totalNights={totalNights} price={price} />
            <ConfirmBooking propertyId={propertyId} checkIn={range.from} checkOut={range.to} />
        </div>
    );
}

export default BookingContainer;