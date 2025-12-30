import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { constant } from "../../constant";
import AsyncStorage from "@react-native-async-storage/async-storage";



export const fetchCartData = createAsyncThunk(
    'cart/fetchCartData',
    async () => {
        const cartId = await AsyncStorage.getItem("cartId")

        try {
            const response = await axios.get(`${constant?.baseUrl}/FoodCart/view-cart?cartId=${cartId}`);
            return response;
        } catch (err) {
            console.log(err);
            throw err;
        }
    }
);

const CartSlice = createSlice({
    name: 'CartSlice',
    initialState: {
        data: [],
        isLoading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCartData.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCartData.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload || [];
            })
            .addCase(fetchCartData.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message;
            })
    }
});

export default CartSlice.reducer;