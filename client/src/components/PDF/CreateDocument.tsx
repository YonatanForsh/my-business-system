import { useState } from "react";
import PDFView from "./PDFView";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import {
  DocumentRequest,
  DocumentResponse,
  documentStatus,
  documentType,
  IRequestDocumentProduct,
  orderStatus,
} from "../../types/IDocument";
import Select from "react-select";
import {
  customComponents,
  customStyles,
  itemStyles,
} from "./createDocumentStyles";
import { fetchAddDocument } from "../../redux/fetchs/documentFetch";

export type OptionType = {
  value: string;
  label: string;
};

type ItemField = "product" | "discount" | "count";

type CreateDocumentProps = {
  type: documentType;
  documentToEdit?: DocumentResponse;
};

export default function CreateDocument({ type, documentToEdit }: CreateDocumentProps) {
  const dispatch = useStoreDispatch();
  const user = useStoreSelector((state) => state.user.user);
  const customers = useStoreSelector((state) => state.customer.customers);
  const products = useStoreSelector((state) => state.product.products);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [billTo, setBillTo] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [items, setItems] = useState([{ product: "", count: 0, discount: 0 }]);
  const [notes, setNotes] = useState("");
  const [document, setDocument] = useState<DocumentResponse | null>(null);
  const [customerError, setCustomerError] = useState(false);
  const [billToError, setBillToError] = useState(false);
  const [itemsError, setItemsError] = useState(false);
  const customerOptions = customers.map((c) => ({ value: c._id, label: c.name }));
  
  const productOptions = () =>
    products.map((p) => ({ value: p._id, label: p.name }));

  const handleItemChange = (
    index: number,
    field: ItemField,
    value: string | number
  ) => {
    const updatedItems = [...items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };
    setItems(updatedItems);
    setItemsError(false);
    if (index === updatedItems.length - 1 && field === "product" && value) {
      setItems([...updatedItems, { product: "", count: 0, discount: 0 }]);
    }
  };

  const getProduct = (id: string) => products.find((p) => p._id === id);

  const calculateRowTotal = (item: IRequestDocumentProduct) => {
    const product = getProduct(item.product);
    if (!product) return 0;
    const priceWithVAT = product.price;
    const discount = item.discount || 0;
    const quantity = item.count;
    return priceWithVAT * quantity * (1 - discount / 100);
  };

  const total = items.reduce((acc, item) => {
    const mappedItem: IRequestDocumentProduct = {
      product: item.product,
      count: item.count,
      discount: item.discount,
      isReady: false,
    };
    return acc + calculateRowTotal(mappedItem);
  }, 0);

  const subtotal = +(total / 1.18).toFixed(2);
  const vat = +(total - subtotal).toFixed(2);

  const handleDeleteItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(
      updatedItems.length > 0
        ? updatedItems
        : [{ product: "", count: 1, discount: 0 }]
    );
  };

  const handleBillTo = (name: string) => {
    setBillTo(name);
    setBillToError(false);
  };

  const handleSelectCustomer = (customer: string) => {
    setSelectedCustomer(customer);
    setCustomerError(false);
  };

  const handleSubmit = async () => {
    const hasCustomer = !!selectedCustomer;
    const hasBillTo = billTo.trim() !== "";
    const hasValidItem = items.some((item) => item.product && item.count > 0);
    setCustomerError(!hasCustomer);
    setBillToError(!hasBillTo);
    setItemsError(!hasValidItem);

    if (!hasCustomer || !hasBillTo || !hasValidItem) return;

    if (user) {
      const doc: DocumentRequest = {
        user: user._id,
        type,
        number: 0,
        date: new Date(date),
        person: selectedCustomer,
        billTo,
        documentStatus: documentStatus.produced,
        orderStatus: orderStatus.awaiting,
        productList: items
          .filter((item) => item.count >= 1)
          .map((item) => ({ ...item, isReady: false })),
        note: notes,
      };
      try {
        const res = await dispatch(fetchAddDocument(doc));
        if (res.meta.requestStatus === "fulfilled") {
          const newDocument = res.payload as DocumentResponse;
          setDocument(newDocument);
        }
      } catch (error) {
        console.error("Error creating document:", error);
      }
    }
  };
  if (document) return <PDFView document={document} />;

  return (
    <div className="create-document">
      <h2>הפק {type}</h2>
      <div className="head-create-document">
        <div className="input-with-error">
          <Select
            options={customerOptions}
            value={customerOptions.find((o) => o.value === selectedCustomer)}
            onChange={(option) => handleSelectCustomer(option?.value || "")}
            placeholder="בחר לקוח"
            styles={customStyles}
            components={customComponents}
          />
          {customerError && <p className="error-message">*יש לבחור לקוח</p>}
        </div>
        <div className="input-with-error">
          <input
            type="text"
            placeholder="חשבונית על שם..."
            value={billTo}
            onChange={(e) => handleBillTo(e.target.value)}
            className={`billTo-input ${billToError ? "input-error" : ""}`}
          />
          {billToError && (
            <p className="error-message">*יש להזין שם לחשבונית</p>
          )}
        </div>
        <div className="input-with-error date-input">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>
      <div className="list-create-document">
        <div className="item-row item-header">
          <p>תאור מוצר</p>
          <p>מחיר ליחידה</p>
          <p>כמות</p>
          <p>אחוז הנחה</p>
          <p>סה"כ שורה</p>
          <p>מחיקת מוצר</p>
        </div>
        {items.map((item, idx) => {
          const product = getProduct(item.product);
          const price = product?.price || 0;
          const mappedItem: IRequestDocumentProduct = {
            product: item.product,
            count: item.count,
            discount: item.discount,
            isReady: false,
          };
          const rowTotal = calculateRowTotal(mappedItem);

          return (
            <div key={idx} className="item-row">
              <div className="item-description">
                <Select
                  options={productOptions()}
                  value={productOptions().find((o) => o.value === item.product)}
                  onChange={(option) =>
                    handleItemChange(idx, "product", option?.value || "")
                  }
                  placeholder="בחר מוצר"
                  styles={itemStyles}
                  components={customComponents}
                />
              </div>
              <div className="item-price">₪{price.toFixed(2)}</div>
              <div className="item-quantity">
                <input
                  type="number"
                  value={item.count}
                  min="1"
                  onChange={(e) =>
                    handleItemChange(idx, "count", +e.target.value)
                  }
                />
              </div>
              <div className="item-discount">
                <input
                  type="number"
                  value={item.discount}
                  min="0"
                  max="100"
                  onChange={(e) =>
                    handleItemChange(idx, "discount", +e.target.value)
                  }
                />
              </div>
              <div className="item-total">₪{rowTotal.toFixed(2)}</div>
              <div className="item-delete">
                <button
                  className="garbage-icon-button"
                  onClick={() => handleDeleteItem(idx)}
                >
                  🗑️
                </button>
              </div>
            </div>
          );
        })}
        {itemsError && (
          <p className="error-message">
            *יש לבחור לפחות מוצר אחד עם כמות גדולה מ-0
          </p>
        )}
      </div>

      <div className="footer-create-document">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="הערות"
        ></textarea>
        <div className="document-sum">
          <div>סה"כ לפני מע"מ: {subtotal.toFixed(2)}</div>
          <div>מע"מ 18%: {vat.toFixed(2)}</div>
          <div className="font-bold">סה"כ כולל מע"מ: {total.toFixed(2)}</div>
        </div>
      </div>
      <div className="buttons-create-document">
        <button className="addBtn" onClick={handleSubmit}>
          הפק מסמך
        </button>
        <button className="addBtn" onClick={handleSubmit}>
          שמור זמנית
        </button>
        <button className="addBtn" onClick={() => window.location.href = "/documents"}>
          ביטול המסמך
        </button>
      </div>
    </div>
  );
}
