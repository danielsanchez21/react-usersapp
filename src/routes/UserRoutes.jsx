import { Navigate, Route, Routes } from "react-router-dom";
import { UsersPage } from "../pages/UsersPage.jsx";
import { Navbar } from "../components/layout/Navbar.jsx";
import { RegisterPage } from "../pages/RegisterPage.jsx";
import { UserProvider } from "../context/UserProvider.jsx";
import { useContext } from "react";
import { AuthContext } from "../auth/context/AuthContext.jsx";
import { useAuth } from "../auth/hooks/useAuth.js";
import { useSelector } from "react-redux";


export const UserRoutes = () => {


    const { isAdmin } = useSelector(state => state.auth);

    return (
        <>

            <Navbar />
            <Routes>
                <Route path="users" element={<UsersPage />} />
                  <Route path="users/page/:page" element={<UsersPage />} />
                {!isAdmin || <>
                    <Route path="users/register" element={<RegisterPage />} />

                    <Route path="users/edit/:id" element={<RegisterPage />} />

                </>}

                <Route path="/" element={<Navigate to="/users" />} />
            </Routes>

        </>
    );
}