import { ITransaction } from "./ICustomer"

export interface ProviderRequest {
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
    balance: number
    note?: string
    transactions: ITransaction []
};


export interface ProviderForm {
    name: string
    phone: string
    email?: string
    note?: string
}