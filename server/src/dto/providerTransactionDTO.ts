import { ObjectId } from "mongoose";

export interface providerTransactionDTO {
    date: Date;
    debt: number;
    credit: number;
    balance: number;
    fromDocument: ObjectId;
};