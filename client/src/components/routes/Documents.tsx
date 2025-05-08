import { useEffect, useState } from "react";
// import { fetchDeleteDocument } from "../../redux/fetchs/documentFetch";
import { useStoreSelector } from "../../redux/store";
import { DocumentResponse } from "../../redux/types/IDocument";
import { generateColumns } from "../../utils/tableUtils";
import CreateDocument from "../PDF/CreateDocument";
import { SearchBar } from "../table/SearchBar";
import DatePicker from "react-datepicker";

export default function Documents() {
  // const dispatch = useStoreDispatch();
  const documents = useStoreSelector((state) => state.document.documents);
  const sortedDocuments = [...documents].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const [filteredDocuments, setFilteredDocuments] = useState<DocumentResponse[]>(sortedDocuments);
  const columns = generateColumns<DocumentResponse>(filteredDocuments);
  const [selectedDocument, setSelectedDocument] = useState<DocumentResponse | null>(null);
  const [nameFilter, setNameFilter] = useState("");
  const documentTypes = ["חשבונית מס", "חשבונית מס/קבלה", "קבלה", "הזמנה", "הצעת מחיר", "החזרה"];
  const [activeType, setActiveType] = useState("all");

  useEffect(() => {
    setFilteredDocuments(sortedDocuments);
  }, [documents]);

  useEffect(() => {
    const filtered = sortedDocuments.filter((doc) => {
      return doc.billTo.toLowerCase().includes(nameFilter.toLowerCase());
    });
    setFilteredDocuments(filtered);
  }, [nameFilter]);
  
  
  if (selectedDocument) {
    return <CreateDocument document={selectedDocument} />;
  }

  const handleFilter = (type: string) => {
    setActiveType(type);
    if (type === "all") {
      setFilteredDocuments(sortedDocuments);
    } else if (type === "הופק" || type === "שמור זמנית") {
      setFilteredDocuments(sortedDocuments.filter((doc) => doc.documentStatus === type.toUpperCase()));
    } else {
      setFilteredDocuments(sortedDocuments);
      setFilteredDocuments(sortedDocuments.filter((doc) => doc.type === type));
    }
  };

  return (
    <>
      <h2>מסמכים</h2>
      <div className="head-documents">
        <SearchBar filter={nameFilter} setFilter={setNameFilter} placeHolder="חיפוש שם לקוח..." />
        <div className="left-head-documents">
          <DatePicker></DatePicker>
          <button className="addBtn">הוספת מסמך</button>
        </div>
      </div>
      <div className="filter-bar">
        <nav className="document-types-nav">
          <button className={`nav-button ${activeType === "all" ? "active" : ""}`} onClick={() => handleFilter("all")}>כל המסמכים</button>
          {documentTypes.map((type) => (
            <button className={`nav-button ${activeType === type ? "active" : ""}`} key={type} onClick={() => handleFilter(type)}>{type}</button>
          ))}
        </nav>
        <div className="status-switcher">
          <input type="radio" id="temp" name="status" checked={activeType === "שמור זמנית"} onChange={() => handleFilter("שמור זמנית")} />
          <label htmlFor="temp" className="status-option">שמורים זמנית</label>

          <input type="radio" id="issued" name="status" checked={activeType === "הופק"} onChange={() => handleFilter("הופק")} />
          <label htmlFor="issued" className="status-option">מסמכים שהופקו</label>

          <input type="radio" id="all" name="status" checked={activeType === "all"} onChange={() => handleFilter("all")} />
          <label htmlFor="all" className="status-option">כל המסמכים</label>

          <span className="slider" />
        </div>
      </div>

      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th>
                {column.header}
              </th>
            ))}
            {/* <th>
              מחיקה
            </th> */}
          </tr>
        </thead>
        <tbody>
          {filteredDocuments.map((document) => (
            <tr key={document._id} onClick={() => setSelectedDocument(document)}>
              {columns.map((column) => (
                <td key={column.accessorKey}>
                  {column.accessorKey === "date"
                    ? new Date(document.date).toLocaleDateString("he-IL")
                    : String(document[column.accessorKey as keyof DocumentResponse] ?? '')}
                </td>
              ))}
              {/* <td>
                <button
                  className="garbage-icon-button"
                  onClick={(e) => {
                  e.stopPropagation();
                  dispatch(fetchDeleteDocument(document._id))}
                  }
                >
                  🗑️
                </button>
              </td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
