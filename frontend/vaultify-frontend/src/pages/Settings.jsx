import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Shield, LogOut, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState(true);

  const handleLogout = () => {
    logout();
    toast.success("Vault locked");
    navigate("/login");
  };

  return (
    <div className="max-w-xl mx-auto px-8 py-10 space-y-5">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-light text-v-txt tracking-tight">
          <em className="italic text-v-lav">Settings</em>
        </h1>
        <p className="text-v-txt3 text-sm font-light mt-1">Manage your vault preferences</p>
      </div>

      {/* Profile */}
      <section className="bg-v-s1 border border-white/[0.07] rounded-[20px] p-6">
        <div className="flex items-center gap-2 mb-5">
          <User size={14} className="text-v-rose" strokeWidth={1.8} />
          <h2 className="text-sm font-medium text-v-txt">Profile</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-v-rose/20 to-v-lav/20 border border-v-rose/15 flex items-center justify-center font-serif text-xl text-v-rose">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-v-txt">{user?.name}</p>
            <p className="text-sm text-v-txt3 font-light">{user?.email}</p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="bg-v-s1 border border-white/[0.07] rounded-[20px] p-6">
        <div className="flex items-center gap-2 mb-5">
          <Shield size={14} className="text-v-sage" strokeWidth={1.8} />
          <h2 className="text-sm font-medium text-v-txt">Security</h2>
        </div>
        <div className="space-y-4">
          {[
            { label: "Encryption", sub: "AES-256 — all secrets encrypted before storage", status: "Active", color: "text-v-sage bg-v-sage/10 border-v-sage/20" },
            { label: "Authentication", sub: "JWT tokens — sessions expire in 7 days", status: "Active", color: "text-v-sage bg-v-sage/10 border-v-sage/20" },
            { label: "Rate limiting", sub: "100 requests per 15 minutes", status: "Active", color: "text-v-sage bg-v-sage/10 border-v-sage/20" },
          ].map(({ label, sub, status, color }) => (
            <div key={label} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm text-v-txt font-light">{label}</p>
                <p className="text-[11px] text-v-txt3 mt-0.5 font-light">{sub}</p>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full border font-medium ${color}`}>{status}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Notifications */}
      <section className="bg-v-s1 border border-white/[0.07] rounded-[20px] p-6">
        <div className="flex items-center gap-2 mb-5">
          <Bell size={14} className="text-v-lav" strokeWidth={1.8} />
          <h2 className="text-sm font-medium text-v-txt">Notifications</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-v-txt font-light">Toast notifications</p>
            <p className="text-[11px] text-v-txt3 font-light mt-0.5">Show alerts for vault actions</p>
          </div>
          <button onClick={() => setNotifs(!notifs)}
            className={`w-11 h-6 rounded-full transition-all duration-300 relative ${notifs ? "bg-v-rose" : "bg-v-s3"}`}>
            <div className={`w-4 h-4 rounded-full bg-v-bg absolute top-1 transition-all duration-300 ${notifs ? "left-6" : "left-1"}`} />
          </button>
        </div>
      </section>

      {/* Danger */}
      <section className="bg-v-s1 border border-v-rose/10 rounded-[20px] p-6">
        <h2 className="text-sm font-medium text-v-rose mb-4">Danger zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-v-txt font-light">Lock &amp; logout</p>
            <p className="text-[11px] text-v-txt3 font-light mt-0.5">End session and lock vault</p>
          </div>
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-[10px] bg-v-rose/10 border border-v-rose/15 text-v-rose text-sm font-light hover:bg-v-rose/15 transition-all">
            <LogOut size={14} strokeWidth={1.8} />
            Logout
          </button>
        </div>
      </section>
    </div>
  );
};

export default Settings;