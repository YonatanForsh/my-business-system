import { useEffect, useState } from "react";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { DocumentResponse, documentStatus, documentType } from "../../types/IDocument";
import { generateColumnsForTable } from "../../utils/tableUtils";
import PDFView from "../PDF/PDFView";
import { SearchBar } from "../table/SearchBar";
// import { fetchDeleteDocument } from "../../redux/fetchs/documentFetch";
import CreateDocument from "../PDF/CreateDocument";

export default function Documents() {
  // const dispatch = useStoreDispatch();
  const documents = useStoreSelector((state) => state.document.documents);
  const sortedDocuments = [...documents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const [filteredDocuments, setFilteredDocuments] = useState<DocumentResponse[]>(sortedDocuments);
  const [selectedDocument, setSelectedDocument] = useState<DocumentResponse | null>(null);
  const [nameFilter, setNameFilter] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [createDocType, setCreateDocType] = useState<documentType | null>(null);
  const [showDocTypeMenu, setShowDocTypeMenu] = useState(false);
  const [activeType, setActiveType] = useState("all");

  const documentTypes = [
    "חשבונית מס",
    "חשבונית מס/קבלה",
    "קבלה",
    "הזמנה",
    "הצעת מחיר",
    "החזרה",
  ];

  const columns = generateColumnsForTable<DocumentResponse>(filteredDocuments);

  useEffect(() => {
    setFilteredDocuments(sortedDocuments);
  }, [documents]);

  useEffect(() => {
    const filtered = sortedDocuments.filter((doc) =>
      doc.billTo.toLowerCase().includes(nameFilter.toLowerCase())
    );
    setFilteredDocuments(filtered);
  }, [nameFilter]);

  const handleFilter = (type: string) => {
    setActiveType(type);
    if (type === "all") {
      setFilteredDocuments(sortedDocuments);
    } else if (type === "הופק" || type === "שמור זמנית") {
      setFilteredDocuments(
        sortedDocuments.filter(
          (doc) => doc.documentStatus === type.toUpperCase()
        )
      );
    } else {
      setFilteredDocuments(sortedDocuments.filter((doc) => doc.type === type));
    }
  };

  if (selectedDocument && selectedDocument.documentStatus === documentStatus.produced) {
    return <PDFView document={selectedDocument} />;
  }

  if (createDocType) {
    return (
      <div className="create-document">
        <button onClick={() => setCreateDocType(null)}>← חזרה למסמכים</button>
        <CreateDocument type={createDocType} />
      </div>
    );
  }
  return (
    <>
      <h2>מסמכים</h2>
      <div className="head-documents">
        <SearchBar
          filter={nameFilter}
          setFilter={setNameFilter}
          placeHolder="חיפוש שם לקוח..."
        />
        <div className="left-head-documents" style={{ position: "relative" }}>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button
            className="addBtn"
            onClick={() => setShowDocTypeMenu((prev) => !prev)}
          >
            הוספת מסמך
          </button>
          {showDocTypeMenu && (
            <ul className="document-type-menu">
              {documentTypes.map((type) => (
                <li
                  key={type}
                  onClick={() => {
                    setShowDocTypeMenu(false);
                    setCreateDocType(type as documentType);
                  }}
                >
                  {type}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="filter-bar">
        <nav className="document-types-nav">
          <button
            className={`nav-button ${activeType === "all" ? "active" : ""}`}
            onClick={() => handleFilter("all")}
          >
            כל המסמכים
          </button>
          {documentTypes.map((type) => (
            <button
              className={`nav-button ${activeType === type ? "active" : ""}`}
              key={type}
              onClick={() => handleFilter(type)}
            >
              {type}
            </button>
          ))}
        </nav>

        <div className="status-switcher">
          <input
            type="radio"
            id="temp"
            name="status"
            checked={activeType === "שמור זמנית"}
            onChange={() => handleFilter("שמור זמנית")}
          />
          <label htmlFor="temp" className="status-option">
            שמורים זמנית
          </label>

          <input
            type="radio"
            id="issued"
            name="status"
            checked={activeType === "הופק"}
            onChange={() => handleFilter("הופק")}
          />
          <label htmlFor="issued" className="status-option">
            מסמכים שהופקו
          </label>

          <input
            type="radio"
            id="all"
            name="status"
            checked={activeType === "all"}
            onChange={() => handleFilter("all")}
          />
          <label htmlFor="all" className="status-option">
            כל המסמכים
          </label>

          <span className="slider" />
        </div>
      </div>

      {filteredDocuments.length === 0 ? (
        <h1>לא נמצאו מסמכים</h1>
      ) : (
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.accessorKey}>{column.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredDocuments.map((document) => (
              <tr
                key={document._id}
                onClick={() => setSelectedDocument(document)}
              >
                {columns.map((column) => (
                  <td key={column.accessorKey}>
                    {column.accessorKey === "date"
                      ? new Date(document.date).toLocaleDateString("he-IL")
                      : String(
                          document[
                            column.accessorKey as keyof DocumentResponse
                          ] ?? ""
                        )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
