import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import userSlice from "./slices/userSlice";
import taskSlice from "./slices/taskSlice";
import productSlice from "./slices/productSlice";
import shortageSlice from "./slices/shortageSlice";
import documentSlice from "./slices/documentSlice";
import customerSlice from "./slices/customerSlice";
import providerSlice from "./slices/providerSlice";

const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    task: taskSlice.reducer,
    product: productSlice.reducer,
    shortage: shortageSlice.reducer,
    document: documentSlice.reducer,
    customer: customerSlice.reducer,
    provider: providerSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export const useStoreSelector = useSelector.withTypes<RootState>();
export type AppDispatch = typeof store.dispatch;
export const useStoreDispatch = useDispatch.withTypes<AppDispatch>();

export default store;
