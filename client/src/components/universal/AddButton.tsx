import { useState } from "react";
import AddComponent from "../popups/AddComponent";
import { formFields } from "../popups/fileds";

interface AddButtonProps {
  type: keyof typeof formFields;
}

export default function AddButton({ type }: AddButtonProps) {
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (data: Record<string, string | number>) => {
    console.log("נשמר בהצלחה!", data);
    setShowForm(false);
  };

  return (
    <div>
      <button className="addBtn" onClick={() => setShowForm(true)}>
        הוספה
      </button>
      {showForm && <AddComponent type={type} onSubmit={handleSubmit} />}
    </div>
  );
}
