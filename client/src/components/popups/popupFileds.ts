export interface Field {
  key: string;
  title: string;
  type: "text" | "number" | "email" | "phone" | "date" | "textarea";
};

export const customerFields: Field[] = [
  { key: "name", title: "שם לקוח", type: "text" },
  { key: "phone", title: "טלפון", type: "phone" },
  { key: "email", title: "אימייל", type: "email" },
  { key: "note", title: "הערות", type: "text" },
];

export const providerFields: Field[] = [
  { key: "name", title: "שם ספק", type: "text" },
  { key: "phone", title: "טלפון", type: "phone" },
  { key: "email", title: "אימייל", type: "email" },
  { key: "note", title: "הערות", type: "text" },
];

export const productFields: Field[] = [
  { key: "name", title: "שם מוצר", type: "text" },
  { key: "count", title: "כמות במלאי", type: "number" },
  { key: "price", title: "מחיר", type: "number" },
  { key: "provider", title: "ספק", type: "text" },
  { key: "note", title: "הערות", type: "text" },
];

export const fieldsMap = {
  products: productFields,
  customers: customerFields,
  providers: providerFields
}