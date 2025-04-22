import { fetchAddProduct, fetchDeleteProduct } from "../../redux/fetchs/productFetch";
import { fetchAddCustomer, fetchDeleteCustomer } from "../../redux/fetchs/customerFetch";
import { fetchAddProvider, fetchDeleteProvider } from "../../redux/fetchs/providerFetch";

export const addActionsMap = {
  products: fetchAddProduct,
  customers: fetchAddCustomer,
  providers: fetchAddProvider,
};

export const deleteActionsMap = {
  products: fetchDeleteProduct,
  customers: fetchDeleteCustomer,
  providers: fetchDeleteProvider,
};