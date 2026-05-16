import {weatherReducer} from "../reducers/weatherReducer.js";
import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {thunk} from "redux-thunk";

const initialState = {
    weatherInfo: {},
    message: 'Enter city name'
}

export const store = createStore(weatherReducer, initialState,
    applyMiddleware(thunk));