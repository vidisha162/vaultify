import { NavLink, useNavigate } from "react-router-dom";
import { Home, Shield, Settings, LogOut, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const links = [
  { name: "Home", path: "/", icon: Home },
  { name: "Vault", path: "/vault", icon: Shield },
  { name: "Settings", path: "/settings", icon: Settings },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Vault locked. Goodbye!");
    navigate("/login");
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-vault-dark border-r border-vault-border flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-vault-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-vault-gold to-vault-gold-dim flex items-center justify-center">
            <Lock size={18} className="text-vault-black" />
          </div>
          <div>
            <h1 className="font-display text-lg font-semibold gold-text">
              Vaultify
            </h1>
            <p className="text-[10px] text-vault-muted tracking-widest uppercase">
              Secure Vault
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-vault-gold/10 text-vault-gold border border-vault-gold/20"
                  : "text-vault-muted hover:text-vault-text hover:bg-white/5"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={17}
                  className={
                    isActive
                      ? "text-vault-gold"
                      : "text-vault-muted group-hover:text-vault-text"
                  }
                />
                {name}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-vault-gold" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-vault-border">
        <div className="glass rounded-xl p-3 mb-3">
          <p className="text-sm font-medium text-vault-text truncate">
            {user?.name}
          </p>
          <p className="text-xs text-vault-muted truncate">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
        >
          <LogOut size={16} />
          Lock & Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;