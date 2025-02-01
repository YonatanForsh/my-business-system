import { ObjectId } from "mongoose";
import { IDocumentProduct } from "../models/DocumentModel";

export interface documentDTO {
    user: ObjectId
    type: string
    number: number
    date: Date
    person: ObjectId
    documentStatus: string
    orderStatus: string
    productList: IDocumentProduct []
    note?: string
};
