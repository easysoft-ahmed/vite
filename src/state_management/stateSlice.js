import { createSlice } from "@reduxjs/toolkit";


const stateSlice = createSlice({
    name: "state",
    initialState: {
        value: "init"
    },
    reducers: {
        open_menu: state => { state.value = "open" },
        close_menu: state => { state.value = "close" },

    }
})


export const { open_menu, close_menu } = stateSlice.actions

export default stateSlice.reducer