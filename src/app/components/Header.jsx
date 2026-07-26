"use client";

export default function Header() {
  return (
    <div className="relative glass-panel rounded-3xl p-8 sm:p-12 overflow-hidden border border-amber-500/30 my-4">
      {/* Background Decorative Auras */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-4xl space-y-4">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold gourmet-badge-amber shadow-lg shadow-amber-500/10">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          <span>GLOBAL GOURMET — FUTURESKILL CLASS PROJECT</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
          แนะนำอาหารขึ้นชื่อ <br className="hidden sm:inline" />
          <span className="gourmet-title-gradient">ประจำชาติจากทั่วโลก 🌍✨</span>
        </h1>

        {/* Description */}
        <p className="text-stone-400 text-sm sm:text-base leading-relaxed max-w-2xl">
          ท่องโลกแห่งรสชาติ ค้นหาเมนูเด็ดประจำชาติจาก อิตาลี, ญี่ปุ่น, ไทย, เม็กซิโก, อินเดีย, สเปน และอีกมากมาย พร้อมสูตร ส่วนผสม และขั้นตอนการทำแบบเจาะลึก
        </p>

        {/* Stats Row */}
        <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl font-mono text-xs">
          <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center">
            <span className="text-stone-500 block text-[10px] uppercase">DISHES AVAILABLE</span>
            <strong className="text-amber-400 text-sm font-bold">50+ เมนูขึ้นชื่อ</strong>
          </div>

          <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center">
            <span className="text-stone-500 block text-[10px] uppercase">CUISINES & COUNTRIES</span>
            <strong className="text-rose-400 text-sm font-bold">10+ ประเทศ</strong>
          </div>

          <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center col-span-2 sm:col-span-1">
            <span className="text-stone-500 block text-[10px] uppercase">DATA FETCHING</span>
            <strong className="text-emerald-400 text-sm font-bold">100% Realtime API</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
