import { CustomerResponse } from "./ICustomer"
import { ProductResponse } from "./IProduct"
import { ProviderResponse } from "./IProvider"

export interface DocumentRequest {
    user: string
    type: documentType
    number: number
    date: Date
    person: string
    billTo: string
    documentStatus: documentStatus
    orderStatus: orderStatus
    productList: IRequestDocumentProduct []
    note?: string
};

export interface DocumentResponse {
    _id: string
    type: documentType
    number: number
    date: Date
    person: CustomerResponse | ProviderResponse
    billTo: string
    documentStatus: documentStatus
    orderStatus: orderStatus
    sum: number
    productList: IResponseDocumentProduct []
    note?: string
};

export interface IRequestDocumentProduct {
    product: string
    discount: number
    count: number
    isReady: boolean | number
};

export interface IResponseDocumentProduct {
    product: ProductResponse
    discount: number
    count: number
    isReady: boolean | number
};

export enum orderStatus {
    awaiting = "ממתין לביצוע",
    shortage = "ישנם חוסרים",
    ready = "מוכן ללקוח",
    completed = "סופק",
};

export enum documentStatus {
    temporarySaved = "שמור זמנית",
    produced = "הופק"
};

export enum documentType {
    quote = "הצעת מחיר",
    order = "הזמנה",
    invoice = "חשבונית מס",
    invoiceReceipt = "חשבונית מס/קבלה",
    receipt = "קבלה",
    return = "החזרה",
    procurement = "רכש",
    procurementReturn = "החזרת רכש"
};
  