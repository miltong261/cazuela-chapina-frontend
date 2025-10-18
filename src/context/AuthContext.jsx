import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) fetchMe();
  }, [token]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    setToken(data.token);
    localStorage.setItem("token", data.token);
    await fetchMe();
    navigate("/");
  };

  const fetchMe = async () => {
    if (!token) return;
    try {
      const { data } = await api.get("/auth/me");
      setUser(data);
    } catch (err) {
      console.error(err);
      logout();
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isAdmin = () => user?.rol === "Administrador";
  const isSupervisor = () => user?.rol === "Supervisor";
  const isVendedor = () => user?.rol === "Vendedor";

  return (
    <AuthContext.Provider
      value={{ token, user, login, logout, isAdmin, isSupervisor, isVendedor }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
