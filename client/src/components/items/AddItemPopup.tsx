import { useState } from "react";
import Select from "react-select";
import { ColumnForTable } from "../../utils/tableUtils";
import { useStoreSelector } from "../../redux/store";
import { prociderStyle } from "../PDF/createDocumentStyles";

interface AddItemPopupProps<T> {
  columns: ColumnForTable[];
  onSave: (newItem: T) => void;
  onClose: () => void;
}

export const AddItemPopup = <T,>({
  columns,
  onSave,
  onClose,
}: AddItemPopupProps<T>) => {
  const providers = useStoreSelector((state) => state.provider.providers);
  const user = useStoreSelector((state) => state.user.user?._id);
  const [newItem, setNewItem] = useState<{ [key: string]: string | number }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    columns.forEach((col) => {
      const key = col.accessorKey as string;
      if (!key || key === "note") return;
      const value = newItem[key];
      if (!value || value === "") {
        newErrors[key] = "שדה חובה";
      }
      if (key.toLowerCase().includes("email") && typeof value === "string") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        newErrors[key] = "כתובת אימייל לא תקינה";
      }
      }
      if (key.toLowerCase().includes("phone") && typeof value === "string") {
        const phoneRegex = /^\d+$/;
      if (!phoneRegex.test(value)) {
        newErrors[key] = "מספר טלפון לא תקין – ספרות בלבד";
      }
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  

  const handleSave = () => {
    if (validate()) {
      onSave({ ...newItem, user } as T);
      onClose();
      setNewItem({});
      setErrors({});
    }
  };

  const providerOptions = providers.map((p) => ({
    value: p._id,
    label: p.name,
  }));

  return (
    <div className="popup">
      <h2>הוסף רשומה</h2>
      {columns.map((col) => {
        const key = col.accessorKey;
        if (!key) return null;
        const error = errors[key];
        return (
          <div key={key} className="popup-fields">
            <label>{col.header}</label>
            {error && <div className="error-msg">{error}</div>}
            {key === "provider" ? (
              <Select
              styles={prociderStyle}
              options={providerOptions}
              onChange={(selected) =>
                setNewItem((item) => ({
                  ...item,
                  [key]: selected?.value || "",
                }))
              }
              value={providerOptions.find((opt) => opt.value === newItem[key]) || null}
              placeholder="בחר ספק"
              isClearable
            />            
            ) : ["countInStock", "balance", "price"].includes(key) ? (
              <input
                type="number"
                className={error ? "error" : ""}
                min={0}
                onKeyDown={(e) => {
                  if (e.key === "-" || e.key === "e") e.preventDefault();
                }}
                onChange={(e) =>
                  setNewItem((item) => ({
                    ...item,
                    [key]: e.target.value,
                  }))
                }
                value={newItem[key] || 0}
              />
            ) : (
              <input
                type="text"
                className={error ? "error" : ""}
                onChange={(e) => {
                  let value = e.target.value;
                  if (key.toLowerCase().includes("phone")) {
                    value = value.replace(/\D/g, ""); 
                  }
                  setNewItem((item) => ({
                    ...item,
                    [key]: value,
                  }));
                }}
                value={newItem[key] || ""}
              />
            )}
          </div>
        );
      })}
      <div className="popup-actions">
        <button className="save-button" onClick={handleSave}>✔️ שמירה</button>
        <button className="cancle-button" onClick={onClose}>❌ ביטול</button>
      </div>
    </div>
  );
};
