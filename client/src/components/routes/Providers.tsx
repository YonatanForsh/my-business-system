import { useStoreSelector } from "../../redux/store";
import Table, { TableColumn } from "../universal/Table";

export default function Providers() {
  const providers = useStoreSelector(
    (state) => state.provider.providers
  ) as Record<string, unknown>[];

  const columns: TableColumn[] = [
    { key: "name", title: "שם  ספק", type: "TEXT" },
    { key: "phone", title: "טלפון", type: "PHONE" },
    { key: "transactions[0].balance", title: "יתרה", type: "SUM" },
  ];

  return <Table type="PROVIDER" columns={columns} data={providers} />;
}
