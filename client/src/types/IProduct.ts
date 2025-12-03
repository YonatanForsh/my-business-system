export interface ProductRequest {
    user: string
    name: string
    countInStock: number
    price: number
    provider?: string
    note?: string
};

export interface ProductResponse {
    _id: string
    user: string
    name: string
    countInStock: number
    price: number
    provider?: string
    note?: string
};
