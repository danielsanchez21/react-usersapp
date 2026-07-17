import { useContext } from "react";
import { UserForm } from "./UserForm.jsx";
import { UserContext } from "../context/UserContext.jsx";
import { useUsers } from "../hooks/useUsers.js";

export const UserModalForm = () => {

    const { userSelected,
        handlerCloseForm } = useUsers();

    return (
        <div className="modal" tabIndex="-1" style={{ display: 'block' }}>
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            {userSelected.id > 0 ? 'Editar' : 'Crear'} Modal Usuarios
                        </h5>
                    </div>
                    <div className="modal-body">
                        <UserForm                            
                            userSelected={userSelected}                           
                            handlerCloseForm={handlerCloseForm}

                        />
                    </div>
                </div>
            </div>
        </div>
    )
}