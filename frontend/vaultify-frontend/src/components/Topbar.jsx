import { useState } from "react";
import { Search } from "lucide-react";

const Topbar = ({ onSearch }) => {
  const [q, setQ] = useState("");

  return (
    <header className="h-14 bg-v-bg border-b border-white/5 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-2 bg-v-s2 border border-white/[0.07] rounded-[12px] px-4 py-2.5 w-64 focus-within:border-v-rose/30 transition-all">
        <Search size={13} className="text-v-txt3 flex-shrink-0" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search secrets… ⌘K"
          value={q}
          onChange={(e) => { setQ(e.target.value); onSearch?.(e.target.value); }}
          className="bg-transparent text-sm text-v-txt placeholder:text-v-txt3 outline-none w-full font-light"
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-v-sage animate-pulse-dot" />
          <span className="text-[11px] text-v-sage tracking-wide">All encrypted</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;