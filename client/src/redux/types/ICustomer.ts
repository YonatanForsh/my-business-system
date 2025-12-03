export interface CustomerRequest {
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
};

export interface CustomerResponse {
    _id: string
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
};
