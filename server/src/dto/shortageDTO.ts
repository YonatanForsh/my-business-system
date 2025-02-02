import { ObjectId } from "mongoose";

export interface shortageDTO {
    user: ObjectId
    product: ObjectId
    count: number
    provider: ObjectId
    customers: ObjectId[]
};
