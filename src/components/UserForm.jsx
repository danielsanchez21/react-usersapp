import { useContext, useEffect, useState } from "react"
import Swal from "sweetalert2";
import { UserContext } from "../context/UserContext";
import { useUsers } from "../hooks/useUsers";


export const UserForm = ({ userSelected, handlerCloseForm }) => {

    const { initialUserForm, handlerAddUser, errors } = useUsers();
    const [UserForm, setUserForm] = useState(initialUserForm);
    const { id, username, password, email, admin } = UserForm;
    const [checked, setChecked] = useState(UserForm.admin);
    useEffect(() => {
        setUserForm({
            ...userSelected,
            password: '',
        })
    }, [userSelected]);

    const onInputChange = ({ target }) => {
        const { name, value } = target;
        setUserForm({
            ...UserForm,
            [name]: value,
        })
    }

    const onCheckboxChange = () => {
        setChecked(!checked);
        setUserForm({
            ...UserForm,
            admin: checked,
        });
    }


    const onSubmit = (event) => {
        event.preventDefault();
        /* if (!username || (!password && id === 0) || !email) {
            Swal.fire({
                title: "Error de validacion",
                text: "Debe completar todos los campos",
                icon: "error"
            });
            return
        }
        if (!email.includes('@')) {
            Swal.fire({
                title: "Error de validacion",
                text: "El email debe ser valido",
                icon: "error"
            });
            return
        } */
        handlerAddUser(UserForm);
        // setUserForm(initialUserForm);
    }
    const onCloseForm = () => {
        handlerCloseForm();
        setUserForm(initialUserForm);
    }
    return (
        <form onSubmit={onSubmit}>
            <input className="form-control my-3 w-75" placeholder="username" name="username" value={username}
                onChange={onInputChange} /> <p className="text-danger">{errors?.username}</p>
            {id > 0 || <input className="form-control my-3 w-75" type="password" placeholder="password" name="password"
                value={password} onChange={onInputChange} />
            } <p className="text-danger">{errors?.password}</p>

            <input className="form-control my-3 w-75" placeholder="email" name="email" value={email}
                onChange={onInputChange} /> <p className="text-danger">{errors?.email}</p>

            <div className="my-3 form-check">
                <input type="checkbox" name="admin" checked={admin}
                    className="form-check-input" onChange={onCheckboxChange} />
                    <label className="form-check-label">Admin</label>
            </div>

            <input type="hidden" name="id" value={id}></input>
            <button className="btn btn-primary" type="submit">{id > 0 ? 'Editar' : 'Crear'}</button>

            {!handlerCloseForm || <button type="button" className="btn btn-primary mx-2" onClick={() => onCloseForm()}>Cerrar</button>
            }
        </form>
    )
}