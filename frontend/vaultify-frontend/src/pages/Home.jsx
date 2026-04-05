import { Link } from "react-router-dom";
import { ArrowRight, Shield, Key, Zap, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="relative bg-v-s1 border border-white/[0.07] rounded-[24px] p-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-v-rose/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-v-lav/5 blur-3xl pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-v-sage animate-pulse-dot" />
            <span className="text-[11px] text-v-sage tracking-widest uppercase">Vault active</span>
          </div>
          <h1 className="font-serif text-5xl font-light text-v-txt tracking-tight leading-[1.05] mb-4">
            Hello,{" "}
            <em className="italic text-v-rose">
              {user?.name?.split(" ")[0]}
            </em>
            <br />
            <span className="text-v-txt3">your vault awaits.</span>
          </h1>
          <p className="text-v-txt2 text-sm font-light leading-relaxed max-w-md mb-7">
            Every password, API key, and secret — encrypted with AES-256 before it ever leaves your device. Only you hold the key.
          </p>
          <Link to="/vault"
            className="inline-flex items-center gap-2 bg-v-txt text-v-bg px-5 py-2.5 rounded-[12px] text-sm font-medium hover:opacity-90 transition-all">
            Open vault
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: Shield, color: "text-v-rose", bg: "bg-v-rose/10 border-v-rose/15", title: "AES-256 encryption", desc: "Military-grade encryption on every single secret before storage." },
          { icon: Key,    color: "text-v-lav",  bg: "bg-v-lav/10 border-v-lav/15",  title: "JWT authentication", desc: "Secure token-based sessions that expire automatically." },
          { icon: Zap,    color: "text-v-sage", bg: "bg-v-sage/10 border-v-sage/15", title: "Instant access", desc: "Copy any secret to clipboard in one click. Clears after 30s." },
          { icon: Lock,   color: "text-v-sky",  bg: "bg-v-sky/10 border-v-sky/15",  title: "Zero knowledge", desc: "Your raw secrets never touch the server. Only encrypted data." },
        ].map(({ icon: Icon, color, bg, title, desc }) => (
          <div key={title} className="bg-v-s1 border border-white/[0.07] rounded-[20px] p-5 hover:border-white/10 transition-all">
            <div className={`w-9 h-9 rounded-[11px] border flex items-center justify-center mb-3 ${bg}`}>
              <Icon size={16} className={color} strokeWidth={1.8} />
            </div>
            <h3 className="font-serif text-base font-light text-v-txt mb-1.5">{title}</h3>
            <p className="text-[12px] text-v-txt3 font-light leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Quick steps */}
      <div className="bg-v-s1 border border-white/[0.07] rounded-[20px] p-6">
        <h2 className="font-serif text-lg font-light text-v-txt mb-5">
          How it <em className="italic text-v-lav">works</em>
        </h2>
        <div className="space-y-4">
          {[
            { n: "01", t: "Add a secret", d: "Click the + button in the Vault. Choose a category, enter your secret." },
            { n: "02", t: "It gets encrypted", d: "AES-256 encryption runs in your browser before it ever reaches the server." },
            { n: "03", t: "Retrieve anytime", d: "Hit Reveal to decrypt on-the-fly, or Copy to grab it instantly." },
            { n: "04", t: "Star your favorites", d: "Pin the secrets you use most — they always appear at the top." },
          ].map(({ n, t, d }) => (
            <div key={n} className="flex items-start gap-4">
              <span className="font-mono text-[11px] text-v-rose bg-v-rose/8 border border-v-rose/15 px-2 py-1 rounded-[7px] flex-shrink-0 mt-0.5">{n}</span>
              <div>
                <p className="text-sm font-medium text-v-txt mb-0.5">{t}</p>
                <p className="text-[12px] text-v-txt3 font-light leading-relaxed">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;