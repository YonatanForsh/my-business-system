import { createAsyncThunk } from "@reduxjs/toolkit";
import { DocumentRequest, DocumentResponse } from "../types/IDocument";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'document';

export const fetchAddDocument = createAsyncThunk<DocumentResponse, DocumentRequest>("document/create",
    async (document: DocumentRequest, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(document)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('יצירת מסמך נכשלה');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`יצירת מסמך נכשלה : ${error}`);
        }
    }
);

export const fetchGetUserDocuments = createAsyncThunk<DocumentResponse[], string>("document/get",
    async (userId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${userId}`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('טעינת המסמכים נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת המסמכים נכשלה : ${error}`);
        }
    } 
);

export const fetchGetUserDocumentsByType = createAsyncThunk<DocumentResponse[], { userId: string, type: string }>("document/getByType",
    async (orderDetails: {userId: string, type: string}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${orderDetails.userId}/${orderDetails.type}`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('טעינת המסמכים נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת המסמכים נכשלה : ${error}`);
        }
    } 
);

export const fetchUpdateDocument = createAsyncThunk<DocumentResponse, { documentId: string, document: DocumentRequest}>("document/update",
    async (documentDetails: {documentId: string, document: DocumentRequest}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${documentDetails.documentId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(documentDetails.document)
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('עדכון מסמך נכשל');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`עדכון מסמך נכשל : ${error}`);
        }
    }
);

export const fetchChangeDocumentStatus = createAsyncThunk<DocumentResponse, {documentId: string, status: string}>("document/changeStatus",
    async (documentDetails: {documentId: string, status: string}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${documentDetails.documentId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status: documentDetails.status })
                }
            )
            if (answer.status != 200) {
                return thunkApi.rejectWithValue('עדכון מסמך נכשל');
            }
            return await answer.json();
        } catch (error) {
            return thunkApi.rejectWithValue(`עדכון מסמך נכשל : ${error}`);
        }
    }
);

export const fetchDeleteDocument = createAsyncThunk<DocumentResponse, string>("document/delete",
    async (documentId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${documentId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('מחיקת מסמך נכשלה');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת מסמך נכשלה : ${error}`);
        }
    }
);
