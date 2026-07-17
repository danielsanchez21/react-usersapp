
import { UsersList } from "../components/UsersList"
import { UserModalForm } from "../components/UserModalForm.jsx";
import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext.jsx";
import { AuthContext } from "../auth/context/AuthContext.jsx";
import { useUsers } from "../hooks/useUsers.js";
import { useAuth } from "../auth/hooks/useAuth.js";
import { useParams } from "react-router-dom";
import { Paginator } from "../components/Paginator.jsx";



export const UsersPage = () => {


    const { page } = useParams();
    const {

        users,
        visibleForm,
        handlerOpenForm,
        getUsers,
        isLoading,
        paginator,
    } = useUsers();

    const { login } = useAuth();

    useEffect(() => {
        getUsers(page)
    }, [, page]);

    if (isLoading) {
        return (
            <div className="container my-4">
                <div className="spinner-border text-warning" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }
    return (
        <>
            {!visibleForm || <div className="abrir-modal animacion fadeIn">
                <UserModalForm />
            </div>}
            <div className="container my-4">
                <h2>User App</h2>
                <div className="row">


                    <div className="col">
                        {(visibleForm || !login.isAdmin) ||
                            <button className="btn btn-primary my-2" onClick={handlerOpenForm}>Nuevo Usuario</button>
                        }
                        {
                            users.length === 0 ?
                                <div className="alert alert-warning"> No hay usuarios en el sistema</div> :
                                <>
                                    <UsersList />

                                    <Paginator url={"/users/page"} paginator={paginator} />
                                </>

                        }

                    </div>
                </div>

            </div>
        </>
    )
}