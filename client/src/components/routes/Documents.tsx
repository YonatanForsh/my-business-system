import { useEffect, useState } from "react";
import { fetchDeleteDocument } from "../../redux/fetchs/documentFetch";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { DocumentResponse } from "../../redux/types/IDocument";
import { generateColumns } from "../../utils/tableUtils";
import CreateDocument from "../PDF/CreateDocument";

export default function Documents() {
  const dispatch = useStoreDispatch();
  const documents = useStoreSelector((state) => state.document.documents);
  const sortedDocuments = [...documents].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const [filteredDocuments, setFilteredDocuments] = useState<DocumentResponse[]>(documents);
  const columns = generateColumns<DocumentResponse>(filteredDocuments);
  const [selectedDocument, setSelectedDocument] = useState<DocumentResponse | null>(null);

  useEffect(() => {
    setFilteredDocuments(sortedDocuments);
  }, [documents]);

  if (selectedDocument) {
    return <CreateDocument document={selectedDocument} />;
  }

  const handleFilter = (type: string) => {
    if (type === "all") {
      setFilteredDocuments(documents);
    } else if (type === "הופק" || type === "שמור זמנית") {
      setFilteredDocuments(filteredDocuments.filter((doc) => doc.documentStatus === type.toUpperCase()));
    } else {
      setFilteredDocuments(sortedDocuments);
      setFilteredDocuments(sortedDocuments.filter((doc) => doc.type === type));
    }
  };

  return (
    <>
      <h2>מסמכים</h2>

      <nav style={{ marginBottom: "1rem", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button onClick={() => handleFilter("all")}>כל המסמכים</button>
        <button onClick={() => handleFilter("חשבונית מס")}>חשבוניות מס</button>
        <button onClick={() => handleFilter("חשבונית מס/קבלה")}>חשבוניות מס/קבלה</button>
        <button onClick={() => handleFilter("קבלה")}>קבלות</button>
        <button onClick={() => handleFilter("הזמנה")}>הזמנות</button>
        <button onClick={() => handleFilter("הצעת מחיר")}>הצעות מחיר</button>
        <button onClick={() => handleFilter("החזרה")}>החזרות</button>
      </nav>
        <button onClick={() => handleFilter("הופק")}>מסמכים שהופקו</button>
        <button onClick={() => handleFilter("שמור זמנית")}>שמורים זמנית</button>

        {/* <input
          type="text"
          value={""}
          onChange={(e) => setFilteredDocuments(
            documents.filter((doc) => doc.person.name.includes(e.target.value)))}
          placeholder="הקלד שם לקוח..."
        /> */}
        {/* <SearchBar
          filter={""}
          setFilter={(filter: string) => setFilteredDocuments(
            documents.filter((doc) => doc.person.name === filter)
          )}
        /> */}
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th>
                  {column.header}
                </th>
              ))}
              <th>
                מחיקה
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredDocuments.map((document) => (
              <tr key={document._id} onClick={() => setSelectedDocument(document)}>
                {columns.map((column) => (
                  <td key={column.accessorKey}>
                    {String(document[column.accessorKey as keyof DocumentResponse] ?? '')}
                  </td>
                ))}
                <td>
                  <button
                    className="garbage-icon-button"
                    onClick={(e) => {
                    e.stopPropagation();
                    dispatch(fetchDeleteDocument(document._id))}
                    }
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      {/* <DataTable<DocumentResponse, DocumentRequest>
        data={filteredDocuments}
        columns={generateColumns(filteredDocuments)}
        onSave={(customer) => dispatch(fetchAddDocument(customer))}
        onDelete={(id) => dispatch(fetchDeleteDocument(id))}
      /> */}

      {/* <CreateDocument document={document} /> */}
    </>
  );
}
