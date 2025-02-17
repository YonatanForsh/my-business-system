export interface CustomerRequest {
    user: string
    role: string
    name: string
    phone: string
    email?: string
    note?: string
    transactions: ITransaction []
};

export interface CustomerResponse {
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

export interface ITransaction {
    date: Date
    debt: number
    credit: number
    balance: number
    fromDocument: string
};