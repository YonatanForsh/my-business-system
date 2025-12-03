import { ITransaction } from "./ICustomer"

export interface ProviderRequest {
    user: string
    role: string
    name: string
    phone: string
    email?: string
    address?: string
    note?: string
    transactions: ITransaction []
};

export interface ProviderResponse {
    _id: string
    name: string
    phone: string
    email?: string
    address?: string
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