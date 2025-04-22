export const columnTranslations: Record<string, string> = {
    name: "שם",
    phone: "טלפון",
    email: "מייל",
    provider: "שם הספק",
    count: "כמות במלאי",
    balance: "יתרה",
    price: "מחיר",
    note: "הערה",
  };
  
export interface ColumnForTable {
    accessorKey: string;
    header: string;
}

export const generateColumns = <T extends object>(data: T[]): ColumnForTable[] =>
    data.length === 0 ? [] : (Object.keys(data[0])
        .filter((key) => key !== "__v" && key !== "_id" && key !== "transactions" && key !== "user")
        .map((key) => ({
        accessorKey: key,
        header: columnTranslations[key] || key
    }))
);