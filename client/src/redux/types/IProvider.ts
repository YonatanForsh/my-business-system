export interface ProviderRequest {
    _id: string
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
};

export interface ProviderResponse {
    _id: string
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
};

export interface IProvider {
    _id: string
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
};