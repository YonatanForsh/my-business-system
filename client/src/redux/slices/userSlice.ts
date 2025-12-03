import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { DataStatus, userState } from "../../types/statesTypes";
import {
  fetchDeleteUser,
  fetchLogin,
  fetchUpdateUser,
} from "../fetchs/userFetch";
import { UserResponse } from "../../types/IUser";

const initialUserState: userState = {
  error: null,
  status: DataStatus.IDLE,
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState: initialUserState,
  reducers: {
    logout: (state) => {
      state.user = null;
    },
  },
  extraReducers(builder: ActionReducerMapBuilder<userState>) {
    builder
      .addCase(fetchLogin.pending, (state) => {
        state.status = DataStatus.LOADING;
        state.error = null;
        state.user = null;
      })
      .addCase(fetchLogin.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.user = action.payload as unknown as UserResponse;
      })
      .addCase(fetchLogin.rejected, (state, action) => {
        state.status = DataStatus.FAILED;
        state.error = action.error as string;
        state.user = null;
      })
      .addCase(fetchUpdateUser.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.user = { ...state.user, ...action.payload };
      })
      .addCase(fetchDeleteUser.fulfilled, (state) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.user = null;
      });
  },
});

export default userSlice;
