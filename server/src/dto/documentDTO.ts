import { ObjectId } from "mongoose";
import { IDocumentProduct } from "../models/DocumentModel";
import { documentType } from "../types/Enams/documentType";
import { documentStatus } from "../types/Enams/documentStatus";
import { orderStatus } from "../types/Enams/orderStatus";

export interface documentDTO {
    user: ObjectId
    type: documentType
    number: number
    date: Date
    person: ObjectId
    billTo: string
    documentStatus: documentStatus
    orderStatus: orderStatus
    productList: IDocumentProduct []
    note?: string
};
