import { configureStore } from "@reduxjs/toolkit";
import favouritesReducer from "./slices/favouritesSlice"
import filterReducer from "./slices/filterSlice"


export const store = configureStore({
    reducer : {
       favourites : favouritesReducer,
       filters : filterReducer
    },
});