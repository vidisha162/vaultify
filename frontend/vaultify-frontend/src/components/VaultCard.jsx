import { useState } from "react";
import { Eye, EyeOff, Copy, CheckCheck, Pencil, Trash2, Star } from "lucide-react";
import { decrypt } from "../utils/crypto";
import toast from "react-hot-toast";

const ORB = { password: "orb-rose", api_key: "orb-sage", note: "orb-sky", card: "orb-peach", other: "orb-lav" };
const ICONS = { password: "🔑", api_key: "⚡", note: "📝", card: "💳", other: "📦" };

const VaultCard = ({ secret, onEdit, onDelete, onFavorite, featured }) => {
  const [visible, setVisible] = useState(false);
  const [copied,  setCopied]  = useState(false);
  const decrypted = decrypt(secret.encrypted);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(decrypted);
    setCopied(true);
    toast.success("Copied — clears in 30s");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = () =>
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="text-sm">Delete <span className="text-v-rose">"{secret.title}"</span>?</p>
        <div className="flex gap-2">
          <button onClick={() => { onDelete(secret._id); toast.dismiss(t.id); }}
            className="px-3 py-1.5 bg-v-rose/10 text-v-rose text-xs rounded-lg hover:bg-v-rose/20 transition">
            Delete
          </button>
          <button onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1.5 bg-white/5 text-v-txt2 text-xs rounded-lg hover:bg-white/10 transition">
            Cancel
          </button>
        </div>
      </div>
    ), { duration: 6000 });

  return (
    <div className={`bg-v-s1 border border-white/5 rounded-[20px] p-[18px] transition-all duration-250 cursor-pointer relative overflow-hidden
      hover:border-white/10 hover:-translate-y-1 hover:shadow-2xl
      ${featured ? "col-span-2" : ""}`}>

      {/* Orb blob */}
      <div className={`orb ${ORB[secret.category] || "orb-lav"}`} />

      <div className={featured ? "flex gap-4" : ""}>
        <div className="flex-1 min-w-0">
          {/* Top row */}
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 rounded-[13px] flex items-center justify-center text-[19px]
              badge-${secret.category} flex-shrink-0`}>
              {ICONS[secret.category] || "📦"}
            </div>
            <button onClick={() => onFavorite(secret._id)}
              className={`text-sm transition-all ${secret.favorite ? "text-v-rose drop-shadow-sm" : "text-v-txt3 hover:text-v-txt2"}`}>
              <Star size={14} fill={secret.favorite ? "currentColor" : "none"} strokeWidth={1.5} />
            </button>
          </div>

          {/* Info */}
          <h3 className="font-serif text-[17px] font-light text-v-txt tracking-[-0.3px] leading-tight mb-1">
            {secret.title}
          </h3>
          <p className="text-[11px] text-v-txt3 font-light mb-2.5">
            {secret.username && <span>{secret.username}</span>}
            {secret.username && secret.website && <span> · </span>}
            {secret.website && <span>{secret.website}</span>}
          </p>

          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium badge-${secret.category}`}>
            {secret.category?.replace("_", " ")}
          </span>

          {/* Secret tape */}
          <div className="secret-tape">
            <span className="flex-1 truncate">
              {visible ? decrypted : "•".repeat(Math.min(16, decrypted.length))}
            </span>
            <button onClick={() => setVisible(!visible)}
              className="w-6 h-6 rounded-[6px] bg-v-s3 flex items-center justify-center flex-shrink-0 ml-2 hover:bg-v-s4 transition-colors">
              {visible
                ? <EyeOff size={11} className="text-v-txt2" strokeWidth={2} />
                : <Eye    size={11} className="text-v-txt2" strokeWidth={2} />}
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <button onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[11.5px] bg-v-sage/10 text-v-sage hover:brightness-110 transition-all">
                {copied ? <CheckCheck size={11} strokeWidth={2} /> : <Copy size={11} strokeWidth={2} />}
                {copied ? "Copied!" : "Copy"}
              </button>
              <button onClick={() => onEdit(secret)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[11.5px] bg-v-lav/10 text-v-lav hover:brightness-110 transition-all">
                <Pencil size={11} strokeWidth={2} />
                Edit
              </button>
            </div>
            <button onClick={handleDelete}
              className="p-1.5 rounded-[9px] text-v-txt3 hover:text-v-rose hover:bg-v-rose/10 transition-all">
              <Trash2 size={13} strokeWidth={1.8} />
            </button>
          </div>

          <p className="text-[10px] text-v-txt3/40 mt-2.5 font-light italic">
            {new Date(secret.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>

        {/* Featured side stats */}
        {featured && (
          <div className="flex flex-col gap-2 flex-shrink-0">
            {[
              { val: "AES-256", lbl: "encryption",  color: "text-v-rose"  },
              { val: "JWT",     lbl: "auth",         color: "text-v-lav"   },
              { val: "100%",    lbl: "encrypted",    color: "text-v-sage"  },
            ].map(({ val, lbl, color }) => (
              <div key={lbl} className="bg-v-s2 border border-white/5 rounded-[12px] px-4 py-3 text-right min-w-[100px]">
                <p className={`font-serif text-xl font-light ${color}`}>{val}</p>
                <p className="text-[10px] text-v-txt3 mt-0.5">{lbl}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VaultCard;