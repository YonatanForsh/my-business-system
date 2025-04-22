export interface ProductRequest {
    user: string
    name: string
    count: number
    price: number
    provider?: string
    note?: string
};

export interface ProductResponse {
    [key: string]: unknown;
    _id: string
    user: string
    name: string
    count: number
    price: number
    provider?: string
    note?: string
};

export interface ProductForm {
    name: string
    count: number
    price: number
    provider?: string
    note?: string
};