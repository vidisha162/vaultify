import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#0E0C1A",
              color: "#EEEAF6",
              border: "1px solid rgba(255,184,206,0.2)",
              borderRadius: "14px",
              fontSize: "13px",
              fontFamily: "'Inter', sans-serif",
              fontWeight: "400",
            },
            success: { iconTheme: { primary: "#98E4C4", secondary: "#0E0C1A" } },
            error:   { iconTheme: { primary: "#FFB8CE", secondary: "#0E0C1A" } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);