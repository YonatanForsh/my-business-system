import { useState, useMemo } from "react";
import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
import { useStoreSelector } from "../../redux/store";
import { ProductResponse } from "../../redux/types/IProduct";
import { ColumnForTable } from "../../utils/tableUtils";
import { SearchBar } from "./SearchBar";
import { AddItemPopup } from "./AddItemPopup";
import AddItemButton from "./AddItemButton";

interface DataTableProps<T, C> {
  data: T[];
  columns: ColumnForTable[];
  onSave: (newItem: C) => void;
  onDelete: (id: string) => void;
}

export const DataTable = <T, C>({
  data,
  columns,
  onSave,
  onDelete,
}: DataTableProps<T, C>) => {
  const [filter, setFilter] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [newItem, setNewItem] = useState<Partial<T>>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const user = useStoreSelector((state) => state.user.user?._id);
  const providers = useStoreSelector((state) => state.provider.providers);

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      String((item as { name?: string }).name || "")
        .toLowerCase()
        .includes(filter.toLowerCase())
    );
  }, [data, filter]);

  const tableInstance = useReactTable({
    columns,
    data: filteredData,
    getCoreRowModel: getCoreRowModel(),
  });

  const { getHeaderGroups, getRowModel } = tableInstance;

  // const validate = () => {
  //   const newErrors: { [key: string]: string } = {};
  //   columns.forEach((col) => {
  //     const key = col.accessorKey as string;
  //     if (!key || key === "note") return;
  //     const value = newItem[key as keyof T];
  //     if (!value || value === "") {
  //       newErrors[key] = "שדה חובה";
  //     }
  //   });
  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  // const handleSave = () => {
  //   if (validate()) {
  //     onSave({ ...newItem, user } as C);
  //     setShowPopup(false);
  //     setNewItem({});
  //     setErrors({});
  //   }
  // };

  return (
    <div className="datatable-container">
      <div className="datatable-header">
        <SearchBar filter={filter} setFilter={setFilter} />
        {/* <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="הקלד שם לחיפוש..."
        /> */}
        <AddItemButton setShowPopup={setShowPopup} />
        {/* <button onClick={() => setShowPopup(true)}>➕ הוסף רשומה</button> */}
      </div>
      <table>
        <thead>
          {getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.column.columnDef.header?.toString()}
                </th>
              ))}
              <th>מחיקה</th>
            </tr>
          ))}
        </thead>
        <tbody>
          {getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>{cell.renderValue()?.toString()}</td>
              ))}
              <td>
                <button
                  className="garbage-icon-button"
                  onClick={() =>
                    onDelete((row.original as ProductResponse)._id)
                  }
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={`popup-slide ${showPopup ? "show" : ""}`}>
        <div className="popup-content" onClick={(e) => e.stopPropagation()}>
          <h3>הוסף רשומה</h3>
          <AddItemPopup
            columns={columns}
            onSave={onSave}
            onClose={() => setShowPopup(false)}
          />
          {/* {columns.map((col) => {
            const accessorKey = col.accessorKey as keyof T;
            if (!accessorKey) return null;
            const key = String(accessorKey);
            const error = errors[key];

            return (
              <div key={key} className="input-group">
                <label>{col.header?.toString()}</label>
                {error && <div className="error-msg">{error}</div>}

                {accessorKey === "provider" ? (
                  <select
                    className={error ? "error" : ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({
                        ...prev,
                        [accessorKey]: e.target.value,
                      }))
                    }
                    value={(newItem[accessorKey] as string) || ""}
                  >
                    <option value="">בחר ספק</option>
                    {providers.map((provider) => (
                      <option key={provider._id} value={provider._id}>
                        {provider.name}
                      </option>
                    ))}
                  </select>
                ) : ["count", "balance", "price"].includes(key) ? (
                  <input
                    type="number"
                    className={error ? "error" : ""}
                    min={0}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") {
                        e.preventDefault();
                      }
                    }}
                    onChange={(e) =>
                      setNewItem((prev) => ({
                        ...prev,
                        [accessorKey]: e.target.value,
                      }))
                    }
                    value={(newItem[accessorKey] as string) || ""}
                  />
                ) : (
                  <input
                    type="text"
                    className={error ? "error" : ""}
                    onChange={(e) =>
                      setNewItem((prev) => ({
                        ...prev,
                        [accessorKey]: e.target.value,
                      }))
                    }
                    value={(newItem[accessorKey] as string) || ""}
                  />
                )}
              </div>
            );
          })}
          <div className="popup-actions">
            <button onClick={handleSave}>✔️ שמירה</button>
            <button onClick={() => setShowPopup(false)}>❌ ביטול</button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default DataTable;
