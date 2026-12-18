"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Home } from "lucide-react";
import { CITIES_DATA } from "@/data/cities";
import { CATEGORIES_DATA } from "@/data/categories";

export default function SearchHero() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredCities = location.trim().length > 0
    ? CITIES_DATA.filter((c) =>
        c.name.toLowerCase().includes(location.toLowerCase()) ||
        c.state.toLowerCase().includes(location.toLowerCase())
      ).slice(0, 8)
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.append("city", location.trim());
    if (category) params.append("category", category);
    router.push(`/auctions?${params.toString()}`);
  };

  const selectCity = (cityName: string) => {
    setLocation(cityName);
    setShowSuggestions(false);
  };

  return (
    <div className="relative min-h-[460px] sm:min-h-[500px] flex items-center justify-center bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Hero Image matching reference screenshot 3 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&auto=format&fit=crop&q=80')",
        }}
      />
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px]" />

      {/* Central Search Card exactly matching findauction.in screenshot 3 */}
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        <div className="bg-white rounded-md shadow-2xl p-6 sm:p-8 border border-slate-200">
          <div className="flex items-center justify-center gap-2 mb-5">
            <Home className="w-5 h-5 text-slate-700" />
            <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
              Bank Auction Properties in India
            </h1>
          </div>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-2 sm:gap-3">
              {/* Location Input */}
              <div className="relative flex-1">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Neighborhood, City or State"
                  className="w-full px-4 py-3 bg-white text-slate-800 text-sm rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#141b36] placeholder-slate-400"
                />

                {/* Autocomplete Dropdown */}
                {showSuggestions && filteredCities.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded shadow-xl border border-slate-200 z-50 overflow-hidden text-xs max-h-60 overflow-y-auto">
                    {filteredCities.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => selectCity(c.name)}
                        className="w-full px-4 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between text-slate-800 hover:text-[#e5252a] border-b border-slate-100 last:border-none cursor-pointer"
                      >
                        <span className="font-semibold">{c.name}, {c.state}</span>
                        <span className="text-slate-400">{c.count.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Category Select */}
              <div className="md:w-56">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full py-3 px-3.5 bg-white text-slate-700 text-sm rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#141b36]"
                >
                  <option value="">All Category</option>
                  {CATEGORIES_DATA.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* SEARCH Button in Green matching findauction.in screenshot 3 */}
              <button
                type="submit"
                className="px-8 py-3 bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold text-sm tracking-wider uppercase rounded shadow-xs hover:shadow transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4 stroke-[3]" />
                <span>SEARCH</span>
              </button>
            </div>
          </form>

          {/* Popular searches row matching findauction.in */}
          <div className="mt-4 pt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Popular:</span>
            <Link
              href="/auctions?city=Mumbai&category=Flat+and+Floor"
              className="text-[#0284c7] hover:underline"
            >
              Flat in Mumbai
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              href="/auctions?city=New+Delhi&category=House+and+Villa"
              className="text-[#0284c7] hover:underline"
            >
              House in New Delhi
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              href="/auctions?city=Bangalore&category=Commercial+Property"
              className="text-[#0284c7] hover:underline"
            >
              Commercial in Bangalore
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              href="/auctions?city=Pune&category=Bank+Car+Auction"
              className="text-[#0284c7] hover:underline"
            >
              Cars in Pune
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
