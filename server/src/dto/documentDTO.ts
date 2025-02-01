import { ObjectId } from "mongoose";

export interface documentDTO {
    user: ObjectId
    type: string
    number: number
    customer: ObjectId
    sum: number
    date: Date
    documentStatus: string
    orderStatus: string
    productList: {
        product: ObjectId
        count: number
        isReady: boolean | number
    } []
    note?: string
};
