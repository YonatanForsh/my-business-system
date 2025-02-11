import { createAsyncThunk } from "@reduxjs/toolkit";
import { IDocument } from "../types/IDocument";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'document';

export const fetchAddDocument = createAsyncThunk("document",
    async (document: IDocument, thunkApi) => {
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

export const fetchGetUserDocuments = createAsyncThunk("document",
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

export const fetchGetUserDocumentsByType = createAsyncThunk("document",
    async (orderDetails: { userId: string, type: string }, thunkApi) => {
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

export const fetchUpdateDocument = createAsyncThunk("document",
    async (documentDetails: {documentId: string, document: IDocument}, thunkApi) => {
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

export const fetchDeleteDocument = createAsyncThunk("document",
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
