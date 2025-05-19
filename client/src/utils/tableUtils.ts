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

export const generateColumns = <T extends object>(data: T[]): ColumnForTable[] =>
    data.length === 0 ? [] : (Object.keys(data[0])
        .filter((key) => key !== "__v" && key !== "_id" && key !== "transactions" && key !== "user" && key !== "productList" && key !== "note" && key !== "person" && key !== "orderStatus")
        .map((key) => ({
        accessorKey: key,
        header: columnTranslations[key] || key
    }))
);