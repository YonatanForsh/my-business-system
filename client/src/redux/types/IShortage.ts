export interface ShortageRequest {
    user: string
    product: string
    count: number
    provider: string
    customers: string[]
};

export interface ShortageResponse {
    _id: string
    user: string
    product: string
    count: number
    provider: string
    customers: string[]
};
