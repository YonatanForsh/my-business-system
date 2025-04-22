import { useState } from "react";
import { Field } from "../popups/popupFileds";
import AddComponent from "../popups/AddPopup";

interface AddButtonProps {
  objType: string
  fields: Field []
}

export default function AddButton({ objType, fields }: AddButtonProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <button className="addBtn" onClick={() => setShowForm(true)}>
        הוספה
      </button>
      {showForm && (
        <div className="background-popup" onClick={() => setShowForm(false)}>
          <div className="add-popup" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowForm(false)}>
              ❌
            </button>
            <AddComponent objType={objType} fields={fields} />
          </div>
        </div>
      )}
    </div>
  );
}
