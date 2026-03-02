export interface Product {
    id: number
    name: string
    price: number
}

export let products: Product[] = [
    {
        id: 1,
        name: "Mouse",
        price: 150000
    },
    {
        id: 2,
        name: "Keyboard",
        price: 300000
    }
]