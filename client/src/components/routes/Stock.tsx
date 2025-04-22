import { useStoreSelector } from "../../redux/store";
import { TableColumn } from "../universal/Table";
import Table from "../universal/Table";

export default function Stock() {
  const products = useStoreSelector(
    (state) => state.product.products
  ) as Record<string, unknown>[];
  const columns: TableColumn[] = [
    { key: "name", title: "שם המוצר", type: "TEXT" },
    { key: "count", title: "כמות במלאי", type: "NUMBER" },
    { key: "price", title: "מחיר", type: "SUM" },
    { key: "provider", title: "ספק", type: "TEXT" },
  ];

  return <Table type="PRODUCT" columns={columns} data={products} />;
}
