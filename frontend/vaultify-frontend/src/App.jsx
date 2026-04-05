import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login    from "./pages/Login";
import Register from "./pages/Register";
import Home     from "./pages/Home";
import Vault    from "./pages/Vault";
import Settings from "./pages/Settings";
import Layout   from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-v-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-v-rose border-t-transparent animate-spin" />
          <p className="text-v-txt3 text-xs font-mono tracking-widest">unlocking vault…</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login"    element={!user ? <Login />    : <Navigate to="/vault" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/vault" />} />

      <Route path="/" element={<ProtectedRoute><Layout><Home /></Layout></ProtectedRoute>} />
      <Route path="/vault"    element={<ProtectedRoute><Layout><Vault /></Layout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Layout><Settings /></Layout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to={user ? "/vault" : "/login"} />} />
    </Routes>
  );
}

export default App;