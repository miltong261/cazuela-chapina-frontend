# 🫔 Cazuela Chapina - Frontend

Aplicación web desarrollada con **React**, **Vite**, **TailwindCSS** y **React Router** para consumir API REST de **Cazuela Chapina - API**.  
Incluye autenticación con **JWT**, manejo de usuarios, productos, combos, ventas y reportes.

---

## 🚀 Tecnologías utilizadas

- **React 19.1.1** con **Vite**
- **TailwindCSS**
- **Axios** para llamadas HTTP
- **React Router DOM** para navegación

---

## 📁 Estructura del proyecto

```
src/
│
├── api/               # Configuración de Axios y funciones genéricas para llamadas HTTP
├── components/        # Componentes (Bebidas, Form, etc.)
│   ├── Bebidas/
│   │   ├── BebidaForm.jsx
│   │   ├── BebidasList.jsx
│   │   └── BebidasService.js
│   └── ...
├── context/           # Contextos globales (autenticación)
├── helpers/           # Funciones auxiliares y enums
├── pages/             # Páginas principales (Login)
├── App.jsx            # Configuración de rutas y layout principal
└── main.jsx           # Punto de entrada de React
```

---

## ⚙️ Configuración inicial

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/miltong261/cazuela-chapina-frontend.git
cd cazuela-chapina-frontend
```

---

### 2️⃣ Instalar dependencias

```bash
npm install
# o
yarn install
```

---

### 3️⃣ Crear archivo `.env`

Crear un archivo `.env` en la raíz del proyecto para almacenar las variables sensibles y la URL del API:

```env
VITE_API_URL=http://localhost:puerto/api
```

> ⚠️ En Vite, todas las variables de entorno públicas deben comenzar con `VITE_`.

---

## ▶️ Compilación y ejecución

### 1️⃣ Ejecutar en modo desarrollo

```bash
npm run dev
# o
yarn dev
```

Esto iniciará el servidor de desarrollo en:

```
http://localhost:5173/
```

---

## 🔑 Autenticación JWT

La app se integra con el backend usando JWT:

1. Iniciar sesión desde la página de **Login** (`/login`).
2. El token se guarda en **localStorage**.
3. El `AuthContext` gestiona el estado del usuario y roles.
4. Funciones de rol disponibles:
   - `isAdmin()` → true si el usuario es Administrador
   - `isSupervisor()` → true si el usuario es Supervisor
   - `isVendedor()` → true si el usuario es Vendedor

---

## 🧩 Servicios y API

La configuración para realizar peticiones al backend se centralizan en `src/api` mediante axios y cada una de las entidades tiene su archivo service para consumir cada uno de sus EndPoints:

Esto permite un acceso limpio y centralizado a la API.

---

## 🧠 Detalles técnicos

- **Axios**: configurado con baseURL desde `.env` y autorización automática con JWT.
- **Context API**: maneja autenticación y estado del usuario.
- **TailwindCSS**: estilizado rápido y responsive.
- **Vite**: recarga rápida en desarrollo y build optimizado para producción.
- **Componentes modulares**: cada entidad (Bebidas, Tamales, Combos) tiene sus componentes, formulario y servicio independiente.

---

## 🧩 Comandos útiles

| Comando | Descripción |
|----------|-------------|
| `npm install` / `yarn install` | Instalar dependencias |
| `npm run dev` / `yarn dev` | Ejecutar en modo desarrollo |
| `npm run build` / `yarn build` | Compilar para producción |
| `npm run preview` / `yarn preview` | Vista previa de producción |
| `npm run lint` | Ejecutar ESLint |
| `npm run format` | Formatear código con Prettier |

---

## 📘 Entorno de desarrollo recomendado

- Visual Studio Code
- Node.js 20+
- Navegador moderno (Chrome, Edge, Firefox) 

---

### 🔗 Página oficial de React
[https://es.react.dev/](https://es.react.dev/)

---

## 👨‍💻 Autor

**Milton Girón**  
Desarrollador Full Stack  
Prueba técnica: *Cazuela Chapina - App React*

