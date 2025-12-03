import { ObjectId } from "mongoose";

export interface ProductDTO {
    user: ObjectId
    name: string
    countInStock: number
    price: number
    provider?: ObjectId
    note?: string
};
