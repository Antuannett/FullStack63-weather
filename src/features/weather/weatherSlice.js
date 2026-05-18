import {createSlice} from "@reduxjs/toolkit";

const weatherSlice = createSlice({
    name: "weather",
    initialState: {},
    reducers: {
        setWeatherInfo: (state, action) =>  action.payload,
    }
})

export const {setWeatherInfo} = weatherSlice.actions;
export default weatherSlice.reducer;