import { ObjectId } from "mongoose"

export interface providerDTO {
    user: ObjectId
    name: string
    phone: string
    email: string
    note?: string
};
