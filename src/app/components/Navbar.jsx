"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-amber-500/20 bg-stone-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-orange-400 p-[2px] shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-all">
            <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center text-amber-400 font-black text-xl">
              🍳
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-stone-100 tracking-wide">GLOBAL GOURMET</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold gourmet-badge-amber">WORLD CUISINES</span>
            </div>
            <p className="text-[10px] text-amber-400/80 tracking-widest uppercase font-mono">FutureSkill Class Project</p>
          </div>
        </Link>

        {/* Status Badges */}
        <div className="hidden md:flex items-center gap-4 text-xs font-mono text-stone-400">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-900/80 border border-stone-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>API STATUS: <strong className="text-emerald-400">CONNECTED</strong></span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-900/80 border border-stone-800">
            <span>SOURCE: <strong className="text-amber-400">DUMMYJSON RECIPES</strong></span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg text-xs font-bold text-amber-300 bg-amber-950/50 border border-amber-500/30 hover:bg-amber-900/50 hover:border-amber-400 transition-all flex items-center gap-2"
          >
            <span>🌐 เมนูอาหารรอบโลก</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
