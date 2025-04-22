export interface TableColumn {
  key: string;
  title: string;
  type?: "SUM" | "TEXT" | "NUMBER" | "PHONE";
};

export const customerColumns: TableColumn[] = [
  { key: "name", title: "שם לקוח", type: "TEXT" },
  { key: "phone", title: "טלפון", type: "PHONE" },
  { key: "balance", title: "יתרה", type: "SUM" },
];

export const providerColumns: TableColumn[] = [
  { key: "name", title: "שם  ספק", type: "TEXT" },
  { key: "phone", title: "טלפון", type: "PHONE" },
  { key: "balance", title: "יתרה", type: "SUM" },
];

export const productColumns: TableColumn[] = [
  { key: "name", title: "שם המוצר", type: "TEXT" },
  { key: "count", title: "כמות במלאי", type: "NUMBER" },
  { key: "price", title: "מחיר", type: "SUM" },
  { key: "provider", title: "ספק", type: "TEXT" },
];
