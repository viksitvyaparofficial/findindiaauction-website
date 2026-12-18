"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CITIES_DATA } from "@/data/cities";
import { BANKS_DATA } from "@/data/banks";
import { CATEGORIES_DATA } from "@/data/categories";
import { BLOGS_DATA } from "@/data/blogs";
import { MapPin, Landmark, Building, FileText, Compass, Search } from "lucide-react";

export default function SitemapPage() {
  const [cityFilter, setCityFilter] = useState("");

  const filteredCities = cityFilter.trim()
    ? CITIES_DATA.filter((c) =>
        c.name.toLowerCase().includes(cityFilter.toLowerCase()) ||
        c.state.toLowerCase().includes(cityFilter.toLowerCase())
      )
    : CITIES_DATA;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-xs space-y-10">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[11px] font-bold uppercase text-[#e5252a] tracking-wider">
              SITE DIRECTORY &amp; INDEX
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Find India Auction Sitemap
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Complete index of all bank auction categories, lending institutions, city directories, and portal resources.
            </p>
          </div>

          {/* Section 1: Main Pages */}
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-2 border-l-4 border-[#e5252a] pl-2.5">
              <Compass className="w-4 h-4 text-[#e5252a]" />
              Core Pages &amp; Services
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
              <Link href="/" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Home Page
              </Link>
              <Link href="/search" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Advance Search
              </Link>
              <Link href="/auctions" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                All Bank Auctions (85,000+)
              </Link>
              <Link href="/pricing" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Premium Plans &amp; Offers
              </Link>
              <Link href="/career" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Careers (We&apos;re Hiring)
              </Link>
              <Link href="/about" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                About Us
              </Link>
              <Link href="/contact" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Contact &amp; Support
              </Link>
              <Link href="/faq" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Frequently Asked Questions
              </Link>
              <Link href="/blog" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Bank Auction Blog Guides
              </Link>
              <Link href="/terms" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Terms &amp; Conditions
              </Link>
              <Link href="/privacy" className="p-3 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-800 hover:text-[#e5252a] hover:bg-red-50/50 transition">
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Section 2: Categories */}
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-2 border-l-4 border-[#e5252a] pl-2.5">
              <Building className="w-4 h-4 text-[#e5252a]" />
              Bank Auction Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              {CATEGORIES_DATA.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/auctions?category=${encodeURIComponent(cat.name)}`}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 hover:bg-red-50/50 hover:text-[#e5252a] flex items-center justify-between"
                >
                  <span className="font-bold text-slate-800">{cat.name}</span>
                  <span className="text-slate-500">({cat.count.toLocaleString()})</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Section 3: Banks */}
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-2 border-l-4 border-[#e5252a] pl-2.5">
              <Landmark className="w-4 h-4 text-[#e5252a]" />
              Lending Banks &amp; Institutions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
              {BANKS_DATA.map((bank) => (
                <Link
                  key={bank.id}
                  href={`/auctions?bank=${encodeURIComponent(bank.name)}`}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 hover:bg-red-50/50 hover:text-[#e5252a] flex items-center justify-between"
                >
                  <span className="font-semibold text-slate-800 truncate">{bank.name}</span>
                  <span className="text-slate-500 font-medium ml-1">({bank.count.toLocaleString()})</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Section 4: All 110+ Cities */}
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 border-l-4 border-[#e5252a] pl-2.5">
              <h2 className="text-base font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#e5252a]" />
                All 110+ Cities &amp; Districts Directory
              </h2>
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  placeholder="Filter city in sitemap..."
                  className="w-full pl-8 pr-3 py-1 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#e5252a]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
              {filteredCities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/auctions?city=${encodeURIComponent(city.name)}`}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-red-50/50 hover:text-[#e5252a] border border-slate-100 flex items-center justify-between transition"
                >
                  <span className="font-medium text-slate-800 truncate">{city.name}</span>
                  <span className="text-[11px] text-slate-400 font-normal ml-1">({city.count.toLocaleString()})</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Section 5: Blog Articles */}
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-2 border-l-4 border-[#e5252a] pl-2.5">
              <FileText className="w-4 h-4 text-[#e5252a]" />
              Guides &amp; Articles
            </h2>
            <div className="space-y-2 text-xs">
              {BLOGS_DATA.map((blog) => (
                <Link
                  key={blog.slug}
                  href={`/blog/${blog.slug}`}
                  className="block p-3 rounded-lg bg-slate-50 border border-slate-200 hover:bg-red-50/50 hover:text-[#e5252a]"
                >
                  <strong className="text-slate-900">{blog.title}</strong>
                  <span className="text-slate-400 ml-2">&bull; {blog.date}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
