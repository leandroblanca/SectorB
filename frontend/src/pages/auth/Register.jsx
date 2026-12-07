import { FiUserPlus } from "react-icons/fi";
import { useState } from "react";
import "../auth/Auth.css";
import {Link, useNavigate} from "react-router-dom";
import api from "../../services/api.js";
import { toast } from "react-toastify";
import { emailError, nameError, NAME_PATTERN, passwordError } from "../../constants/formValidation.js";



function Register() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        lastname: "",
        email: "",
        password: "",
        repeatPassword:"",
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        const message = nameError(formData.name, "El nombre", 3, 30) ||
            nameError(formData.lastname, "El apellido", 3, 30) ||
            emailError(formData.email) || passwordError(formData.password, 20) ||
            (formData.password !== formData.repeatPassword && "Las contraseñas no coinciden.");
        if (message) {
            toast.error(message);
            return;
        }
        try {
            const response = await api.post("/auth/register",
                formData
            )
            toast.success(response.data.message)
            navigate("/login")
        } catch (error) {
            if (error.response) {
                toast.error(error.response.data.message)
            }else{
                toast.error(" No se pudo conectar al servidor ")
            }
        }
    }
    return (
        <main className="login-page">
            <div className="login-container">
                <h1>SectorB</h1>
                <h2>Bienvenido</h2>

                <p>Registrate para iniciar sesion </p>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label> Nombre </label>
                        <input type="text"
                        placeholder="Leandro"
                        name="name"
                        required minLength={3} maxLength={30} pattern={NAME_PATTERN}
                        autoComplete="given-name"
                        onChange={handleChange}
                         />
                    </div>
                    <div>
                        <label> Apellido </label>
                        <input type="text"
                        placeholder="Blanca"
                        name="lastname"
                        required minLength={3} maxLength={30} pattern={NAME_PATTERN}
                        autoComplete="family-name"
                        onChange={handleChange}
                         />
                    </div>
                    <div>
                        <label> Email </label>
                        <input type="email"
                        name="email"
                        required maxLength={254} autoComplete="email"
                        placeholder="leoblank@gmail.com"
                        onChange={handleChange}
                         />
                    </div>
                    <div>
                        <label>Contraseña</label>
                        <input type="password"
                         name="password"
                         required minLength={8} maxLength={20} autoComplete="new-password"
                         placeholder="*******"
                         onChange={handleChange}
                         />
                    </div>
                    <div>
                        <label>Repetir Contraseña</label>
                        <input type="password"
                         name="repeatPassword"
                         required minLength={8} maxLength={20} autoComplete="new-password"
                         placeholder="*******"
                         onChange={handleChange}
                         />
                    </div>
                    <button type="submit">
                        <FiUserPlus className="ui-icon" aria-hidden="true" /> Entrar
                    </button>
                </form>
                <p>No tengo una cuenta<Link to="/login" className="login-link">Login</Link></p>
            </div>
        </main>
    );
}

export default Register;
