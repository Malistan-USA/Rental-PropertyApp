import { Card, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { calculateTotals } from '@/utils/calculateTotals';
import { formatCurrency, formatQuantity } from '@/utils/format';

function BookingForm({ totalNights, price }: { totalNights: number; price: number }) {
    const { subTotal, cleaning, service, tax, orderTotal } = calculateTotals({
        totalNights,
        price,
    });

    return (
        <Card className='p-8 mb-4'>
            <CardTitle className='mb-8'>Summary</CardTitle>
            <FormRow
                label={`${formatCurrency(price)} x ${formatQuantity(totalNights, 'night')}`}
                amount={subTotal}
            />
            <FormRow label='Cleaning Fee' amount={cleaning} />
            <FormRow label='Service Fee' amount={service} />
            <FormRow label='Tax' amount={tax} />
            <Separator className='my-4' />
            <div className='font-bold'>
                <FormRow label='Booking Total' amount={orderTotal} />
            </div>
        </Card>
    );
}

function FormRow({ label, amount }: { label: string; amount: number }) {
    return (
        <p className='flex justify-between text-sm mb-2'>
            <span>{label}</span>
            <span>{formatCurrency(amount)}</span>
        </p>
    );
}

export default BookingForm;