import { useState } from "react";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import {
  handleAddCustomer,
  handleAddProduct,
  handleAddProvider,
} from "../../utils/addFunction";
import { CustomerForm } from "../../redux/types/ICustomer";
import { fetchAddCustomer } from "../../redux/fetchs/customerFetch";
import { ProviderForm } from "../../redux/types/IProvider";
import { fetchAddProvider } from "../../redux/fetchs/providerFetch";
import { ProductForm } from "../../redux/types/IProduct";
import { fetchAddProduct } from "../../redux/fetchs/productFetch";
import { Field } from "./popupFileds";
// import { addActionsMap } from "./actionsMap";

interface AddComponentProps {
  objType:  string;
  fields: Field[];
}

export default function AddComponent({ objType, fields }: AddComponentProps) {
  const dispatch = useStoreDispatch();
  const user = useStoreSelector((state) => state.user.user);
  const providers = useStoreSelector((state) => state.provider.providers);
  const [formdata, setFormdata] = useState<Record<string, string | number>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // const addAction = addActionsMap[objType];
    // const obj = {...formdata, user?._id}
    // dispatch(addAction(obj))
    switch (objType) {
      case "customers": {
        const customer = await handleAddCustomer(
          user?._id || "",
          formdata as unknown as CustomerForm
        );
        dispatch(fetchAddCustomer(customer));
        break;
      }
      case "providers": {
        const provider = await handleAddProvider(
          user?._id || "",
          formdata as unknown as ProviderForm
        );
        dispatch(fetchAddProvider(provider));
        break;
      }
      case "products": {
        const product = await handleAddProduct(
          user?._id || "",
          formdata as unknown as ProductForm
        );
        dispatch(fetchAddProduct(product));
        break;
      }
      default:
        console.log("סוג אובייקט לא מוכר");
    }
  };

  return (
    <div className="add-form">
      {fields.map((field) => (
        <div key={field.key}>
          <label>{field.title}</label>
          {field.key === "provider" ? (
            <select
              onChange={(e) =>
                setFormdata({ ...formdata, [field.key]: e.target.value })
              }
              required
            >
              <option value="" disabled selected>
                בחר ספק
              </option>
              {providers.map((provider) => (
                <option key={provider._id} value={provider._id}>
                  {provider.name}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              value={formdata[field.key] || ""}
              onChange={(e) => {
                if (field.type === "number" && Number(e.target.value) < 0)
                  return;
                setFormdata({ ...formdata, [field.key]: e.target.value });
              }}
              required
            />
          )}
        </div>
      ))}
      <button type="submit" className="addBtn" onClick={handleSubmit}>
        שמירה
      </button>
    </div>
  );
}
