import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { customerState, DataStatus } from "../types/statesTypes";
import {
  fetchAddCustomer,
  fetchDeleteCustomer,
  fetchGetUserCustomers,
  fetchUpdateCustomer,
} from "../fetchs/customerFetch";
import { CustomerResponse } from "../types/ICustomer";

const initialCustomerState: customerState = {
  error: null,
  status: DataStatus.IDLE,
  customers: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState: initialCustomerState,
  reducers: {},
  extraReducers(builder: ActionReducerMapBuilder<customerState>) {
    builder
      .addCase(fetchAddCustomer.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.customers?.push(action.payload as unknown as CustomerResponse);
      })
      .addCase(fetchGetUserCustomers.pending, (state) => {
        state.status = DataStatus.LOADING;
        state.error = null;
        state.customers = null;
      })
      .addCase(fetchGetUserCustomers.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.customers = action.payload as unknown as CustomerResponse[];
      })
      .addCase(fetchUpdateCustomer.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        const index =
          state.customers?.findIndex(
            (customer) => customer._id === action.payload._id
          ) || -1;
        if (index !== -1 && state.customers) {
          state.customers[index] = action.payload;
        }
      })
      .addCase(fetchDeleteCustomer.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.customers = (state.customers ?? []).filter(
          (customer) => customer._id !== action.payload._id
        );
      });
  },
});

export default customerSlice;
