import Link from 'next/link';
import CountryFlagAndName from '@/components/card/CountryFlagAndName';
import { IconButton } from '@/components/form/Buttons';
import FormContainer from '@/components/form/FormContainer';
import EmptyList from '@/components/home/EmptyList';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { deleteBookingAction, fetchBookings } from '@/utils/actions';
import { formatCurrency, formatDate } from '@/utils/format';

async function BookingsPage() {
    const bookings = await fetchBookings();
    if (bookings.length === 0) return <EmptyList heading='No bookings yet.' />;

    return (
        <div className='mt-16'>
            <h1 className='mb-4 font-semibold'>Total bookings: {bookings.length}</h1>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Property</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Nights</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Check In</TableHead>
                        <TableHead>Check Out</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {bookings.map((booking) => (
                        <TableRow key={booking.id}>
                            <TableCell>
                                <Link
                                    href={`/properties/${booking.property.id}`}
                                    className='underline text-muted-foreground'
                                >
                                    {booking.property.name}
                                </Link>
                            </TableCell>
                            <TableCell>
                                <CountryFlagAndName countryCode={booking.property.country} />
                            </TableCell>
                            <TableCell>{booking.totalNights}</TableCell>
                            <TableCell>{formatCurrency(booking.orderTotal)}</TableCell>
                            <TableCell>{formatDate(booking.checkIn)}</TableCell>
                            <TableCell>{formatDate(booking.checkOut)}</TableCell>
                            <TableCell>
                                <FormContainer
                                    action={deleteBookingAction.bind(null, { bookingId: booking.id })}
                                >
                                    <IconButton actionType='delete' />
                                </FormContainer>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default BookingsPage;