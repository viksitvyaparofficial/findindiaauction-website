"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CITIES_DATA } from "@/data/cities";
import { BANKS_DATA } from "@/data/banks";

export default function BankTabsSection() {
  const [activeTab, setActiveTab] = useState<"city" | "banks" | "cars" | "commercial">("city");

  return (
    <section className="bg-white py-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Tabs Bar matching reference screenshot 3 */}
        <div className="flex border-b border-slate-300 overflow-x-auto scrollbar-none gap-4 sm:gap-8">
          <button
            onClick={() => setActiveTab("city")}
            className={`pb-3 px-2 text-sm sm:text-base font-bold transition border-b-2 whitespace-nowrap cursor-pointer ${activeTab === "city"
                ? "border-[#0284c7] text-[#0284c7]"
                : "border-transparent text-slate-700 hover:text-slate-900"
              }`}
          >
            Bank Auctions by City
          </button>

          <button
            onClick={() => setActiveTab("banks")}
            className={`pb-3 px-2 text-sm sm:text-base font-bold transition border-b-2 whitespace-nowrap cursor-pointer ${activeTab === "banks"
                ? "border-[#0284c7] text-[#0284c7]"
                : "border-transparent text-slate-700 hover:text-slate-900"
              }`}
          >
            Top Banks
          </button>

          <button
            onClick={() => setActiveTab("cars")}
            className={`pb-3 px-2 text-sm sm:text-base font-bold transition border-b-2 whitespace-nowrap cursor-pointer ${activeTab === "cars"
                ? "border-[#0284c7] text-[#0284c7]"
                : "border-transparent text-slate-700 hover:text-slate-900"
              }`}
          >
            Bank Car Auction
          </button>

          <button
            onClick={() => setActiveTab("commercial")}
            className={`pb-3 px-2 text-sm sm:text-base font-bold transition border-b-2 whitespace-nowrap cursor-pointer ${activeTab === "commercial"
                ? "border-[#0284c7] text-[#0284c7]"
                : "border-transparent text-slate-700 hover:text-slate-900"
              }`}
          >
            Bank Commercial Auction
          </button>
        </div>

        {/* Tab 1: Bank Auctions by City (All user provided cities with counts) */}
        {activeTab === "city" && (
          <div className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-2 text-xs sm:text-sm">
              {CITIES_DATA.map((city) => (
                <Link
                  key={city.slug}
                  href={`/auctions?city=${encodeURIComponent(city.name)}`}
                  className="py-1 text-slate-700 hover:text-[#0284c7] hover:underline transition truncate"
                >
                  <span className="font-normal">{city.name}</span>{" "}
                  <span className="text-slate-500">({city.count})</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Top Banks */}
        {activeTab === "banks" && (
          <div className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-3 text-xs sm:text-sm">
              {BANKS_DATA.map((bank) => (
                <Link
                  key={bank.id}
                  href={`/auctions?bank=${encodeURIComponent(bank.name)}`}
                  className="py-1 text-slate-700 hover:text-[#0284c7] hover:underline transition flex items-center justify-between"
                >
                  <span className="font-normal truncate">{bank.name}</span>
                  <span className="text-slate-500 ml-1 shrink-0">({bank.count.toLocaleString()})</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Bank Car Auction */}
        {activeTab === "cars" && (
          <div className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <Link
                href="/auctions?category=Bank+Car+Auction&type=sedan"
                className="p-4 rounded border border-slate-200 hover:border-[#0284c7] hover:bg-slate-50 transition"
              >
                <div className="font-bold text-slate-900">Hatchback &amp; Sedan Bank Auctions</div>
                <div className="text-xs text-slate-500 mt-1">Maruti, Hyundai, Honda, Tata seized cars</div>
                <div className="text-xs font-semibold text-[#0284c7] mt-2">1,840+ Vehicles &rarr;</div>
              </Link>

              <Link
                href="/auctions?category=Bank+Car+Auction&type=suv"
                className="p-4 rounded border border-slate-200 hover:border-[#0284c7] hover:bg-slate-50 transition"
              >
                <div className="font-bold text-slate-900">SUV &amp; Luxury Vehicle Auctions</div>
                <div className="text-xs text-slate-500 mt-1">Fortuner, Thar, Scorpio, BMW, Mercedes</div>
                <div className="text-xs font-semibold text-[#0284c7] mt-2">2,150+ Vehicles &rarr;</div>
              </Link>

              <Link
                href="/auctions?category=Bank+Car+Auction&type=commercial"
                className="p-4 rounded border border-slate-200 hover:border-[#0284c7] hover:bg-slate-50 transition"
              >
                <div className="font-bold text-slate-900">Commercial Fleets &amp; Trucks</div>
                <div className="text-xs text-slate-500 mt-1">Tata Motors, Ashok Leyland, Eicher tippers</div>
                <div className="text-xs font-semibold text-[#0284c7] mt-2">900+ Vehicles &rarr;</div>
              </Link>
            </div>
          </div>
        )}

        {/* Tab 4: Bank Commercial Auction */}
        {activeTab === "commercial" && (
          <div className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm">
              <Link
                href="/auctions?category=Commercial+Property&type=shop"
                className="p-3 rounded border border-slate-200 hover:border-[#0284c7] transition"
              >
                <span className="font-bold text-slate-900 block">Retail Shops &amp; Showrooms</span>
                <span className="text-xs text-slate-500 mt-1 block">5,420+ Available</span>
              </Link>

              <Link
                href="/auctions?category=Commercial+Property&type=office"
                className="p-3 rounded border border-slate-200 hover:border-[#0284c7] transition"
              >
                <span className="font-bold text-slate-900 block">Corporate Office Spaces</span>
                <span className="text-xs text-slate-500 mt-1 block">4,180+ Available</span>
              </Link>

              <Link
                href="/auctions?category=Industrial+Plot+/+Factory"
                className="p-3 rounded border border-slate-200 hover:border-[#0284c7] transition"
              >
                <span className="font-bold text-slate-900 block">Industrial Sheds &amp; Factories</span>
                <span className="text-xs text-slate-500 mt-1 block">3,290+ Available</span>
              </Link>

              <Link
                href="/auctions?category=Land+and+Plot"
                className="p-3 rounded border border-slate-200 hover:border-[#0284c7] transition"
              >
                <span className="font-bold text-slate-900 block">Commercial Land &amp; Plots</span>
                <span className="text-xs text-slate-500 mt-1 block">2,840+ Available</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
