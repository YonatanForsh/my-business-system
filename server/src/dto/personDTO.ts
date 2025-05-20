import { ObjectId } from "mongoose"
import { ITransaction } from "../models/PersonModel"

export interface personDTO {
    // user: ObjectId
    role: string
    name: string
    phone: string
    email?: string
    address?: string
    note?: string
};

export interface customerDTO {
    _id: string
    name: string
    phone: string
    email: string
    address?: string
    balance: number
    note?: string
    transactions: ITransaction []
};

export interface providerDTO {
    _id: string
    name: string
    phone: string
    email: string
    address?: string
    balance: number
    note?: string
    transactions: ITransaction []
};