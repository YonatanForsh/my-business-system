import { useEffect, useState } from "react";
import { useStoreDispatch } from "../../redux/store";
import { fetchDeleteProduct } from "../../redux/fetchs/productFetch";
import { fetchDeleteProvider } from "../../redux/fetchs/providerFetch";
import { fetchDeleteCustomer } from "../../redux/fetchs/customerFetch";
import { TableColumn } from "../popups/tableColumns";

interface TableData<T> {
  type: string;
  columns: TableColumn [];
  data: T[];
}

export default function Table<T extends Record<string, unknown>>(tableData: TableData<T>) {
  const dispatch = useStoreDispatch();
  const [filterData, setFilterData] = useState(tableData.data);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setFilterData(tableData.data);
  }, [tableData.data]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
    setFilterData(
      tableData.data.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(query.toLowerCase())
        )
      )
    );
  };

  const deleteItem = async (itemId: string) => {
    switch (tableData.type) {
      case "PRODUCT":
        dispatch(fetchDeleteProduct(itemId));
        break;
      case "CUSTOMER":
        dispatch(fetchDeleteCustomer(itemId));
        break;
      case "PROVIDER":
        dispatch(fetchDeleteProvider(itemId));
        break;
    }
  }

  return (
    <div className="main-table">
      <div className="head-table">
        <input
          type="text"
          placeholder="חיפוש..."
          value={searchQuery}
          onChange={handleSearch}
        />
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
          {filterData.map((item, index) => (
            <tr key={index}>
              {tableData.columns.map((column) => (
                <td key={column.key}>{String(item[column.key])}</td>
              ))}
              <td>
                <p>✏️</p>
              </td>
              <td>
                <p onClick={() => deleteItem((item._id) as string)}>🗑️</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
