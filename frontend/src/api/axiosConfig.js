import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // aquí pon el puerto donde corre tu backend
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
