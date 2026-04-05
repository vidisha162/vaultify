import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getStrength } from "../utils/crypto";
import toast from "react-hot-toast";

const Register = () => {
  const [form,     setForm]     = useState({ name: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const strength = getStrength(form.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("Vault created! 🔐");
      navigate("/vault");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center p-4">
      <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-v-sage/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full bg-v-rose/5 blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative animate-slide-up">
        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-[18px] bg-v-sage/10 border border-v-sage/20 flex items-center justify-center mx-auto mb-5">
            <Lock size={22} className="text-v-sage" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-4xl font-light text-v-txt tracking-tight mb-2">
            Create your <em className="italic text-v-sage">vault</em>
          </h1>
          <p className="text-v-txt3 text-sm font-light">Your secrets deserve protection</p>
        </div>

        <div className="bg-v-s1 border border-white/[0.07] rounded-[24px] p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Full name</label>
              <div className="relative">
                <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-v-txt3" strokeWidth={1.8} />
                <input type="text" className="input-v pl-10" placeholder="John Doe"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-v-txt3" strokeWidth={1.8} />
                <input type="email" className="input-v pl-10" placeholder="you@example.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Master password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-v-txt3" strokeWidth={1.8} />
                <input type={showPass ? "text" : "password"} className="input-v pl-10 pr-16 font-mono"
                  placeholder="Min. 6 characters" value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-v-txt3 hover:text-v-txt transition-colors">
                  {showPass ? "hide" : "show"}
                </button>
              </div>
              {strength && (
                <div className="mt-2 space-y-1">
                  <div className="h-[2px] bg-v-s3 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${strength.cls}`} />
                  </div>
                  <p className="text-[11px]" style={{ color: strength.color }}>{strength.label}</p>
                </div>
              )}
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-[12px] bg-v-txt text-v-bg font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 mt-2">
              {loading ? "Creating vault…" : "Create vault"}
            </button>
          </form>

          <p className="text-center text-v-txt3 text-sm mt-5 font-light">
            Already have one?{" "}
            <Link to="/login" className="text-v-rose hover:text-v-rose/80 transition-colors">
              Unlock it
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

export default Register;