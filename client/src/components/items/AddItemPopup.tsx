import { useState } from "react";
import Select from "react-select";
import { useStoreSelector } from "../../redux/store";
import { prociderStyle } from "../PDF/createDocumentStyles";
import { FieldDefinition } from "../../utils/itemsUtils";

interface AddItemPopupProps<T, C> {
  fields: FieldDefinition<T>[];
  onSave: (item: C) => void;
  onClose: () => void;
}

export const AddItemPopup = <T, C>({
  fields,
  onSave,
  onClose,
}: AddItemPopupProps<T, C>) => {
  const providers = useStoreSelector((state) => state.provider.providers);
  const user = useStoreSelector((state) => state.user.user?._id);
  const [newItem, setNewItem] = useState<{ [key: string]: string | number }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const excludedFields = ['_id', '__v', 'transactions', 'balance'];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    fields.forEach((col) => {
      const key = col.key as string;
      if (!key || key === "note" || key === "address") return;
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
        const phoneRegex = /^\d{9,10}$/;
        if (!phoneRegex.test(value)) {
          newErrors[key] = "מספר טלפון אינו חוקי – יש להזין 9 או 10 ספרות בלבד";
        }
      }      
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  

  const handleSave = () => {
    console.log("Saving new item:", newItem);

    if (validate()) {
      onSave({ ...newItem, user } as C);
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
      {fields
        .filter((field) => !excludedFields.includes(field.key as string))
        .map((field: FieldDefinition<T>) => {
          const key = field.key;
          if (!key) return null;
          const error = errors[key as string];
          return (
            <div key={key as string | number} className="popup-fields">
              <label>{field.label}</label>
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
                value={providerOptions.find((opt) => opt.value === newItem[key as string]) || null}
                placeholder="בחר ספק"
                isClearable
              />            
              ) : ["countInStock", "balance", "price"].includes(key as string) ? (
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
                    if (typeof key === "string" && key.toLowerCase().includes("phone")) {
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
