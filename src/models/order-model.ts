export interface Order {
    id: number
    productIds: number[]
    total: number
}

export let orders: Order[] = []