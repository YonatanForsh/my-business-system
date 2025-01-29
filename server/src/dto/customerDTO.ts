import { ObjectId } from "mongoose"

export interface customerDTO {
    user: ObjectId
    name: string
    phone: string
    email: string
    note?: string
};
