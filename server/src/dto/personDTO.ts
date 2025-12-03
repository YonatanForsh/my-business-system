import { ObjectId } from "mongoose"

export interface personDTO {
    user: ObjectId
    role: string
    name: string
    phone: string
    email?: string
    note?: string
};
