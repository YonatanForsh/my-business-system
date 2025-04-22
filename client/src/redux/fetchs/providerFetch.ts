import { createAsyncThunk } from "@reduxjs/toolkit";
import { ProviderRequest, ProviderResponse } from "../types/IProvider";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'person';

export const fetchAddProvider = createAsyncThunk<ProviderResponse, ProviderRequest>("provider/create",
    async (provider: ProviderRequest, thunkApi) => {
        try {
            console.log(provider)
            const answer = await fetch(
                `${BASE_URL}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...provider, role: "provider" })
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('הוספת ספק נכשלה');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`הוספת ספק נכשלה : ${error}`);
        }
    } 
);

export const fetchGetUserProviders = createAsyncThunk<ProviderResponse[], string>("provider/get",
    async (userId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${userId}/provider`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('טעינת ספקים נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת ספקים נכשלה : ${error}`);
        }
    }
);

export const fetchUpdateProvider = createAsyncThunk<ProviderResponse, { providerId: string, provider: ProviderRequest }>("provider/update",
    async (providerDetails: {providerId: string, provider: ProviderRequest}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${providerDetails.providerId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(providerDetails.provider)
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('עדכון ספק נכשל');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`עדכון ספק נכשל : ${error}`);
        }
    }
);

export const fetchDeleteProvider = createAsyncThunk<ProviderResponse, string>("provider/delete",
    async (providerId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${providerId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('מחיקת ספק נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת ספק נכשלה : ${error}`);
        }
    }
);
