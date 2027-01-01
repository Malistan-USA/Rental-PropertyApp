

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

export const formatDate = (date: Date) => {

    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
    }).format(date)
}