import { useStoreSelector } from "../../redux/store";
import { TableColumn } from "../popups/tableColumns";
import Table from "../universal/Table";

export default function Documents() {
  const documents = useStoreSelector(
    (state) => state.document.documents
  ) as Record<string, unknown>[];

  const columns: TableColumn[] = [
    { key: "type", title: "סוג מסמך", type: "TEXT" },
    { key: "number", title: "מספר מסמך", type: "NUMBER" },
    { key: "sum", title: "סכום", type: "SUM" },
  ];
  
  return (
    <>
      <h2>מסמכים</h2>
      <Table type="DOCUMENT" columns={columns} data={documents} />
    </>
  );
}
