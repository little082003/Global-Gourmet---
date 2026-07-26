"use client";

import { useState, useEffect } from "react";
import Header from "./components/Header";
import DishCard from "./components/DishCard";

export default function Home() {
  const [dishes, setDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Country/Cuisine Options
  const countryFilters = [
    { label: "ทั้งหมด (ALL)", value: "ALL", flag: "🌐" },
    { label: "อิตาลี (Italy)", value: "Italian", flag: "🇮🇹" },
    { label: "เอเชีย (Asian/Japan)", value: "Asian", flag: "🇯🇵" },
    { label: "เม็กซิโก (Mexico)", value: "Mexican", flag: "🇲🇽" },
    { label: "อินเดีย (India)", value: "Indian", flag: "🇮🇳" },
    { label: "อเมริกา (USA)", value: "American", flag: "🇺🇸" },
    { label: "สเปน/ยุโรป (Spain)", value: "Spanish", flag: "🇪🇸" },
    { label: "กรีซ (Greece)", value: "Greek", flag: "🇬🇷" },
    { label: "ตุรกี (Turkey)", value: "Turkish", flag: "🇹🇷" },
  ];

  // Fetch Recipes Data from DummyJSON API
  useEffect(() => {
    const fetchDishes = async () => {
      setLoading(true);
      setError(null);
      try {
        let url = "https://dummyjson.com/recipes";
        if (activeQuery.trim() !== "") {
          url = `https://dummyjson.com/recipes/search?q=${encodeURIComponent(activeQuery.trim())}`;
        }

        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Failed to fetch API data (Status: ${res.status})`);
        }
        const data = await res.json();
        setDishes(data.recipes || []);
      } catch (err) {
        console.error("Error fetching dishes API:", err);
        setError("ไม่สามารถเชื่อมต่อกับ API ได้ กรุณาลองใหม่อีกครั้ง");
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, [activeQuery]);

  // Handle Search Submission (Condition 1: input search + search button)
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveQuery(searchTerm);
  };

  // Reset Search
  const handleResetSearch = () => {
    setSearchTerm("");
    setActiveQuery("");
    setSelectedCuisine("ALL");
  };

  // Filter recipes by selected country/cuisine
  const filteredDishes = dishes.filter((item) => {
    if (selectedCuisine === "ALL") return true;
    const lowerCuisine = selectedCuisine.toLowerCase();
    const matchesCuisine = item.cuisine?.toLowerCase().includes(lowerCuisine);
    const matchesTags = item.tags?.some((t) => t.toLowerCase().includes(lowerCuisine));
    return matchesCuisine || matchesTags;
  });

  return (
    <div className="space-y-8">
      {/* Header Banner Component */}
      <Header />

      {/* Search Form Box (Condition 1 requirement: input search & search button) */}
      <div className="glass-panel rounded-2xl p-6 border border-amber-500/30">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-amber-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              id="search-input"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ค้นหาชื่ออาหาร ส่วนผสม หรือประเทศ (เช่น Pizza, Pasta, Chicken, Curry, Tacos...)"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-stone-900/90 border border-amber-500/30 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 text-sm transition-all"
            />
          </div>

          {/* Search Button */}
          <button
            id="search-button"
            type="submit"
            className="px-6 py-3.5 rounded-xl text-sm font-bold text-stone-950 gourmet-glow-button flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>ค้นหาเมนูอาหาร</span>
          </button>

          {activeQuery && (
            <button
              type="button"
              onClick={handleResetSearch}
              className="px-4 py-3.5 rounded-xl text-sm font-semibold bg-stone-800 text-stone-300 hover:bg-stone-700 transition-colors cursor-pointer"
            >
              ล้างคำค้น
            </button>
          )}
        </form>
      </div>


      {/* Country Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-mono font-bold text-stone-500 uppercase tracking-wider pr-2">COUNTRY:</span>
        {countryFilters.map((item) => (
          <button
            key={item.value}
            onClick={() => setSelectedCuisine(item.value)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              selectedCuisine === item.value
                ? "bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/30 scale-105"
                : "bg-stone-900 text-stone-400 border border-stone-800 hover:border-stone-700 hover:text-stone-200"
            }`}
          >
            <span className="text-sm">{item.flag}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs font-mono text-stone-400 border-b border-stone-800/80 pb-3">
        <div>
          <span>พบรายการอาหารทั้งหมด: </span>
          <strong className="text-amber-400 font-bold">{filteredDishes.length}</strong> เมนู
          {activeQuery && <span className="text-rose-400"> (ผลการค้นหา: "{activeQuery}")</span>}
        </div>
        <div className="text-stone-500 hidden sm:block">คลิกที่เมนูเพื่อเปิดดูสูตรและส่วนผสมแบบเต็ม</div>
      </div>

      {/* Main Grid View */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-panel rounded-2xl p-4 h-80 animate-pulse flex flex-col justify-between">
              <div className="bg-stone-800/60 rounded-xl h-44 w-full"></div>
              <div className="space-y-2 mt-4">
                <div className="bg-stone-800/60 h-5 w-3/4 rounded"></div>
                <div className="bg-stone-800/40 h-4 w-1/2 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-4 border-rose-500/30">
          <div className="w-12 h-12 mx-auto rounded-full bg-rose-950/80 text-rose-400 flex items-center justify-center font-bold text-xl border border-rose-500/40">
            !
          </div>
          <p className="text-rose-400 font-semibold">{error}</p>
          <button
            onClick={handleResetSearch}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-stone-800 text-stone-200 hover:bg-stone-700 transition-colors cursor-pointer"
          >
            ลองใหม่อีกครั้ง
          </button>
        </div>
      ) : filteredDishes.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-4 border-amber-500/30">
          <div className="w-12 h-12 mx-auto rounded-full bg-amber-950/80 text-amber-400 flex items-center justify-center text-xl">
            🍲
          </div>
          <h3 className="text-lg font-bold text-stone-200">ไม่พบรายการอาหารตามเงื่อนไข</h3>
          <p className="text-stone-400 text-sm">ลองเปลี่ยนคำค้นหา หรือเลือกประเทศอื่นดูครับ</p>
          <button
            onClick={handleResetSearch}
            className="px-4 py-2 rounded-lg text-xs font-bold text-stone-950 bg-amber-400 hover:bg-amber-300 transition-colors cursor-pointer"
          >
            ดูเมนูอาหารทั้งหมด
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      )}
    </div>
  );
}
