import { useState } from "react";
import api from "../api/axiosConfig";

const handleLogin = async () => {
  try {
    const res = await api.post("/auth/login", {
      email,
      password,
    });
    console.log(res.data);
  } catch (err) {
    console.error(err);
  }
};

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Iniciar sesión con: ${email} / ${password}`);
    // Aquí luego harás la llamada al backend
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit" style={{ marginTop: 10, padding: 10, width: "100%" }}>
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;
