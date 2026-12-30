

export const formatCurrency = (amount: number | null) => {

    return new Intl.NumberFormat('en-us', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,

    }).format(amount ?? 0)
}


export const formatQuantity = (quantity: number, noun: string) => {
    return quantity === 1 ? `${quantity} ${noun}` : `${quantity} ${noun}s`
}