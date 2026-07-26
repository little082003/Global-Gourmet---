"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function DishDetailPage({ params }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDishDetail() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!res.ok) {
          throw new Error(`ไม่พบข้อมูลเมนู ID: ${id}`);
        }
        const data = await res.json();
        setDish(data);
      } catch (err) {
        console.error("Error fetching dish detail:", err);
        setError(err.message || "เกิดข้อผิดพลาดในการดึงข้อมูลเมนูอาหาร");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchDishDetail();
    }
  }, [id]);

  const getCountryFlag = (cuisine) => {
    switch (cuisine?.toLowerCase()) {
      case "italian": return "🇮🇹 Italy";
      case "asian":
      case "japanese": return "🇯🇵 Japan";
      case "thai": return "🇹🇭 Thailand";
      case "indian":
      case "pakistani": return "🇮🇳 India";
      case "mexican": return "🇲🇽 Mexico";
      case "american": return "🇺🇸 USA";
      case "greek": return "🇬🇷 Greece";
      case "spanish": return "🇪🇸 Spain";
      case "turkish": return "🇹🇷 Turkey";
      case "moroccan": return "🇲🇦 Morocco";
      default: return `🌐 ${cuisine || "Global"}`;
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse py-8">
        <div className="h-8 w-32 bg-stone-800/80 rounded-lg"></div>
        <div className="glass-panel rounded-3xl h-96 w-full"></div>
      </div>
    );
  }

  if (error || !dish) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-6">
        <div className="glass-panel rounded-3xl p-8 border-rose-500/30">
          <div className="w-16 h-16 mx-auto rounded-full bg-rose-950 text-rose-400 flex items-center justify-center font-bold text-2xl border border-rose-500/30 mb-4">
            !
          </div>
          <h2 className="text-xl font-bold text-stone-100">เกิดข้อผิดพลาด</h2>
          <p className="text-stone-400 text-sm">{error || "ไม่พบเมนูอาหารที่ต้องการ"}</p>
          <div className="pt-4">
            <Link
              href="/"
              className="px-6 py-2.5 rounded-xl font-bold text-xs text-stone-950 bg-amber-400 hover:bg-amber-300 transition-all inline-flex items-center gap-2"
            >
              ← กลับสู่หน้าหลักเมนูอาหาร
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="px-4 py-2 rounded-xl text-xs font-bold text-amber-300 bg-stone-900 border border-amber-500/30 hover:bg-amber-950/80 hover:border-amber-400 transition-all flex items-center gap-2 group cursor-pointer"
        >
          <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>กลับสู่เมนูอาหารทั้งหมด</span>
        </Link>

        <span className="text-xs font-mono font-bold text-amber-400 bg-stone-900 px-3.5 py-1.5 rounded-lg border border-amber-500/30 shadow-lg shadow-amber-500/10">
          RECIPE ID: #{String(dish.id).padStart(3, "0")}
        </span>
      </div>

      {/* Main Detail Header Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-amber-500/30 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Image Column */}
          <div className="md:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border border-amber-500/20 group">
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              unoptimized
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
              <span className="px-3 py-1 rounded-lg text-xs font-bold bg-stone-950/90 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                {getCountryFlag(dish.cuisine)}
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-bold gourmet-badge-rose">
                Difficulty: {dish.difficulty}
              </span>
            </div>
          </div>

          {/* Info & Stats Column */}
          <div className="md:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {dish.tags?.slice(0, 3).map((tag, i) => (
                  <span key={i} className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-900 text-stone-400 border border-stone-800">
                    #{tag}
                  </span>
                ))}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-100 gourmet-title-gradient">
                {dish.name}
              </h1>
            </div>

            {/* Cooking & Nutrition Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center">
                <span className="text-stone-400 block text-[10px] uppercase">PREP TIME</span>
                <strong className="text-amber-400 text-sm">{dish.prepTimeMinutes} นาที</strong>
              </div>

              <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center">
                <span className="text-stone-400 block text-[10px] uppercase">COOK TIME</span>
                <strong className="text-orange-400 text-sm">{dish.cookTimeMinutes} นาที</strong>
              </div>

              <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center">
                <span className="text-stone-400 block text-[10px] uppercase">CALORIES</span>
                <strong className="text-rose-400 text-sm">{dish.caloriesPerServing} kcal</strong>
              </div>

              <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-center">
                <span className="text-stone-400 block text-[10px] uppercase">SERVINGS</span>
                <strong className="text-emerald-400 text-sm">{dish.servings} เสิร์ฟ</strong>
              </div>
            </div>

            {/* Rating Section */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-stone-900/40 border border-stone-800">
              <div className="flex items-center gap-3">
                <div className="text-2xl font-black text-amber-400">★ {dish.rating}</div>
                <div>
                  <div className="text-xs font-bold text-stone-200">คะแนนรีวิวความอร่อย</div>
                  <div className="text-[11px] text-stone-400 font-mono">ได้รับความนิยม จากผู้รีวิว {dish.reviewCount} คน</div>
                </div>
              </div>

              <div className="hidden sm:block text-right font-mono text-xs">
                <span className="text-stone-400">Meal Type:</span> <strong className="text-stone-200">{dish.mealType?.join(", ")}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Ingredients & Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Ingredients Column */}
        <div className="md:col-span-5 glass-panel rounded-3xl p-6 border border-stone-800 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <h3 className="text-lg font-bold text-stone-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              <span>วัตถุดิบและส่วนผสม</span>
            </h3>
            <span className="text-xs font-mono text-amber-400 font-bold">{dish.ingredients?.length} รายการ</span>
          </div>

          <ul className="space-y-2.5">
            {dish.ingredients?.map((ing, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm p-2.5 rounded-xl bg-stone-900/50 border border-stone-800/80 text-stone-300">
                <span className="w-5 h-5 rounded-md bg-amber-950 text-amber-400 text-xs flex items-center justify-center font-mono font-bold border border-amber-500/30">
                  ✓
                </span>
                <span>{ing}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions Column */}
        <div className="md:col-span-7 glass-panel rounded-3xl p-6 border border-stone-800 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <h3 className="text-lg font-bold text-stone-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
              <span>ขั้นตอนการทำ (Instructions)</span>
            </h3>
            <span className="text-xs font-mono text-rose-400 font-bold">{dish.instructions?.length} ขั้นตอน</span>
          </div>

          <div className="space-y-4">
            {dish.instructions?.map((step, idx) => (
              <div key={idx} className="flex gap-4 p-3.5 rounded-xl bg-stone-900/50 border border-stone-800/80 text-sm text-stone-300">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-rose-950 text-rose-400 text-xs font-mono font-bold flex items-center justify-center border border-rose-500/30">
                  {idx + 1}
                </div>
                <div className="pt-0.5 leading-relaxed">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
