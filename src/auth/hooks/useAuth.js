import { loginReducer } from "../reducers/loginReducer.js";
import { useReducer } from "react";
import Swal from "sweetalert2";
import { loginUser } from "../services/authService.js";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { onLogin, onLogout, onIntLogin } from "../../store/slices/users/Auth/authSlice.js";


export const useAuth = () => {
    // const [login, dispatch] = useReducer(loginReducer, initialLogin);

    const dispatch = useDispatch();
    const { user, isAdmin, isAuth } = useSelector(state => state.auth);
    const navigate = useNavigate();

    const handlerLogin = async ({ username, password }) => {
        try {


            dispatch(onIntLogin());
            const response = await loginUser({ username, password });

            const token = response.data.token;
            const claims = JSON.parse(window.atob(token.split(".")[1]));
            console.log(claims);
            const user = { username: response.data.username };

            dispatch(onLogin({
                user,
                isAdmin: claims.isAdmin,
            },
            ));

            sessionStorage.setItem(
                "login",
                JSON.stringify({
                    isAuth: true,
                    isAdmin: claims.isAdmin,
                    user,
                })
            );

            sessionStorage.setItem("token", `Bearer ${token}`);

            navigate("/users");
        } catch (error) {
            dispatch(onLogout());
            if (error.response?.status === 401) {
                Swal.fire(
                    "Error login",
                    "Username o password inválidos",
                    "error"
                );

            } else if (error.response?.status === 403) {
                Swal.fire(
                    "Error login",
                    "No tiene acceso al recurso",
                    "error"
                );
            } else {
                throw error;
            }
        }
    };

    const handlerLogout = () => {
        dispatch(onLogout());

        sessionStorage.removeItem("login");
        sessionStorage.removeItem("token");
        sessionStorage.clear();
    };

    return {
        login: { user, isAdmin, isAuth },
        handlerLogin,
        handlerLogout,
    };
};