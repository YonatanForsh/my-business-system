import { ObjectId } from "mongoose"

export interface customerTransactionDTO {
    date: Date
    debt: number
    credit: number
    balance: number
    fromDocument: ObjectId
}