import { createAsyncThunk } from "@reduxjs/toolkit";
import { ShortageRequest, ShortageResponse } from "../types/IShortage";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'shortage';

export const fetchAddShortage = createAsyncThunk<ShortageResponse, ShortageRequest>("shortage/create",
    async (shortage: ShortageRequest, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(shortage)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('הוספת חוסר נכשלה');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`הוספת חוסר נכשלה : ${error}`);
        }
    } 
);

export const fetchGetUserShortage = createAsyncThunk<ShortageResponse[], string>("shortage/get",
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
                thunkApi.rejectWithValue('טעינת החוסרים נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת החוסרים נכשלה : ${error}`);
        }
    }
);

export const fetchUpdateShortage = createAsyncThunk<ShortageResponse, { shortageId: string, shortage: ShortageRequest }>("shortage/update",
    async (shortageDetails: {shortageId: string, shortage: ShortageRequest}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${shortageDetails.shortageId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(shortageDetails.shortage)
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('עדכון חוסר נכשל');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`עדכון חוסר נכשל : ${error}`);
        }
    }
);

export const fetchDeleteShortage = createAsyncThunk<ShortageResponse, string>("shortage/delete",
    async (shortageId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${shortageId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('מחיקת חוסר נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת חוסר נכשלה : ${error}`);
        }
    }
);
