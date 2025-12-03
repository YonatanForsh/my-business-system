import React, { useState } from 'react';
import { useStoreSelector } from '../../redux/store';
import { columnTranslations } from '../../utils/tableUtils';
import { FieldDefinition } from '../../utils/itemsUtils';
import { WithId } from '../table/GenericTable';

interface UpdateItemProps<T> {
  fields: FieldDefinition<T>[]
  onUpdate: (object: T) => void
  onDelete: (id: string) => void
  item: T;
}

export default function UpdateItem<T extends WithId>({
  fields,
  item,
  onUpdate,
  onDelete
}: UpdateItemProps<T>) {
  const providers = useStoreSelector(state => state.provider.providers);
  const excludedFields = ['_id', '__v', 'transactions'];

  const initialFormData = {
    ...item,
    ...(('provider' in item && item.provider !== undefined) && {
      provider:
        providers.find((p) => p.name === item.provider)?._id ||
        item.provider ||
        '',
    }),
  };

  const [formData, setFormData] = useState<T>(initialFormData as T);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (key: keyof T, value: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: typeof prev[key] === 'number'
        ? Number(value) as T[keyof T]
        : value as T[keyof T]
    }));
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    fields.forEach((field) => {
      const key = field.key;
      const value = formData[key as keyof T];
      const stringValue = String(value);
      if (!key || key === "note" || key === "address") return;

      if (typeof value === 'string' && value.trim() === '')
      {
        newErrors[key as string] = 'שדה חובה';
        return;
      }
      
      if (String(key).toLowerCase().includes('email')) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(stringValue)) {
          newErrors[key as string] = 'כתובת אימייל לא תקינה';
        }
      }

      if (String(key).toLowerCase().includes('phone')) {
        const phoneRegex = /^\d{9,10}$/;
        if (!phoneRegex.test(stringValue)) {
          newErrors[key as string] = 'מספר טלפון לא תקין';
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onUpdate(formData);
  };

  return (
    <div className="update-item-container">
      <h2>עריכת פריט</h2>
      <form onSubmit={handleSubmit} className="update-item-form">
        {fields
          .filter(field => !excludedFields.includes(field.key as string))
          .map((field) => (
            <div key={field.key as string} className="update-item-field">
              <label htmlFor={field.key as string}>
                {columnTranslations[field.key as string] || field.label || String(field.key)}
              </label>
              {field.key === 'provider' ? (
                <select
                  id={field.key as string}
                  value={String(formData[field.key])}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                >
                  {providers.map((provider) => (
                    <option key={provider._id} value={provider._id}>
                      {provider.name}
                    </option>
                  ))}
                </select>
              ) :  (
                  <input
                    id={field.key as string}
                    value={String(formData[field.key])}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                  />
                )
              }
              {errors[field.key as string] && (
                <div className="error-message">{errors[field.key as string]}</div>
              )}
            </div>
          ))}
        <div className="update-item-button-container">
          <button className='save-button' type="submit">✔️ שמירה</button>
          {/* <button className='save-butto4n' onClick={() => onDelete(item._id)}>❌ מחיקה</button> */}
        </div>
      </form>
    </div>
  );
}
