'use client';

import { useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import { type DateRange } from "react-day-picker";
import { Calendar } from "../ui/calendar";

function BookingCalendar() {
    const [range, setRange] = useState<DateRange | undefined>();
    const nights = range?.from && range?.to ? differenceInCalendarDays(range.to, range.from) : 0;

    return (
        <div>
            <Calendar
                mode="range"
                selected={range}
                onSelect={setRange}
                disabled={{ before: new Date() }}
                className="rounded-md border"
            />
            <p className="mt-4 text-center text-sm text-muted-foreground">
                {nights > 0 ? `Nights selected: ${nights}` : 'select your dates'}
            </p>
        </div>
    )
};


export default BookingCalendar;