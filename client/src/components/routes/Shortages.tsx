import React from "react";
import { useStoreSelector } from "../../redux/store";
import Table, { TableColumn } from "../universal/Table";

export default function Shortages() {
  const shortages = useStoreSelector(
    (state) => state.shortage.shortages
  ) as Record<string, unknown>[];

  const columns: TableColumn[] = [
    { key: "type", title: "סוג מסמך", type: "TEXT" },
    { key: "number", title: "מספר מסמך", type: "NUMBER" },
    { key: "sum", title: "סכום", type: "SUM" },
  ];
  return (
    <div className="tasksDiv">
    <h2>חוסרים</h2>
    <ul>
      {shortages.map((shortage, index) => (
        <li key={index}>
          <input type="checkbox" />
          <span>{String(shortage.name)}</span>
          <p>🗑️</p>
        </li>
      ))}
    </ul>
  </div>
  )
}
