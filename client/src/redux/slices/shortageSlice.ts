import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { DataStatus, shortageState } from "../types/statesTypes";
import { fetchAddShortage, fetchDeleteShortage, fetchGetUserShortage, fetchUpdateShortage } from "../fetchs/shortageFetch";
import { ShortageResponse } from "../types/IShortage";

const initialShortageState: shortageState = {
  error: null,
  status: DataStatus.IDLE,
  shortages: null,
};

const shortageSlice = createSlice({
    name: "shortage",
    initialState: initialShortageState,
    reducers: {},
    extraReducers(builder: ActionReducerMapBuilder<shortageState>) {
        builder
          .addCase(fetchAddShortage.fulfilled, (state, action) => {
            state.status = DataStatus.SUCCESS;
            state.error = null;
            state.shortages?.push(action.payload);
          })
          .addCase(fetchGetUserShortage.pending, (state) => {
            state.status = DataStatus.LOADING;
            state.error = null;
            state.shortages = null;
          })
          .addCase(fetchGetUserShortage.fulfilled, (state, action) => {
            state.status = DataStatus.SUCCESS;
            state.error = null;
            state.shortages = action.payload as unknown as ShortageResponse [];
          })
          .addCase(fetchUpdateShortage.fulfilled, (state, action) => {
            state.status = DataStatus.SUCCESS;
            state.error = null;
            const index =
              state.shortages?.findIndex(
                (shortage) => shortage._id === action.payload._id
              ) || -1;
            if (index !== -1 && state.shortages) {
              state.shortages[index] = action.payload;
            }
          })
          .addCase(fetchDeleteShortage.fulfilled, (state, action) => {
            state.status = DataStatus.SUCCESS;
            state.error = null;
            state.shortages = (state.shortages ?? []).filter(
              (shortage) => shortage._id !== action.payload._id
            );
          });
    },
});

export default shortageSlice;
