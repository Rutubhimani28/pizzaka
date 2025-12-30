import { createSlice } from "@reduxjs/toolkit";

const CountSlice = createSlice({
    name: "count",
    initialState: {
        count: 0
    },
    reducers: {
        increment: (state, action) => ({ ...state, count: state.count + action.payload }),
        decrement: (state, action) => ({ ...state, count: state.count - action.payload })
    }
})

export const { increment, decrement } = CountSlice.actions
export default CountSlice.reducer