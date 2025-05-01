import { useStoreSelector } from "../../redux/store";

export default function Percurments() {
  const documents = useStoreSelector(
    (state) => state.document.documents
  ) as Record<string, unknown>[];
  const percurments = documents.filter((document) => document.type == "רכש");

  return (
    <>
      <h2>רכש</h2>
      {/* <Table type="DOCUMENT" columns={columns} data={documents} /> */}
    </>
  );
}
