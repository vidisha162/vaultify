import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const [form,     setForm]     = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Vault unlocked 🔓");
      navigate("/vault");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Invalid credentials");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-4">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-v-rose/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-v-lav/5 blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-[18px] bg-v-rose/10 border border-v-rose/20 flex items-center justify-center mx-auto mb-5">
            <Lock size={22} className="text-v-rose" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-4xl font-light text-v-txt tracking-tight mb-2">
            Welcome <em className="italic text-v-rose">back</em>
          </h1>
          <p className="text-v-txt3 text-sm font-light">Unlock your encrypted vault</p>
        </div>

        {/* Card */}
        <div className="bg-v-s1 border border-white/[0.07] rounded-[24px] p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-v-txt3" strokeWidth={1.8} />
                <input type="email" className="input-v pl-10" placeholder="you@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-v-txt3" strokeWidth={1.8} />
                <input type={showPass ? "text" : "password"} className="input-v pl-10 pr-16 font-mono"
                  placeholder="••••••••" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-v-txt3 hover:text-v-txt transition-colors">
                  {showPass ? "hide" : "show"}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-[12px] bg-v-txt text-v-bg font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 mt-2">
              {loading ? "Unlocking…" : "Unlock vault"}
            </button>
          </form>

          <p className="text-center text-v-txt3 text-sm mt-5 font-light">
            No vault yet?{" "}
            <Link to="/register" className="text-v-rose hover:text-v-rose/80 transition-colors">
              Create one
            </Link>
          </p>
        </div>

        <p className="text-center text-v-txt3/40 text-[11px] mt-6 font-light">
          AES-256 encrypted · zero knowledge
        </p>
      </div>
    </div>
  );
};

export default Login;