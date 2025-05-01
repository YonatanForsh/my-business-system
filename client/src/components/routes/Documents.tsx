import { useStoreSelector } from "../../redux/store";
import CreateDocument from "../PDF/CreateDocument";

export default function Documents() {
  const documents = useStoreSelector(
    (state) => state.document.documents
  ) as Record<string, unknown>[];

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
