import { useStoreSelector } from "../../redux/store";
import Table, { TableColumn } from "../universal/Table";

export default function Percurments() {
  const documents = useStoreSelector(
    (state) => state.document.documents
  ) as Record<string, unknown>[];
  const percurments = documents.filter((document) => document.type == "רכש");

  const columns: TableColumn[] = [
    { key: "person", title: "שם ספק", type: "TEXT" },
    { key: "number", title: "מספר מסמך", type: "NUMBER" },
    { key: "transactions[0].balance", title: "סכום", type: "SUM" },
  ];

  return (
    <>
      <h2>רכש</h2>
      <Table type="DOCUMENT" columns={columns} data={documents} />
    </>
  );
}
