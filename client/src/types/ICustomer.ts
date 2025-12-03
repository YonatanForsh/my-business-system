export interface CustomerRequest {
    user: string
    role: string
    name: string
    phone: string
    email?: string
    address?: string
    note?: string
    transactions: ITransaction []
};

export interface CustomerResponse {
    _id: string
    name: string
    phone: string
    email?: string
    address?: string
    balance: number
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
