import { ITransaction } from "./ICustomer"

export interface ProviderRequest {
    _id: string
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
    transactions: ITransaction []
};

export interface ProviderResponse {
    [key: string]: unknown
    _id: string
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
    transactions: ITransaction []
};
