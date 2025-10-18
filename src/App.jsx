import { ArrowRightCircleIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoutes";
import { useAuth } from "./context/AuthContext";

import { Toaster } from "react-hot-toast";

import {
  ChartBarIcon,
  CloudIcon,
  CubeIcon,
  ShoppingBagIcon,
  TableCellsIcon,
  TagIcon,
  UsersIcon
} from "@heroicons/react/24/outline";

import BebidasComponent from "./components/Bebidas/BebidasComponent";
import CombosComponent from "./components/Combos/CombosComponent";
import DashboardComponent from "./components/Dashboard/DashboardComponent";
import InventarioComponent from "./components/Inventario/InventarioComponent";
import SucursalesComponent from "./components/Sucursales/SucursalesComponent";
import TamalesComponent from "./components/Tamales/TamalesComponent";
import UsuariosComponent from "./components/Usuarios/UsuariosComponent";
import VentasComponent from "./components/Ventas/VentasComponent";
import Login from "./pages/Login";

const colors = {
  primary: "bg-sky-500",
  primaryDark: "bg-blue-700",
  sidebarBg: "bg-blue-900",
  sidebarHover: "hover:bg-blue-800",
  active: "bg-sky-600",
  text: "text-white",
  background: "bg-sky-50",
};

const menuItems = [
  { name: "Dashboard", icon: ChartBarIcon, path: "/dashboard", roles: ["Administrador", "Supervisor"] },
  { name: "Tamales", icon: CloudIcon, path: "/tamales", roles: ["Administrador"] },
  { name: "Bebidas", icon: TagIcon, path: "/bebidas", roles: ["Administrador"] },
  { name: "Combos", icon: CubeIcon, path: "/combos", roles: ["Administrador"] },
  { name: "Usuarios", icon: UsersIcon, path: "/usuarios", roles: ["Administrador"] },
  { name: "Sucursales", icon: TagIcon, path: "/sucursales", roles: ["Administrador"] },
  { name: "Inventario", icon: TableCellsIcon, path: "/inventario", roles: ["Administrador","Supervisor"] },
  { name: "Ventas", icon: ShoppingBagIcon, path: "/ventas", roles: ["Administrador","Supervisor","Vendedor"] },
];

const Sidebar = ({ open, onClose, onNavigate }) => {
  const location = useLocation();
  const { user } = useAuth();

  const allowedMenu = menuItems.filter(item => user && item.roles.includes(user.rol));

  return (
    <div className={`fixed inset-y-0 left-0 z-40 w-64 ${colors.sidebarBg} ${colors.text} transform transition-transform duration-300 ease-in-out
      ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
      <div className="flex items-center justify-between px-4 py-4 border-b border-blue-800">
        <h2 className="text-lg font-semibold text-sky-300 text-center items-center">MENÚ</h2>
        <button onClick={onClose} className="md:hidden">
          <XMarkIcon className="w-6 h-6 text-sky-200" />
        </button>
      </div>

      <nav className="mt-4 space-y-1">
        {allowedMenu.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <button
              key={item.name}
              onClick={() => { onNavigate(item.path); onClose(); }}
              className={`cursor-pointer w-full flex items-center gap-3 px-5 py-3 text-left transition-colors duration-200
                ${active ? `${colors.active} text-white` : `${colors.sidebarHover} text-gray-200`}`}
            >
              <Icon className={`w-5 h-5 ${active ? "text-white" : item.color} transition-colors`} />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleNavigate = (path) => navigate(path);

  return (
    <div className={`flex ${colors.background} min-h-screen`}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={handleNavigate} />

      <div className="flex-1 flex flex-col md:ml-64 transition-all">
        <header className={`flex items-center justify-between px-4 py-3 shadow-md ${colors.primaryDark} text-white`}>
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
              <Bars3Icon className="w-6 h-6 text-sky-200" />
            </button>
            <h1 className="text-lg font-semibold text-sky-200">Cazuela Chapina - {user.nombre}</h1>
          </div>

          {user && (
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded transition-all cursor-pointer"
            >
              <ArrowRightCircleIcon className="w-5 h-5" />
              Logout
            </button>
          )}
        </header>

        <main className="p-6 flex-1">
          <Routes>
            <Route path="/" element={<div className="text-center text-2xl mt-10 text-blue-700 font-semibold">Hola, {user.nombre}, bienvenido al sistema</div>} />
            <Route path="/dashboard" element={<ProtectedRoute roles={["Administrador","Supervisor"]}><DashboardComponent /></ProtectedRoute>} />

            <Route path="/tamales" element={<ProtectedRoute roles={["Administrador"]}><TamalesComponent /></ProtectedRoute>} />
            <Route path="/bebidas" element={<ProtectedRoute roles={["Administrador"]}><BebidasComponent /></ProtectedRoute>} />
            <Route path="/combos" element={<ProtectedRoute roles={["Administrador"]}><CombosComponent /></ProtectedRoute>} />
            <Route path="/usuarios" element={<ProtectedRoute roles={["Administrador"]}><UsuariosComponent /></ProtectedRoute>} />
            <Route path="/sucursales" element={<ProtectedRoute roles={["Administrador"]}><SucursalesComponent /></ProtectedRoute>} />
            <Route path="/inventario" element={<ProtectedRoute roles={["Administrador","Supervisor"]}><InventarioComponent /></ProtectedRoute>} />
            <Route path="/ventas" element={<ProtectedRoute roles={["Administrador","Supervisor","Vendedor"]}><VentasComponent /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  const { user } = useAuth();

  if (user === null && localStorage.getItem("token")) {
    return <div className="text-center mt-20">Cargando...</div>;
  }

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        {user ? <Route path="/*" element={<AppLayout />} /> : <Route path="*" element={<Navigate to="/login" replace />} />}
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
    </>
  );
}

export default App;
