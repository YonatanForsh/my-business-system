import { useStoreSelector } from "../../redux/store";
import Table, { TableColumn } from "../universal/Table";

export default function Customers() {
  const customers = useStoreSelector((state) => state.customer.customers) as Record<string, unknown>[];
 
  const columns: TableColumn[] = [
    { key: "name", title: "שם לקוח", type: "TEXT" },
    { key: "phone", title: "טלפון", type: "PHONE" },
    { key: "transactions[0].balance", title: "יתרה", type: "SUM" },
  ];

  return <Table type="CUSTOMER" columns={columns} data={customers} />;
}
