import { createAction, createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const favouriteSlice = createSlice({
    name: "favourites",
    initialState: {
        items: JSON.parse(localStorage.getItem("eventsphere_favourites")) || []
    },     // object,array,boolean
    reducers: {
        toggleFavourites(state, action) {
            const event = action.payload;
            const existingEvent = state.items.find(
                (e) => (e.id || e._id) === (event.id || event._id)
            )
            if (existingEvent) {
                state.items = state.items.filter((e) =>
                    (e.id || e._id) !== (event.id || event._id)
                )
            } else {
                state.items.push(action.payload)
            }

            localStorage.setItem("eventsphere_favourites", JSON.stringify(state.items))
        },
        removeFavourites(state) { },
        clearFavourites(state) {
            state.items = []
            localStorage.clear("eventsphere_favourites")
        }
    }
});



export const { clearFavourites, toggleFavourites, removeFavourites } = favouriteSlice.actions // update the state

export default favouriteSlice.reducer // connect with store