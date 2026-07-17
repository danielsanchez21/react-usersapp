
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './auth/pages/LoginPage';
import { UserRoutes } from './routes/UserRoutes';
import { useContext } from 'react';
import { AuthContext } from './auth/context/AuthContext';
import { useAuth } from './auth/hooks/useAuth';
import { useSelector } from 'react-redux';

export const AppRoutes = () => {

    const { isAuth,isLoginLoading } = useSelector(state => state.auth);

    if(isLoginLoading){
        <div className='container my-4 text-center'>
            <div className='spinner-border text-secondary' role='status'>
                <span className='visually-hidden'>Loading...</span>
            </div>
        </div>
    }
    return (
        <Routes>
            {
                isAuth
                    ? (
                        <Route path='/*' element={<UserRoutes />} />
                    )
                    : <>
                        <Route path='/login'
                            element={<LoginPage />} />
                        <Route path='/*' element={<Navigate to="/login" />} />
                    </>

            }
        </Routes>
    );
}