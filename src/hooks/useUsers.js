import { useContext, useReducer, useState } from "react";
import { usersReducer } from "../reducers/usersReducer.js";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { findAll, findAllPages, remove, save, update } from "../services/UserService.js";
import { AuthContext } from "../auth/context/AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { loadingError, initialUserForm, addUser, loadinguser, onCloseForm, onOpenForm, onUserSelectedForm, removeUser, updateUser } from "../store/slices/users/userSlice.js";
import { useAuth } from "../auth/hooks/useAuth.js";



export const useUsers = () => {

    //const [users, dispatch] = useReducer(usersReducer, initialUsers);

    const { users, userSelected, visibleForm, errors, isLoading, paginator } = useSelector(state => state.users);
    const dispatch = useDispatch();

    // const [userSelected, setUserSelected] = useState(initialUserForm);
    //const [visibleForm, setVisibleForm] = useState(false);

    const navigate = useNavigate();

    const { login, handlerLogout } = useAuth();
    const getUsers = async (page = 0) => {

        try {
            const result = await findAllPages(page);
            dispatch(loadinguser(result.data));
        } catch (error) {

            if (error.response?.status == 401) {
                handlerLogout()
            }
            throw error
        }


    }


    const handlerAddUser = async (user) => {
        if (!login.isAdmin) return;

        let response;
        try {

            if (user.id === 0) {
                response = await save(user);
                dispatch(addUser(response.data))
            } else {
                response = await update(user);
                dispatch(updateUser(response.data))
            }



            Swal.fire(
                (user.id === 0) ?
                    'Usuario Creado' :
                    'Usuario Actualizado',
                (user.id === 0) ?
                    'El usuario ha sido creado con exito!' :
                    'El usuario ha sido actualizado con exito!',
                'success'
            );
            handlerCloseForm();
            navigate('/users');
        } catch (error) {
            if (error.response && error.response.status == 400) {
                dispatch(loadingError(error.response.data));
            } else if (error.response && error.response.status == 500 && error.response.data?.message?.includes('constraint')) {
                if (error.response.data?.message?.includes('UK_username')) {

                    dispatch(loadingError({ username: 'El username ya existe!' }));
                }
                if (error.response.data?.message?.includes('UK_emaill')) {

                    dispatch(loadingError({ email: 'El email ya existe!' }));
                }
                else if (error.response?.status == 401) {
                    throw error;
                    handlerLogout();
                }
            } else {
                throw error;
            }
        }
    }

    const handlerRemoveUser = (id) => {
        // console.log(id);

        Swal.fire({
            title: 'Esta seguro que desea eliminar?',
            text: "Cuidado el usuario sera eliminado!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Si, eliminar!'
        }).then(async (result) => {
            if (result.isConfirmed) {

                try {
                    await remove(id);
                    dispatch(removeUser(id))

                    Swal.fire(
                        'Usuario Eliminado!',
                        'El usuario ha sido eliminado con exito!',
                        'success'
                    )
                } catch (error) {


                    if (error.response?.status == 401) {
                        handlerLogout()
                    }

                }

            }
        })

    }

    const handlerUserSelectedForm = (user) => {


        dispatch(onUserSelectedForm({ ...user }));
    }

    const handlerOpenForm = () => {
        dispatch(onOpenForm());
    }

    const handlerCloseForm = () => {
        dispatch(onCloseForm());
        dispatch(loadingError({}));
    }
    return {
        users,
        userSelected,
        initialUserForm,
        visibleForm,
        errors,
        isLoading,
        paginator,
        handlerAddUser,
        handlerRemoveUser,
        handlerUserSelectedForm,
        handlerOpenForm,
        handlerCloseForm,
        getUsers,
    }
}