"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SidebarHiringCard from "@/components/SidebarHiringCard";
import ShareWidget from "@/components/ShareWidget";
import TopLocalitiesCard from "@/components/TopLocalitiesCard";
import { AUCTIONS_DATA } from "@/data/auctions";
import { CITIES_DATA } from "@/data/cities";
import { Filter, SlidersHorizontal, ArrowUpDown } from "lucide-react";

function AuctionsContent() {
  const searchParams = useSearchParams();
  const cityParam = searchParams.get("city") || "";
  const catParam = searchParams.get("category") || "";
  const bankParam = searchParams.get("bank") || "";
  const locParam = searchParams.get("location") || "";

  const [activeSort, setActiveSort] = useState("default");
  const [activePill, setActivePill] = useState("all");
  const [selectedCity, setSelectedCity] = useState(cityParam || "");
  const [allProperties, setAllProperties] = useState<typeof AUCTIONS_DATA>([]);

  React.useEffect(() => {
    fetch("/api/properties")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.items)) {
          setAllProperties(data.items);
        }
      })
      .catch(() => {});
  }, []);

  // Filter listings based on URL params and user selections
  const filteredListings = useMemo(() => {
    let list = [...allProperties];

    if (selectedCity) {
      const q = selectedCity.toLowerCase();
      list = list.filter(
        (i) =>
          i.city.toLowerCase().includes(q) ||
          i.address.toLowerCase().includes(q) ||
          i.title.toLowerCase().includes(q) ||
          i.propertyType.toLowerCase().includes(q) ||
          (i.locality && i.locality.toLowerCase().includes(q)) ||
          (i.bankName && i.bankName.toLowerCase().includes(q))
      );
    }

    if (catParam) {
      list = list.filter((i) => i.propertyType.toLowerCase().includes(catParam.toLowerCase()));
    }

    if (bankParam) {
      list = list.filter((i) => i.bankName.toLowerCase().includes(bankParam.toLowerCase()));
    }

    if (locParam) {
      const locLower = locParam.toLowerCase();
      list = list.filter((i) =>
        i.locality.toLowerCase().includes(locLower) ||
        i.address.toLowerCase().includes(locLower) ||
        i.city.toLowerCase().includes(locLower)
      );
    }

    // Pill filters
    if (activePill === "physical") {
      list = list.filter((i) => i.possessionType === "Physical Possession");
    } else if (activePill === "vashi") {
      list = list.filter((i) => i.locality.toLowerCase().includes("vashi") || i.address.toLowerCase().includes("vashi"));
    } else if (activePill === "andheri") {
      list = list.filter((i) => i.locality.toLowerCase().includes("andheri") || i.address.toLowerCase().includes("andheri"));
    } else if (activePill === "panvel") {
      list = list.filter((i) => i.locality.toLowerCase().includes("panvel") || i.address.toLowerCase().includes("panvel") || i.address.toLowerCase().includes("kharghar"));
    }

    // Sorting
    if (activeSort === "price-low") {
      list.sort((a, b) => a.reservePrice - b.reservePrice);
    } else if (activeSort === "price-high") {
      list.sort((a, b) => b.reservePrice - a.reservePrice);
    } else if (activeSort === "discount") {
      list.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
    }

    return list;
  }, [selectedCity, catParam, bankParam, locParam, activePill, activeSort]);

  // Lookup city count from user's data
  const currentCityObj = CITIES_DATA.find(
    (c) => c.name.toLowerCase() === selectedCity.toLowerCase()
  );
  const cityAuctionCount = currentCityObj ? currentCityObj.count.toLocaleString() : "8,724";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      {/* Top search sub-bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Selected City:</span>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="py-1 px-2.5 font-bold text-slate-800 bg-slate-100 rounded-md border border-slate-300"
            >
              <option value="">All Cities</option>
              {CITIES_DATA.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="text-slate-500">
            Showing <strong className="text-slate-900">{filteredListings.length}</strong> verified auctions in {selectedCity}
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Listings Column matching reference screenshot 2 */}
          <div className="flex-1 space-y-5">
            {/* Page Title: "8724 Bank Auction Flat in Mumbai" */}
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {filteredListings.length} Bank Auction {catParam || "Properties"} {selectedCity ? `in ${selectedCity}` : ""}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                SARFAESI public notices, sealed tender bids, and E-Auction schedules
              </p>
            </div>

            {/* Filter Pills row matching reference screenshot 2 */}
            <div className="flex flex-wrap items-center gap-2 text-xs pt-1 pb-2">
              <div className="flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-1.5 rounded-lg shadow-2xs font-semibold text-slate-700">
                <span>Sort By:</span>
                <select
                  value={activeSort}
                  onChange={(e) => setActiveSort(e.target.value)}
                  className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="default">Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="discount">Highest Discount %</option>
                </select>
              </div>

              <button
                onClick={() => setActivePill("all")}
                className={`px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${activePill === "all"
                    ? "bg-[#141b36] text-white border-[#141b36]"
                    : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                  }`}
              >
                All
              </button>

              <button
                onClick={() => setActivePill("physical")}
                className={`px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${activePill === "physical"
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                  }`}
              >
                Physical Possession
              </button>

              <button
                onClick={() => setActivePill("vashi")}
                className={`px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${activePill === "vashi"
                    ? "bg-[#e5252a] text-white border-[#e5252a]"
                    : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                  }`}
              >
                Vashi / Navi Mumbai
              </button>

              <button
                onClick={() => setActivePill("andheri")}
                className={`px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${activePill === "andheri"
                    ? "bg-[#e5252a] text-white border-[#e5252a]"
                    : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                  }`}
              >
                Andheri / Borivali
              </button>

              <button
                onClick={() => setActivePill("panvel")}
                className={`px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${activePill === "panvel"
                    ? "bg-[#e5252a] text-white border-[#e5252a]"
                    : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                  }`}
              >
                Kharghar / Panvel
              </button>
            </div>

            {/* List of Properties */}
            <div className="space-y-4">
              {filteredListings.length > 0 ? (
                filteredListings.map((auction) => (
                  <PropertyCard key={auction.id} auction={auction} />
                ))
              ) : (
                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
                  <p className="text-sm font-bold text-slate-800">
                    No properties currently match this exact filter in {selectedCity}.
                  </p>
                  <button
                    onClick={() => {
                      setActivePill("all");
                      setActiveSort("default");
                    }}
                    className="mt-3 px-4 py-2 bg-[#141b36] text-white text-xs font-bold rounded-lg"
                  >
                    Reset Filter Pills
                  </button>
                </div>
              )}
            </div>

            {/* Pagination simulator */}
            <div className="pt-6 flex items-center justify-between border-t border-slate-200 text-xs text-slate-600">
              <span>Showing 1 to {filteredListings.length} of {cityAuctionCount} properties</span>
              <div className="flex items-center gap-1">
                <button className="px-3 py-1.5 rounded border border-slate-300 bg-white font-bold text-slate-800 hover:bg-slate-50">1</button>
                <button className="px-3 py-1.5 rounded border border-slate-300 bg-white font-medium text-slate-600 hover:bg-slate-50">2</button>
                <button className="px-3 py-1.5 rounded border border-slate-300 bg-white font-medium text-slate-600 hover:bg-slate-50">3</button>
                <span className="px-1">...</span>
                <button className="px-3 py-1.5 rounded border border-slate-300 bg-white font-medium text-slate-600 hover:bg-slate-50">Next &rarr;</button>
              </div>
            </div>
          </div>

          {/* Right Sidebar matching reference screenshot 2 */}
          <div className="lg:w-80 shrink-0 space-y-6">
            <SidebarHiringCard />
            <ShareWidget />
            <TopLocalitiesCard city={selectedCity} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function AuctionsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading auction listings...</div>}>
      <AuctionsContent />
    </Suspense>
  );
}

