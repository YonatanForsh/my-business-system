import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { ProductRequest, ProductResponse } from "../../redux/types/IProduct";
import DataTable from "../table/GenericTable";
import {
  fetchAddProduct,
  fetchDeleteProduct,
  fetchUpdateProduct,
} from "../../redux/fetchs/productFetch";
import { generateColumns } from "../../utils/tableUtils";

export default function Stock() {
  const dispatch = useStoreDispatch();
  const products = useStoreSelector((state) => state.product.products);

  return (
    <>
      <h2>מלאי</h2>
      <DataTable<ProductResponse, ProductRequest>
        data={products}
        columns={generateColumns(products)}
        onSave={(product) => dispatch(fetchAddProduct(product))}
        onUpdate={(product) => dispatch(fetchUpdateProduct({ product }))}
        onDelete={(id) => dispatch(fetchDeleteProduct(id))}
      ></DataTable>
    </>
  );
}
