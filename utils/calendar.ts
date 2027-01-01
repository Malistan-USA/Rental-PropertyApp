import { format } from 'date-fns';

// calendar day -> '2027-01-15'
export const toDateString = (date: Date) => format(date, 'yyyy-MM-dd');

// '2027-01-15' -> the date we save in the database
export const toUtcDate = (date: string) => new Date(`${date}T00:00:00.000Z`);

// database date -> the same day in the user's calendar
export const toLocalDay = (date: Date) =>
    new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());