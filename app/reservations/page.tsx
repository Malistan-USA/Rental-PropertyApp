import Link from 'next/link';
import CountryFlagAndName from '@/components/card/CountryFlagAndName';
import EmptyList from '@/components/home/EmptyList';
import Stats from '@/components/reservations/Stats';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { formatCurrency, formatDate } from '@/utils/format';
import { fetchReservations } from '@/utils/actions';



async function ReservationsPage() {
    const reservations = await fetchReservations()
    return (
        <>
            <Stats />
            {reservations.length === 0 ? (
                <EmptyList
                    heading='No reservations yet.'
                    message='Reservations for your rentals will show up here.'
                />
            ) : (
                <div className='mt-16'>
                    <h1 className='mb-4 font-semibold'>
                        Total reservations: {reservations.length}
                    </h1>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Property</TableHead>
                                <TableHead>Guest</TableHead>
                                <TableHead>Country</TableHead>
                                <TableHead>Nights</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Check In</TableHead>
                                <TableHead>Check Out</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reservations.map((reservation) => (
                                <TableRow key={reservation.id}>
                                    <TableCell>
                                        <Link
                                            href={`/properties/${reservation.property.id}`}
                                            className='underline text-muted-foreground'
                                        >
                                            {reservation.property.name}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        {reservation.profile.firstName} {reservation.profile.lastName}
                                    </TableCell>
                                    <TableCell>
                                        <CountryFlagAndName countryCode={reservation.property.country} />
                                    </TableCell>
                                    <TableCell>{reservation.totalNights}</TableCell>
                                    <TableCell>{formatCurrency(reservation.orderTotal)}</TableCell>
                                    <TableCell>{formatDate(reservation.checkIn)}</TableCell>
                                    <TableCell>{formatDate(reservation.checkOut)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </>
    );
}

export default ReservationsPage;