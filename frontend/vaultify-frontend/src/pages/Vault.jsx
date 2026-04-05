import { useState, useEffect } from "react";
import { Plus, Search, Star } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import VaultCard       from "../components/VaultCard";
import AddSecretModal  from "../components/AddSecretModal";
import EditSecretModal from "../components/EditSecretModal";

const API  = import.meta.env.VITE_API_URL;
const CATS = ["all", "password", "api_key", "note", "card", "other"];

const Vault = () => {
  const [secrets,    setSecrets]    = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [search,     setSearch]     = useState("");
  const [filter,     setFilter]     = useState("all");
  const [showFavs,   setShowFavs]   = useState(false);
  const [showAdd,    setShowAdd]    = useState(false);
  const [editSecret, setEditSecret] = useState(null);

  useEffect(() => { fetchSecrets(); }, []);

  const fetchSecrets = async () => {
    try {
      const res = await axios.get(`${API}/secrets`);
      setSecrets(res.data);
    } catch { toast.error("Failed to load secrets"); }
    finally { setLoading(false); }
  };

  const handleSave = async (data) => {
    try {
      const res = await axios.post(`${API}/secrets`, data);
      setSecrets((p) => [res.data, ...p]);
      toast.success("Secret saved!");
    } catch { toast.error("Save failed"); throw new Error(); }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const res = await axios.put(`${API}/secrets/${id}`, updates);
      setSecrets((p) => p.map((s) => s._id === id ? res.data : s));
      toast.success("Updated!");
    } catch { toast.error("Update failed"); throw new Error(); }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/secrets/${id}`);
      setSecrets((p) => p.filter((s) => s._id !== id));
      toast.success("Deleted");
    } catch { toast.error("Delete failed"); }
  };

  const handleFavorite = async (id) => {
    try {
      const res = await axios.patch(`${API}/secrets/${id}/favorite`);
      setSecrets((p) => p.map((s) => s._id === id ? res.data : s));
    } catch { toast.error("Failed"); }
  };

  const filtered = secrets
    .filter((s) => showFavs ? s.favorite : true)
    .filter((s) => filter === "all" ? true : s.category === filter)
    .filter((s) => s.title.toLowerCase().includes(search.toLowerCase()));

  const featured = filtered[0];
  const rest     = filtered.slice(1);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 rounded-full border-2 border-v-rose border-t-transparent animate-spin" />
    </div>
  );

  return (
    <div className="px-8 py-8 max-w-6xl mx-auto relative">

      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-v-sage animate-pulse-dot" />
          <span className="text-[11px] text-v-sage tracking-widest uppercase">Vault active</span>
        </div>
        <h1 className="font-serif text-4xl font-light text-v-txt tracking-tight">
          Your <em className="italic text-v-rose">secrets</em>
        </h1>
        <p className="text-v-txt3 text-sm font-light mt-1">
          {secrets.length} secret{secrets.length !== 1 ? "s" : ""} · all encrypted
        </p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-v-s2 border border-white/[0.07] rounded-[12px] px-4 py-2.5 flex-1 max-w-sm focus-within:border-v-rose/25 transition-all">
            <Search size={13} className="text-v-txt3 flex-shrink-0" strokeWidth={2} />
            <input type="text" placeholder="Search by title…" value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm text-v-txt placeholder:text-v-txt3 outline-none w-full font-light" />
          </div>
          <button onClick={() => setShowFavs(!showFavs)}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-[12px] border text-sm font-light transition-all ${
              showFavs ? "bg-v-rose/10 border-v-rose/25 text-v-rose" : "border-white/8 text-v-txt3 hover:text-v-txt"
            }`}>
            <Star size={13} fill={showFavs ? "currentColor" : "none"} strokeWidth={1.5} />
            Favorites
          </button>
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {CATS.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-light transition-all capitalize border ${
                filter === c
                  ? "bg-v-rose/10 border-v-rose/25 text-v-rose"
                  : "bg-v-s1 border-white/5 text-v-txt3 hover:text-v-txt2"
              }`}>
              {c === "api_key" ? "API Keys" : c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-v-s1 border border-white/5 rounded-[24px] p-16 text-center">
          <p className="font-serif text-xl font-light text-v-txt mb-2">Nothing here</p>
          <p className="text-v-txt3 text-sm font-light">
            {search || filter !== "all" || showFavs ? "Try adjusting your filters" : "Add your first secret to get started"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 items-start">
          {featured && (
            <VaultCard key={featured._id} secret={featured} featured
              onEdit={setEditSecret} onDelete={handleDelete} onFavorite={handleFavorite} />
          )}
          {rest.map((s) => (
            <VaultCard key={s._id} secret={s}
              onEdit={setEditSecret} onDelete={handleDelete} onFavorite={handleFavorite} />
          ))}
        </div>
      )}

      {/* FAB */}
      <button onClick={() => setShowAdd(true)}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-[16px] bg-v-txt flex items-center justify-center shadow-2xl hover:scale-110 hover:-translate-y-1 transition-all z-40">
        <Plus size={20} className="text-v-bg" strokeWidth={2} />
      </button>

      {showAdd && <AddSecretModal onClose={() => setShowAdd(false)} onSave={handleSave} />}
      {editSecret && <EditSecretModal secret={editSecret} onClose={() => setEditSecret(null)} onUpdate={handleUpdate} />}
    </div>
  );
};

export default Vault;