import { configureStore } from "@reduxjs/toolkit";
import CountReducer from "../slice/CountSlice";
import CartReducer from "../slice/CartSlice";
const store = configureStore({
    reducer: {
        counterDetails: CountReducer,
        cartDetails: CartReducer,
    },

})

export default store;