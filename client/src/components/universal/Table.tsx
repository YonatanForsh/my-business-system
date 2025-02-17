export interface TableColumn {
  key: string;
  title: string;
  type?: "SUM" | "TEXT" | "NUMBER" | "PHONE";
}

interface TableData<T> {
  columns: TableColumn[];
  data: T[];
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
}

export default function Table<T extends Record<string, unknown>>(
  tableData: TableData<T>
) {
  return (
    <div className="main-table">
      <div className="head-table">
        <input type="text" placeholder="חיפוש..." />
        <button className="addBtn">הוספה</button>
      </div>
      <table>
        <thead>
          <tr>
            {tableData.columns.map((column) => (
              <th key={column.key}>{column.title}</th>
            ))}
            <th>עריכה</th>
            <th>מחיקה</th>
          </tr>
        </thead>
        <tbody>
          {tableData.data.map((item, index) => (
            <tr key={index}>
              {tableData.columns.map((column) => (
                <td key={column.key}>{String(item[column.key])}</td>
              ))}
              <td>
                <p>✏️</p>
              </td>
              <td>
                <p>🗑️</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
