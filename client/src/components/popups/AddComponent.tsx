import { useState } from "react";
import { formFields } from "./fileds";

interface Field {
  key: string;
  label: string;
  type: "text" | "number" | "email" | "tel" | "date" | "textarea";
}

interface AddComponentProps {
  type: keyof typeof formFields;
  onSubmit: (data: Record<string, string | number>) => void;
}

export default function AddComponent({ type, onSubmit }: AddComponentProps) {
  const fields: Field[] = formFields[type] || [];
  const [formData, setFormData] = useState<Record<string, string | number>>({});

  const handleChange = (key: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="add-popup">
      {fields.map(({ key, label, type }) => (
        <div key={key} className="form-group">
          <label>{label}</label>
          {type === "textarea" ? (
            <textarea value={formData[key] || ""} onChange={(e) => handleChange(key, e.target.value)} required />
          ) : (
            <input
              type={type}
              value={formData[key] || ""}
              onChange={(e) => handleChange(key, e.target.value)}
              required
            />
          )}
        </div>
      ))}
      <button type="submit">שמור</button>
    </form>
  );
}
