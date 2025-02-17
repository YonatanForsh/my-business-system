export interface DocumentRequest {
    _id: string
    user: string
    type: documentType
    number: number
    date: Date
    person: string
    documentStatus: documentStatus
    orderStatus: orderStatus
    productList: IDocumentProduct []
    note?: string
};

export interface DocumentResponse {
    [key: string]: unknown
    _id: string
    user: string
    type: documentType
    number: number
    date: Date
    person: string
    documentStatus: documentStatus
    orderStatus: orderStatus
    productList: IDocumentProduct []
    note?: string
};

export interface IDocumentProduct {
    productId: string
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
    invoice = "חשבונית",
    receipt = "קבלה",
    return = "החזרה",
    procurement = "רכש",
    procurementReturn = "החזרת רכש"
};
  