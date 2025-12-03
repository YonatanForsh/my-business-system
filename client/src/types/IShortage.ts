export interface ShortageRequest {
    user: string
    product: string
    count: number
    provider: string
    customers: string[]
};

export interface ShortageResponse {
    [key: string]: unknown
    _id: string
    user: string
    product: string
    count: number
    provider: string
    customers: string[]
};
