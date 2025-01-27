import { ObjectId } from "mongoose";

export interface ProductDTO {
    user: ObjectId
    name: string
    count: number
    price: number
    provuder: ObjectId
    note: string
};
