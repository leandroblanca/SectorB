import { FiLogIn } from "react-icons/fi";
import "../auth/Auth.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api.js";
import { toast } from "react-toastify";
import useAuthStore from "../../components/store/authStore";
import { emailError } from "../../constants/formValidation.js";

function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = emailError(formData.email);
    if (message) {
      toast.error(message);
      return;
    }
    try {
      const response = await api.post(
        "/auth/login",
        formData,
      );
      login(
        response.data.user,
        response.data.token
      )
      toast.success("Bienvenido!")
      if (response.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } catch (error) {
        if (error.response) {
            toast.error(error.response.data.message);
        } else {
            toast.error("No se pudo conectar con el servidor");
        }
      
      
    }
  };
  return (
    <main className="login-page">
      <div className="login-container">
        <h1>SectorB</h1>
        <h2>Bienvenido</h2>

        <p>Introduce tu gmail y contraseña para entrar</p>

        <form onSubmit={handleSubmit}>
          <div>
            <label> Email </label>
            <input
              type="email"
              name="email"
              required maxLength={254} autoComplete="email"
              placeholder="leoblank@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              required maxLength={72} autoComplete="current-password"
              placeholder="*******"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit"><FiLogIn className="ui-icon" aria-hidden="true" /> Entrar</button>
        </form>
        <p>
          No tengo una cuenta
          <Link to="/register" className="login-link">
            Registrate
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
