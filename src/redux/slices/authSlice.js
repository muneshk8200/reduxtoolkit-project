import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    data: '',
    islogin: false
};
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.data = action.payload;
            state.islogin = true
        },
        logout: (state) => {
            state.data = '';
            state.islogin = false
        }
    }
})

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;