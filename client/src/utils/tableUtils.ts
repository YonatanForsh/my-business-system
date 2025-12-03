import { FieldDefinition } from "./itemsUtils";

export const columnTranslations: Record<string, string> = {
    name: "שם",
    phone: "טלפון",
    email: "מייל",
    provider: "שם הספק",
    countInStock: "כמות במלאי",
    balance: "יתרה",
    price: "מחיר",
    note: "הערה",
    type: "סוג מסמך",
    number: "מספר מסמך",
    billTo: "עבור",
    documentStatus: "סטטוס מסמך",
    date: "תאריך",
    sum: "סכום"
  };
  
export interface ColumnForTable {
    accessorKey: string;
    header: string;
}

export const generateColumnsForTable = <T extends object>(data: T[]): ColumnForTable[] =>
    data.length === 0 ? [] : (Object.keys(data[0])
        .filter((key) => key !== "__v" && key !== "_id" && key !== "transactions" && key !== "user" && key !== "productList" && key !== "note" && key !== "person" && key !== "orderStatus")
        .map((key) => ({
        accessorKey: key,
        header: columnTranslations[key] || key
    }))
);

export const generateColumnsForTable2 = <T>(
    fields: FieldDefinition<T>[],
    excludeKeys: string[] = ["_id", "__v", "transactions", "user", "productList", "note", "person", "orderStatus"]
  ) => {
    return fields
      .filter(field => !excludeKeys.includes(field.key as string))
      .map(field => ({
        accessorKey: field.key as string,
        header: field.label,
      }));
  };
  