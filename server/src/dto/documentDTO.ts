import { ObjectId } from "mongoose";
import { IDocumentProduct } from "../models/DocumentModel";
import { documentType } from "../types/Enams/documentType";
import { documentStatus } from "../types/Enams/documentStatus";
import { orderStatus } from "../types/Enams/orderStatus";
import { customerDTO, providerDTO } from "./personDTO";

export interface documentDTO {
    user: ObjectId
    type: documentType
    number: number
    date: Date
    person: customerDTO | providerDTO
    billTo: string
    documentStatus: documentStatus
    orderStatus: orderStatus
    productList: IDocumentProduct []
    note?: string
};
