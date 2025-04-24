import { useState } from 'react'
import { ColumnForTable } from '../../utils/tableUtils';
import { useStoreSelector } from '../../redux/store';

interface AddItemPopupProps<T> {
    columns: ColumnForTable[];
    onSave: (newItem: T) => void;
    onClose: () => void;
}

export const AddItemPopup = <T,>({columns, onSave, onClose }: AddItemPopupProps<T>) => {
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

  return (
    <div className="popup">
        <h3>הוסף רשומה</h3>
        {columns.map((col) => {
            const key = col.accessorKey;
            if (!key) return null;
            const error = errors[key];
            return (
              <div key={key} className="input-group">
                <label>{col.header}</label>
                {error && <div className="error-msg">{error}</div>}
                {key === "provider" ? (
                  <select
                    className={error ? "error" : ""}
                    onChange={(e) =>
                      setNewItem((item) => ({
                        ...item,
                        [key]: e.target.value,
                      }))
                    }
                    value={(newItem[key]) || ""}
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
                      setNewItem((item) => ({
                        ...item,
                        [key]: e.target.value,
                      }))
                    }
                    value={(newItem[key]) || 0}
                  />
                ) : (
                  <input
                    type="text"
                    className={error ? "error" : ""}
                    onChange={(e) =>
                      setNewItem((item) => ({
                        ...item,
                        [key]: e.target.value,
                      }))
                    }
                    value={(newItem[key]) || ""}
                  />
                )}
              </div>
            );
          })}
            <div className="popup-actions">
                <button onClick={handleSave}>✔️ שמירה</button>
                <button onClick={() => onClose()}>❌ ביטול</button>
            </div>    
        </div>
  );
};  
