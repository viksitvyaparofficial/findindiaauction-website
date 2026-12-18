"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BLOGS_DATA } from "@/data/blogs";
import { Calendar, User, Clock, ArrowRight, BookOpen } from "lucide-react";

export default function BlogListingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#141b36] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#e5252a]">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-black uppercase text-[#e5252a] tracking-wider bg-white/10 px-3 py-1 rounded-full">
              AUCTION ARTICLES &amp; GUIDES
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase mt-3">
              Bank Foreclosure Knowledge Center
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              In-depth legal analysis, bidder strategies, SARFAESI Act insights, and market trends across India.
            </p>
          </div>
        </section>

        {/* Listing Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS_DATA.map((blog) => (
              <article
                key={blog.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-[#141b36] hover:shadow-lg transition flex flex-col justify-between"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
                    <span className="font-bold text-[#e5252a] bg-red-50 px-2 py-0.5 rounded">
                      {blog.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {blog.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 hover:text-[#e5252a] transition line-clamp-2">
                    <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="p-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1 font-medium">
                    <User className="w-3.5 h-3.5 text-slate-400" /> {blog.author}
                  </span>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="font-bold text-[#141b36] hover:text-[#e5252a] flex items-center gap-1"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

