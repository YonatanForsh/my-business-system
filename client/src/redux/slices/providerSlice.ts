import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { providerState, DataStatus } from "../types/statesTypes";
import { ProviderResponse } from "../types/IProvider";
import { fetchAddProvider, fetchDeleteProvider, fetchGetUserProviders, fetchUpdateProvider } from "../fetchs/providerFetch";

const initialProviderState: providerState = {
  error: null,
  status: DataStatus.IDLE,
  providers: null,
};

const providerSlice = createSlice({
  name: "provider",
  initialState: initialProviderState,
  reducers: {},
  extraReducers(builder: ActionReducerMapBuilder<providerState>) {
    builder
      .addCase(fetchAddProvider.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.providers?.push(action.payload as unknown as ProviderResponse);
      })
      .addCase(fetchGetUserProviders.pending, (state) => {
        state.status = DataStatus.LOADING;
        state.error = null;
        state.providers = null;
      })
      .addCase(fetchGetUserProviders.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.providers = action.payload as unknown as ProviderResponse[];
      })
      .addCase(fetchUpdateProvider.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        const index =
          state.providers?.findIndex(
            (provider) => provider._id === action.payload._id
          ) || -1;
        if (index !== -1 && state.providers) {
          state.providers[index] = action.payload;
        }
      })
      .addCase(fetchDeleteProvider.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.providers = (state.providers ?? []).filter(
          (provider) => provider._id !== action.payload._id
        );
      });
  },
});

export default providerSlice;
