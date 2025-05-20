import React, { useState } from 'react';
import { useStoreSelector } from '../../redux/store';
import { columnTranslations } from '../../utils/tableUtils';

interface UpdateItemProps<T> {
  item: T;
  onUpdate: (object: T) => void;
}

export default function UpdateItem<T extends { provider?: string }>({
  item,
  onUpdate
}: UpdateItemProps<T>) {
  console.log("item", item);
  const providers = useStoreSelector(state => state.provider.providers);
  const excludedFields = ['id', 'user', '_id', '__v', 'transactions', 'balance'];
  const initialFormData = {
    ...item,
    ...(item.provider !== undefined && {
      provider:
        providers.find(p => p.name === item.provider)?._id ||
        item.provider ||
        ''
    })
  };
  
  const [formData, setFormData] = useState<T>(initialFormData as T);
  const handleChange = (key: keyof T, value: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: typeof prev[key] === 'number'
        ? Number(value) as T[keyof T]
        : value as T[keyof T]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <div className="update-item-container">
      <h2>עריכת פריט</h2>
      <form onSubmit={handleSubmit} className="update-item-form">
        {(Object.keys(formData) as (keyof T)[])
          .filter((key) => !excludedFields.includes(key as string))
          .map((key) => (
            <div key={key as string} className="update-item-field">
              <label htmlFor={key as string}>{columnTranslations[key as string] || String(key)}</label>
              {key === 'provider' ? (
                <select
                  id={key as string}
                  value={String(formData[key])}
                  onChange={(e) => handleChange(key, e.target.value)}
                >
                  {providers.map((provider) => (
                    <option key={provider._id} value={provider._id}>
                      {provider.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={key as string}
                  value={String(formData[key])}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              )}
            </div>
          ))}
          <div className="update-item-button-container">
          <button className='save-button' type="submit">✔️ שמירה</button>
          </div>
      </form>
    </div>
  );
}
