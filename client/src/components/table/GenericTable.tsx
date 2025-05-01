import { useState, useMemo } from "react";
import { useReactTable, getCoreRowModel } from "@tanstack/react-table";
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

export const DataTable = <T, C>({ data, columns, onSave, onDelete }: DataTableProps<T, C>) => {
  const [filter, setFilter] = useState("");
  const [showPopup, setShowPopup] = useState(false);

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

  return (
    <div className="datatable-container">
      <div className="datatable-header">
        <SearchBar filter={filter} setFilter={setFilter} />
        <AddItemButton setShowPopup={setShowPopup} />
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
          <AddItemPopup
            columns={columns}
            onSave={onSave}
            onClose={() => setShowPopup(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default DataTable;
