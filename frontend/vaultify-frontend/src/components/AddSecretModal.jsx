import { useState } from "react";
import { X, Lock } from "lucide-react";
import { encrypt, getStrength } from "../utils/crypto";
import toast from "react-hot-toast";

const CATS = [
  { v: "password", e: "🔑", l: "Password" },
  { v: "api_key",  e: "⚡", l: "API Key"  },
  { v: "note",     e: "📝", l: "Note"     },
  { v: "card",     e: "💳", l: "Card"     },
  { v: "other",    e: "📦", l: "Other"    },
];

const AddSecretModal = ({ onClose, onSave }) => {
  const [form, setForm]       = useState({ title: "", secret: "", category: "password", username: "", website: "" });
  const [showSec, setShowSec] = useState(false);
  const [loading, setLoading] = useState(false);
  const strength = getStrength(form.secret);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.secret) return toast.error("Title and secret are required");
    setLoading(true);
    try {
      await onSave({ title: form.title, encrypted: encrypt(form.secret), category: form.category, username: form.username, website: form.website });
      onClose();
    } catch { toast.error("Failed to save"); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-v-s1 border border-white/8 rounded-[24px] w-full max-w-md p-6 animate-slide-up">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[12px] bg-v-rose/10 border border-v-rose/20 flex items-center justify-center">
              <Lock size={15} className="text-v-rose" strokeWidth={1.8} />
            </div>
            <h2 className="font-serif text-lg font-light text-v-txt">New secret</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-[10px] flex items-center justify-center text-v-txt3 hover:text-v-txt hover:bg-white/5 transition-all">
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Category */}
          <div className="grid grid-cols-5 gap-1.5">
            {CATS.map((c) => (
              <button key={c.v} type="button" onClick={() => setForm({ ...form, category: c.v })}
                className={`py-2 rounded-[10px] text-xs font-medium transition-all border ${
                  form.category === c.v
                    ? "bg-v-rose/10 border-v-rose/25 text-v-rose"
                    : "bg-v-s2 border-white/5 text-v-txt3 hover:border-white/10"
                }`}>
                <div className="text-base mb-0.5">{c.e}</div>
                <div className="text-[9px]">{c.l}</div>
              </button>
            ))}
          </div>

          {/* Title */}
          <div>
            <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Title</label>
            <input className="input-v" placeholder="e.g. Gmail password" value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>

          {/* Username + Website */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Username</label>
              <input className="input-v" placeholder="optional" value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </div>
            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Website</label>
              <input className="input-v" placeholder="optional" value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </div>
          </div>

          {/* Secret */}
          <div>
            <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Secret value</label>
            <div className="relative">
              <input type={showSec ? "text" : "password"} className="input-v pr-12 font-mono"
                placeholder="Enter your secret…" value={form.secret}
                onChange={(e) => setForm({ ...form, secret: e.target.value })} required />
              <button type="button" onClick={() => setShowSec(!showSec)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-v-txt3 hover:text-v-txt transition-colors text-xs">
                {showSec ? "hide" : "show"}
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

          {/* Buttons */}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-[12px] border border-white/8 text-sm text-v-txt2 hover:text-v-txt hover:bg-white/5 transition-all font-light">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-[12px] bg-v-txt text-v-bg font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50">
              {loading ? "Encrypting…" : "Save secret"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSecretModal;