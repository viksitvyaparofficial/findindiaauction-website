"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SidebarHiringCard from "@/components/SidebarHiringCard";
import ShareWidget from "@/components/ShareWidget";
import { AUCTIONS_DATA, AuctionItem } from "@/data/auctions";
import { BANKS_DATA } from "@/data/banks";
import { CATEGORIES_DATA } from "@/data/categories";
import { Search, Filter, RotateCcw, AlertCircle } from "lucide-react";

export default function AdvanceSearchPage() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [bankName, setBankName] = useState("");
  const [category, setCategory] = useState("");
  const [borrowerName, setBorrowerName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [possession, setPossession] = useState<"All" | "Physical" | "Symbolic">("All");

  const [allProperties, setAllProperties] = useState<AuctionItem[]>(AUCTIONS_DATA);
  const [filteredResults, setFilteredResults] = useState<AuctionItem[]>(AUCTIONS_DATA);
  const [hasSearched, setHasSearched] = useState(false);

  React.useEffect(() => {
    fetch("/api/properties")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setAllProperties(data.items);
          setFilteredResults(data.items);
        }
      })
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);

    const results = allProperties.filter((item) => {
      // Keyword match
      if (keyword.trim()) {
        const kw = keyword.toLowerCase();
        const matchesKw =
          item.title.toLowerCase().includes(kw) ||
          item.address.toLowerCase().includes(kw) ||
          (item.society && item.society.toLowerCase().includes(kw)) ||
          item.description.toLowerCase().includes(kw);
        if (!matchesKw) return false;
      }

      // Location match
      if (location.trim()) {
        const loc = location.toLowerCase();
        const matchesLoc =
          item.city.toLowerCase().includes(loc) ||
          item.locality.toLowerCase().includes(loc) ||
          item.state.toLowerCase().includes(loc) ||
          item.address.toLowerCase().includes(loc);
        if (!matchesLoc) return false;
      }

      // Bank match
      if (bankName && !item.bankName.toLowerCase().includes(bankName.toLowerCase())) {
        return false;
      }

      // Category match
      if (category && item.propertyType.toLowerCase() !== category.toLowerCase()) {
        return false;
      }

      // Borrower name match
      if (borrowerName.trim()) {
        const bName = borrowerName.toLowerCase();
        if (!item.borrowerName.toLowerCase().includes(bName)) return false;
      }

      // Price filter
      if (minPrice && item.reservePrice < Number(minPrice)) return false;
      if (maxPrice && item.reservePrice > Number(maxPrice)) return false;

      // Possession filter
      if (possession === "Physical" && item.possessionType !== "Physical Possession") return false;
      if (possession === "Symbolic" && item.possessionType !== "Symbolic Possession") return false;

      return true;
    });

    setFilteredResults(results);
  };

  const handleReset = () => {
    setKeyword("");
    setLocation("");
    setBankName("");
    setCategory("");
    setBorrowerName("");
    setFromDate("");
    setToDate("");
    setMinPrice("");
    setMaxPrice("");
    setPossession("All");
    setFilteredResults(allProperties);
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-4">
          <a href="/" className="hover:text-slate-800">Home</a> &gt; <span className="text-slate-800 font-semibold">Advance Search</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Advance Search Form Column */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <div className="border-b border-slate-200 pb-4 mb-6">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  Advance Search
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Filter verified bank foreclosures by keyword, location, lending institution, borrower, and reserve price
                </p>
              </div>

              {/* Form matching reference screenshot 5 */}
              <form onSubmit={handleSearch} className="space-y-5">
                {/* Keyword */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Keyword
                  </label>
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Building name, Road, Street, or any keyword"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900 placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter Locality, Village, Taluka, or City"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900 placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Bank Name, Category & Borrower Name */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Bank Name
                    </label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-800 font-medium"
                    >
                      <option value="">List Of Banks</option>
                      {BANKS_DATA.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-800 font-medium"
                    >
                      <option value="">All Category</option>
                      {CATEGORIES_DATA.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Borrower Name
                    </label>
                    <input
                      type="text"
                      value={borrowerName}
                      onChange={(e) => setBorrowerName(e.target.value)}
                      placeholder="Borrower / Defaulter name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900 placeholder-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* From Date & To Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      From Date
                    </label>
                    <input
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      To Date
                    </label>
                    <input
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-800 font-medium"
                    />
                  </div>
                </div>

                {/* Minimum Price & Maximum Price */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Minimum Price (₹)
                    </label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="e.g. 1000000"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900 placeholder-slate-400 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Maximum Price (₹)
                    </label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="e.g. 50000000"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900 placeholder-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* Possession Radio Buttons */}
                <div className="pt-2">
                  <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-700">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="possession"
                        checked={possession === "All"}
                        onChange={() => setPossession("All")}
                        className="w-4 h-4 text-[#e5252a] focus:ring-[#e5252a]"
                      />
                      <span>All Possession</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="possession"
                        checked={possession === "Physical"}
                        onChange={() => setPossession("Physical")}
                        className="w-4 h-4 text-[#e5252a] focus:ring-[#e5252a]"
                      />
                      <span>Physical Possession</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="possession"
                        checked={possession === "Symbolic"}
                        onChange={() => setPossession("Symbolic")}
                        className="w-4 h-4 text-[#e5252a] focus:ring-[#e5252a]"
                      />
                      <span>Symbolic Possession</span>
                    </label>
                  </div>
                </div>

                {/* Buttons */}
                <div className="pt-4 flex items-center gap-4">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#141b36] hover:bg-[#e5252a] text-white text-sm font-black tracking-wider uppercase rounded-lg shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    SEARCH AUCTION
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3 border border-slate-300 hover:bg-slate-100 text-slate-600 text-sm font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Results Section */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <h3 className="text-lg font-bold text-slate-900">
                  Search Results ({filteredResults.length} Properties Found)
                </h3>
                {hasSearched && (
                  <span className="text-xs text-slate-500 font-medium">
                    Filtered by your criteria
                  </span>
                )}
              </div>

              {filteredResults.length > 0 ? (
                <div className="space-y-4">
                  {filteredResults.map((auction) => (
                    <PropertyCard key={auction.id} auction={auction} />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                  <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                  <h4 className="text-base font-bold text-slate-800">No properties match your filter</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Try broadening your search terms or clearing the price range to view more bank auction opportunities.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-4 px-4 py-2 bg-[#141b36] text-white text-xs font-bold rounded-lg"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-80 shrink-0 space-y-6">
            <SidebarHiringCard />
            <ShareWidget />
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider mb-2">
                Need Specific Location Notice?
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Contact our team at <strong>+91 9540259535</strong> or email <strong>findindiaauction@gmail.com</strong> for custom newspaper auction tear-sheets and DRT notifications.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
