import { useState } from "react";
import api from "../api/axiosConfig";

function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const res = await api.post("/auth/register", {
        nombre,
        email,
        password,
      });
      console.log("Usuario registrado:", res.data);
      alert("Registro exitoso");
      // Aquí podrías redirigir al login o limpiar el formulario
    } catch (err) {
      console.error("Error al registrar:", err);
      alert("Hubo un error al registrar el usuario");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Registro de usuario</h2>
      <form onSubmit={handleRegister}>
        <div>
          <label>Nombre completo:</label><br />
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div>
          <label>Correo electrónico:</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div>
          <label>Contraseña:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div>
          <label>Confirmar contraseña:</label><br />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <button type="submit" style={{ marginTop: 10, padding: 10, width: "100%" }}>
          Registrarse
        </button>
      </form>
    </div>
  );
}

export default Register;