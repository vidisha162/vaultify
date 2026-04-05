import { useState } from "react";
import { X, Pencil } from "lucide-react";
import { encrypt } from "../utils/crypto";
import toast from "react-hot-toast";

const EditSecretModal = ({ secret, onClose, onUpdate }) => {
  const [form, setForm]       = useState({ title: secret.title, secret: "", username: secret.username || "", website: secret.website || "" });
  const [showSec, setShowSec] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updates = { title: form.title, username: form.username, website: form.website };
      if (form.secret) updates.encrypted = encrypt(form.secret);
      await onUpdate(secret._id, updates);
      onClose();
    } catch { toast.error("Failed to update"); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-v-s1 border border-white/8 rounded-[24px] w-full max-w-md p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[12px] bg-v-lav/10 border border-v-lav/20 flex items-center justify-center">
              <Pencil size={14} className="text-v-lav" strokeWidth={1.8} />
            </div>
            <h2 className="font-serif text-lg font-light text-v-txt">Edit secret</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-[10px] flex items-center justify-center text-v-txt3 hover:text-v-txt hover:bg-white/5 transition-all">
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Title</label>
            <input className="input-v" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Username</label>
              <input className="input-v" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </div>
            <div>
              <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">Website</label>
              <input className="input-v" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="text-[11px] text-v-txt3 uppercase tracking-wider mb-1.5 block">
              New value <span className="normal-case text-v-txt3/50">(blank = keep current)</span>
            </label>
            <div className="relative">
              <input type={showSec ? "text" : "password"} className="input-v pr-12 font-mono"
                placeholder="Leave blank to keep current…" value={form.secret}
                onChange={(e) => setForm({ ...form, secret: e.target.value })} />
              <button type="button" onClick={() => setShowSec(!showSec)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-v-txt3 hover:text-v-txt transition-colors text-xs">
                {showSec ? "hide" : "show"}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-[12px] border border-white/8 text-sm text-v-txt2 hover:bg-white/5 transition-all font-light">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-[12px] bg-v-lav/90 text-v-bg font-medium text-sm hover:opacity-90 transition-all disabled:opacity-50">
              {loading ? "Saving…" : "Update secret"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSecretModal;