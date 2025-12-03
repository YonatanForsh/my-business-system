import { ObjectId } from "mongoose"

export interface TransactionDTO {
    date: Date
    debt: number
    credit: number
    balance: number
    fromDocument: ObjectId
};
