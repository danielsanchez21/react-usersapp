import { createSlice } from "@reduxjs/toolkit";
const initialLogin = JSON.parse(sessionStorage.getItem("login")) || {
    isAuth: false,
    isAdmin: false,
    user: undefined,
    isLoginLoading: false,
}
export const authSlice = createSlice({
    name: 'auth',
    initialState: initialLogin,
    reducers: {
        onLogin: (state, action) => {
            state.isAuth = true;
            state.isAdmin = action.payload.isAdmin;
            state.user = action.payload.user;
            state.isLoginLoading= false;
        },
        onLogout: (state, action) => {
            state.isAuth = false;
            state.isAdmin = false;
            state.user = undefined;
        },
        onIntLogin :(state)=>{
            state.isLoginLoading = true;
        }
    },

});

export const { onLogin, onLogout,onIntLogin } = authSlice.actions;