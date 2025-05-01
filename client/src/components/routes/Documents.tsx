import { useStoreSelector } from "../../redux/store";
import CreateDocument from "../PDF/CreateDocument";
import { TableColumn } from "../popups/tableColumns";

export default function Documents() {
  const documents = useStoreSelector(
    (state) => state.document.documents
  ) as Record<string, unknown>[];

  const columns: TableColumn[] = [
    { key: "type", title: "סוג מסמך", type: "TEXT" },
    { key: "number", title: "מספר מסמך", type: "NUMBER" },
    { key: "sum", title: "סכום", type: "SUM" },
  ];

  const document = useStoreSelector(
    (state) => state.document.documents[0] || null
  );
  const customer = useStoreSelector(
    (state) => state.customer.customers[0] || null
  );
  
  return (
    <>
      <h2>מסמכים</h2>
      <button>הוסף מסמך</button>
      <CreateDocument document={document} customer={customer} />
    </>
  );
}
