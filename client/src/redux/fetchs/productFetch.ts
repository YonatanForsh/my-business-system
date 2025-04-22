import { createAsyncThunk } from "@reduxjs/toolkit";
import { ProductRequest, ProductResponse } from "../types/IProduct";

const BASE_URL = import.meta.env.VITE_BASE_URL + 'product';

export const fetchAddProduct = createAsyncThunk<ProductResponse, ProductRequest>("product/create",
    async (product: ProductRequest, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(product)
                }
            )
            if (answer.status != 201) {
                thunkApi.rejectWithValue('הוספת מוצר נכשלה');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`הוספת מוצר נכשלה : ${error}`);
        }
    } 
);

export const fetchGetUserProducts = createAsyncThunk<ProductResponse[], string>("product/get",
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
                thunkApi.rejectWithValue('טעינת המוצרים נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`טעינת המוצרים נכשלה : ${error}`);
        }
    } 
);

export const fetchUpdateProduct = createAsyncThunk<ProductResponse, { productId: string, product: ProductRequest }>("product/update",
    async (productDetails: {productId: string, product: ProductRequest}, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${productDetails.productId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(productDetails.product)
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('עדכון המוצר נכשל');
            }
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`עדכון המוצר נכשל : ${error}`);
        }
    }
);

export const fetchResetStock = createAsyncThunk<string, string>("product/resetstock",
    async (userId: string, thunkApi) => {
        try {
            const answer = await fetch(
                `${BASE_URL}/${userId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('איפוס המלאי נכשל');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`איפוס המלאי נכשל : ${error}`);
        }
    } 
);

export const fetchDeleteProduct = createAsyncThunk<ProductResponse, string>("product/delete",
    async (productId: string, thunkApi) => {
        console.log(productId);
        try {
            const answer = await fetch(
                `${BASE_URL}/${productId}`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                }
            )
            if (answer.status != 200) {
                thunkApi.rejectWithValue('מחיקת המוצר נכשלה');
            } 
            return await answer.json();
        } catch (error) {
            thunkApi.rejectWithValue(`מחיקת המוצר נכשלה : ${error}`);
        }
    }
);
