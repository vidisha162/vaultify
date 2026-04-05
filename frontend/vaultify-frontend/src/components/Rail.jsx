import { NavLink, useNavigate } from "react-router-dom";
import { Home, Shield, Settings, Lock, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const links = [
  { path: "/",        icon: Home,     tip: "Home"     },
  { path: "/vault",   icon: Shield,   tip: "Vault"    },
  { path: "/settings",icon: Settings, tip: "Settings" },
];

const Rail = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Vault locked.");
    navigate("/login");
  };

  return (
    <aside className="w-[52px] bg-v-s1 border-r border-white/5 flex flex-col items-center py-4 flex-shrink-0 z-50">
      {/* Logo */}
      <div className="w-8 h-8 rounded-[10px] bg-v-rose/10 border border-v-rose/20 flex items-center justify-center mb-7 cursor-pointer">
        <Lock size={14} className="text-v-rose" strokeWidth={1.8} />
      </div>

      {/* Nav */}
      <nav className="flex flex-col items-center gap-1 flex-1">
        {links.map(({ path, icon: Icon, tip }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            title={tip}
            className={({ isActive }) =>
              `w-9 h-9 rounded-[11px] flex items-center justify-center transition-all relative group
              ${isActive
                ? "bg-v-rose/10 text-v-rose"
                : "text-v-txt3 hover:text-v-txt2 hover:bg-white/5"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} strokeWidth={1.8} />
                {isActive && (
                  <span className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-[2px] h-4 bg-v-rose rounded-r-full" />
                )}
                {/* Tooltip */}
                <span className="absolute left-12 bg-v-s3 text-v-txt text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap border border-white/5">
                  {tip}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Avatar + logout */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={handleLogout}
          title="Lock & logout"
          className="w-9 h-9 rounded-[11px] flex items-center justify-center text-v-txt3 hover:text-v-rose hover:bg-v-rose/10 transition-all"
        >
          <LogOut size={15} strokeWidth={1.8} />
        </button>
        <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-v-rose/30 to-v-lav/30 border border-v-rose/20 flex items-center justify-center font-serif text-base text-v-rose">
          {user?.name?.[0]?.toUpperCase()}
        </div>
      </div>
    </aside>
  );
};

export default Rail;