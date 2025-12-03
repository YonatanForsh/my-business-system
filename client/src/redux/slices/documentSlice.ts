import { createSlice, ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { DataStatus, documentState } from "../../types/statesTypes";
import {
  fetchAddDocument,
  fetchChangeDocumentStatus,
  fetchDeleteDocument,
  fetchGetUserDocuments,
  fetchUpdateDocument,
} from "../fetchs/documentFetch";
import { DocumentResponse } from "../../types/IDocument";

const initialDocumentState: documentState = {
  error: null,
  status: DataStatus.IDLE,
  documents: [],
};

const documentSlice = createSlice({
  name: "document",
  initialState: initialDocumentState,
  reducers: {},
  extraReducers(builder: ActionReducerMapBuilder<documentState>) {
    builder
      .addCase(fetchAddDocument.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.documents?.push(action.payload as unknown as DocumentResponse);
      })
      .addCase(fetchGetUserDocuments.pending, (state) => {
        state.status = DataStatus.LOADING;
        state.error = null;
        state.documents = [];
      })
      .addCase(fetchGetUserDocuments.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.documents = action.payload as unknown as DocumentResponse[];
      })
      .addCase(fetchUpdateDocument.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        if (!state.documents) return;
        state.documents = state.documents.map((doc) =>
          doc._id === action.payload._id ? action.payload : doc
        );
      })
      .addCase(fetchChangeDocumentStatus.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        if (!state.documents) return;
        state.documents = state.documents.map((doc) =>
          doc._id === action.payload._id ? action.payload : doc
        );
      })
      .addCase(fetchDeleteDocument.fulfilled, (state, action) => {
        state.status = DataStatus.SUCCESS;
        state.error = null;
        state.documents = (state.documents ?? []).filter(
          (document) => document._id !== action.payload._id
        );
      });
  },
});

export default documentSlice;
