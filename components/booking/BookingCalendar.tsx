'use client';

import { subDays } from 'date-fns';
import { type DateRange } from 'react-day-picker';
import { Calendar } from '../ui/calendar';
import { useToast } from '../ui/use-toast';
import { toLocalDay } from '@/utils/calendar';
import { type Booking } from '@/utils/types';

type BookingCalendarProps = {
    bookings: Booking[];
    range: DateRange | undefined;
    setRange: (range: DateRange | undefined) => void;
}
function BookingCalendar({ bookings, range, setRange }: BookingCalendarProps) {

    const { toast } = useToast();

    const bookedPeriods = bookings.map(({ checkIn, checkOut }) => ({
        from: toLocalDay(checkIn),
        to: subDays(toLocalDay(checkOut), 1)
    }));

    const handleSelect = (newRange: DateRange | undefined) => {
        const from = newRange?.from;
        const to = newRange?.to;

        const hasBookedDates = from && to && bookedPeriods.some((period) => from <= period.to && to > period.from);

        if (hasBookedDates) {
            toast({ description: 'Some dates are booked. Please select again.' });
            setRange(undefined);
            return
        }

        setRange(newRange)
    };

    return (
        <Calendar
            mode='range'
            selected={range}
            onSelect={handleSelect}
            disabled={[{ before: new Date() }, ...bookedPeriods]}
            className='rounded-md border mb-4'
        />
    )

};


export default BookingCalendar;