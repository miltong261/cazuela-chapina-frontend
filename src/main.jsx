import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { useScan } from "react-scan";
import "./app.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Router>
  </React.StrictMode>
);

if (process.env.NODE_ENV === 'development') {
  useScan({
    enabled: true,
    log: true, 
    trackUnnecessaryRenders: true
  })
}
