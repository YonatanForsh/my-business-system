import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { DataStatus, productState } from "../types/statesTypes";
import { ProductResponse } from "../types/IProduct";
import { fetchAddProduct, fetchDeleteProduct, fetchGetUserProducts, fetchResetStock, fetchUpdateProduct } from "../fetchs/productFetch";

const initialProductState: productState = {
  error: null,
  status: DataStatus.IDLE,
  products: [],
};

const productSlice = createSlice({
  name: "product",
  initialState: initialProductState,
  reducers: {},
  extraReducers(builder: ActionReducerMapBuilder<productState>) {
    builder
      .addCase(fetchAddProduct.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.products?.push(action.payload as unknown as ProductResponse);
      })
      .addCase(fetchGetUserProducts.pending, (state) => {
        state.status = DataStatus.LOADING;
        state.error = null;
        state.products = [];
      })
      .addCase(fetchGetUserProducts.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.products = action.payload as unknown as ProductResponse[];
      })
      .addCase(fetchUpdateProduct.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        const updatedProduct = action.payload;
        console.log("action.payload", action.payload)
        if (state.products) {
          state.products = state.products.map(product =>
            product._id === updatedProduct._id ? updatedProduct : product
          );
        }
      })
      .addCase(fetchDeleteProduct.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.products = (state.products ?? []).filter(
          (product) => product._id !== action.payload._id
        );
      })
      .addCase(fetchResetStock.fulfilled, (state) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.products = (state.products ?? []).map(product => ({
            ...product,
            count: 0
          })
      )
    });
  },
});

export default productSlice;
