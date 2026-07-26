"use client";

import Link from "next/link";
import Image from "next/image";

export default function DishCard({ dish }) {
  // Mapping Cuisine to Country Flag & Name
  const getCountryInfo = (cuisine) => {
    switch (cuisine?.toLowerCase()) {
      case "italian":
        return { flag: "🇮🇹", name: "Italy (อิตาลี)" };
      case "asian":
      case "japanese":
        return { flag: "🇯🇵", name: "Japan (ญี่ปุ่น)" };
      case "thai":
        return { flag: "🇹🇭", name: "Thailand (ไทย)" };
      case "indian":
      case "pakistani":
        return { flag: "🇮🇳", name: "India (อินเดีย)" };
      case "mexican":
        return { flag: "🇲🇽", name: "Mexico (เม็กซิโก)" };
      case "american":
        return { flag: "🇺🇸", name: "USA (อเมริกา)" };
      case "greek":
        return { flag: "🇬🇷", name: "Greece (กรีซ)" };
      case "spanish":
        return { flag: "🇪🇸", name: "Spain (สเปน)" };
      case "turkish":
      case "lebanese":
        return { flag: "🇹🇷", name: "Turkey (ตุรกี)" };
      case "moroccan":
        return { flag: "🇲🇦", name: "Morocco (โมร็อกโก)" };
      default:
        return { flag: "🌐", name: cuisine || "Global Cuisine" };
    }
  };

  const country = getCountryInfo(dish.cuisine);

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col group relative border border-stone-800">
      {/* Top Image Container */}
      <div className="relative h-52 w-full bg-stone-900 overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent"></div>

        {/* Top Country Flag Badge Overlay */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
          <span className="px-3 py-1 rounded-lg text-xs font-bold bg-stone-950/90 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1.5 shadow-lg">
            <span className="text-base">{country.flag}</span>
            <span>{country.name}</span>
          </span>

          <span className="px-2.5 py-0.5 rounded text-[11px] font-bold gourmet-badge-rose">
            {dish.difficulty || "Easy"}
          </span>
        </div>

        {/* Bottom Tags */}
        <div className="absolute bottom-3 left-3 z-10 flex flex-wrap gap-1">
          {dish.mealType?.[0] && (
            <span className="px-2 py-0.5 rounded bg-stone-900/90 text-stone-300 border border-stone-700 text-[10px] font-semibold">
              {dish.mealType[0]}
            </span>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-bold text-stone-100 group-hover:text-amber-400 transition-colors line-clamp-1 mb-2">
            {dish.name}
          </h3>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-2 my-2 p-2.5 rounded-xl bg-stone-900/70 border border-stone-800 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-stone-300">
              <svg className="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{dish.prepTimeMinutes + dish.cookTimeMinutes} นาที</span>
            </div>
            <div className="flex items-center gap-1.5 text-stone-300">
              <svg className="w-3.5 h-3.5 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>{dish.caloriesPerServing} kcal</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-3">
            {dish.tags?.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="text-[10px] text-stone-400 bg-stone-900 px-2 py-0.5 rounded border border-stone-800">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Rating & Link Action */}
        <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs">
            <span className="text-amber-400 font-bold">★ {dish.rating}</span>
            <span className="text-stone-500 font-mono">({dish.reviewCount})</span>
          </div>

          <Link
            href={`/dishes/${dish.id}`}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-stone-950 bg-amber-400 hover:bg-amber-300 transition-all flex items-center gap-1 group/btn cursor-pointer shadow-lg shadow-amber-500/20"
          >
            <span>สูตร & วิธีทำ</span>
            <svg className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
