import { CustomerResponse } from "../types/ICustomer";
import { ProductResponse } from "../types/IProduct";
import { ProviderResponse } from "../types/IProvider";

export interface FieldDefinition<T> {
    key: keyof T;
    label: string;
}
  
export const customerFields: FieldDefinition<CustomerResponse>[] = [
    { key: '_id', label: 'מזהה' },
    { key: 'name', label: 'שם' },
    { key: 'phone', label: 'טלפון' },
    { key: 'email', label: 'אימייל' },
    { key: 'address', label: 'כתובת' },
    { key: 'balance', label: 'יתרה' },
    { key: 'note', label: 'הערות' },
    { key: 'transactions', label: 'תנועות בחשבון' }
];
  
export const providerFields: FieldDefinition<ProviderResponse>[] = [
    { key: '_id', label: 'מזהה' },
    { key: 'name', label: 'שם' },
    { key: 'phone', label: 'טלפון' },
    { key: 'email', label: 'אימייל' },
    { key: 'address', label: 'כתובת' },
    { key: 'balance', label: 'יתרה' },
    { key: 'note', label: 'הערות' },
    { key: 'transactions', label: 'תנועות בחשבון' }
];
  
export const productFields: FieldDefinition<ProductResponse>[] = [
    { key: '_id', label: 'מזהה' },
    { key: 'name', label: 'שם' },
    { key: 'countInStock', label: 'כמות במלאי' },
    { key: 'price', label: 'מחיר' },
    { key: 'provider', label: 'ספק' },
    { key: 'note', label: 'הערות' }
];
  