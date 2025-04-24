import { AsyncThunkAction } from "@reduxjs/toolkit";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { useEffect, useState } from "react";
import AddButton from "../table/AddItemButton";
import { Field, fieldsMap } from "../popups/popupFileds";
import { deleteActionsMap } from "../popups/actionsMap";

interface Table2Props<T> {
  stateName: "customers" | "providers" | "products";
  selector: () => T;
}

export default function Table2<
  T extends {
    data: Record<string, unknown>[];
  }
>({ selector, stateName }: Table2Props<T>) {
  const dispatch = useStoreDispatch();
  const state = useStoreSelector(selector);
  const [searchTerm, setSearchTerm] = useState("");
  const { data } = state;

  useEffect(() => {
    setSearchTerm("");
  }, [data]);

  if (!state || !state.data) return <div>Loading...</div>;

  const columns = Object.keys(data[0] || {}).filter(
    (key) =>
      !["_id", "user", "role", "note", "__v", "transactions"].includes(key)
  );

  const fields: Field[] = fieldsMap[stateName];

  const filteredData = searchTerm
    ? data.filter((object) =>
        String(object.name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : data;

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const deleteItem = async (itemId: string) => {
    const deleteAction = deleteActionsMap[stateName];
    if (deleteAction) {
      dispatch(
        deleteAction(itemId) as AsyncThunkAction<unknown, string, object>
      );
    } else {
      console.error("No delete action found for state name: ", stateName);
    }
  };

  return (
    <>
      <div className="head-table">
        <input
          type="text"
          placeholder="חיפוש..."
          value={searchTerm}
          onChange={handleSearch}
        />
        <AddButton objType={stateName} fields={fields} />
      </div>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
            <th>מחיקה</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column}>{String(item[column])}</td>
              ))}
              <td onClick={() => deleteItem(String(item._id))}>
                <span className="delete-in-table">🗑️</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
