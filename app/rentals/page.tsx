import Link from "next/link";
import { LuSquarePen } from "react-icons/lu";
import EmptyList from "@/components/home/EmptyList";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import { formatCurrency } from "@/utils/format";
import { IconButton } from '@/components/form/Buttons';
import FormContainer from '@/components/form/FormContainer';
import { deleteRentalAction, fetchRentals } from '@/utils/actions';



async function RentalsPage() {

    const rentals = await fetchRentals();

    if (rentals.length === 0) {
        return <EmptyList heading="No rentals yet." message="Create your first rental." />
    }

    return (
        <div className="mt-16">
            <h1 className="mb-4 font-semibold">Active rentals: {rentals.length}</h1>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Property</TableHead>
                        <TableHead>Nightly Rate</TableHead>
                        <TableHead>Nights Booked</TableHead>
                        <TableHead>Total Income</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rentals.map((rental) => (
                        <TableRow key={rental.id}>
                            <TableCell>
                                <Link href={`/properties/${rental.id}`}
                                    className="underline text-muted-foreground">
                                    {rental.name}
                                </Link>
                            </TableCell>
                            <TableCell>{formatCurrency(rental.price)}</TableCell>
                            <TableCell>{formatCurrency(rental.totalNights)}</TableCell>
                            <TableCell>{formatCurrency(rental.totalIncome)}</TableCell>
                            <TableCell className="flex items-center gap-x-2">
                                <Button asChild variant='link' size='icon'>
                                    <Link href={`/rentals/${rental.id}/edit`} aria-label="edit">
                                        <LuSquarePen />
                                    </Link>
                                </Button>
                                <FormContainer action={deleteRentalAction.bind(null, { propertyId: rental.id })}>
                                    <IconButton actionType='delete' />
                                </FormContainer>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}





export default RentalsPage;