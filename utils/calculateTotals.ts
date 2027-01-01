export const calculateTotals = ({
    totalNights,
    price,
}: {
    totalNights: number;
    price: number;
}) => {
    const subTotal = totalNights * price;
    const cleaning = 21;
    const service = 40;
    const tax = Math.round(subTotal * 0.1);
    const orderTotal = subTotal + cleaning + service + tax;

    return { subTotal, cleaning, service, tax, orderTotal };
};