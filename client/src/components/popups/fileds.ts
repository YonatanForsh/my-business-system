export const formFields: Record<
  string,
  {
    key: string;
    label: string;
    type: "text" | "number" | "email" | "tel" | "date" | "textarea";
  }[]
> = {
  PRODUCT: [
    { key: "name", label: "שם מוצר", type: "text" },
    { key: "count", label: "כמות במלאי", type: "number" },
    { key: "price", label: "מחיר", type: "number" },
    { key: "provider", label: "ספק", type: "text" },
    { key: "notes", label: "הערות", type: "textarea" },
  ],
  CUSTOMER: [
    { key: "name", label: "שם לקוח", type: "text" },
    { key: "phone", label: "טלפון", type: "tel" },
    { key: "email", label: "אימייל", type: "email" },
    { key: "notes", label: "הערות", type: "textarea" },
  ],
  PROVIDER: [
    { key: "name", label: "שם ספק", type: "text" },
    { key: "phone", label: "טלפון", type: "tel" },
    { key: "email", label: "אימייל", type: "email" },
    { key: "notes", label: "הערות", type: "textarea" },
  ],
  DOCUMENT: [
    { key: "type", label: "סוג מסמך", type: "text" },
    { key: "date", label: "תאריך", type: "date" },
    { key: "client", label: "לקוח/ספק", type: "text" },
    { key: "documentStatus", label: "סטטוס מסמך", type: "text" },
    { key: "orderStatus", label: "סטטוס הזמנה", type: "text" },
    { key: "products", label: "רשימת מוצרים", type: "text" },
    { key: "notes", label: "הערות", type: "textarea" },
  ],
};
