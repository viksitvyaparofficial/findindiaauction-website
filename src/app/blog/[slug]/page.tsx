"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShareWidget from "@/components/ShareWidget";
import SidebarHiringCard from "@/components/SidebarHiringCard";
import { BLOGS_DATA } from "@/data/blogs";
import { Calendar, User, Clock, ArrowLeft, Tag, ShieldCheck } from "lucide-react";

export default function SingleBlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const blog = BLOGS_DATA.find((b) => b.slug === slug) || BLOGS_DATA[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-slate-800">Home</Link>
            <span>&gt;</span>
            <Link href="/blog" className="hover:text-slate-800">Blog</Link>
            <span>&gt;</span>
            <span className="text-slate-900 font-semibold truncate max-w-sm">{blog.title}</span>
          </div>
          <Link href="/blog" className="font-bold text-[#141b36] hover:text-[#e5252a] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Guides
          </Link>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Article Content */}
          <article className="flex-1 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs">
            <div className="mb-6 pb-6 border-b border-slate-100">
              <span className="text-xs font-bold uppercase text-[#e5252a] bg-red-50 px-2.5 py-1 rounded">
                {blog.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3 leading-tight">
                {blog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <User className="w-4 h-4 text-[#e5252a]" /> By {blog.author}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400" /> {blog.date}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" /> {blog.readTime}
                </span>
              </div>
            </div>

            {/* Paragraphs */}
            <div className="prose max-w-none space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {blog.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Author Bio Box */}
            <div className="mt-10 p-6 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#141b36] text-white flex items-center justify-center font-bold text-lg shrink-0">
                MT
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Find India Auction Team</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Founder &amp; Bank Auction Specialist at Find India Auction. Assisting buyers with SARFAESI title search, EMD bidding, and property acquisitions.
                </p>
              </div>
            </div>
          </article>

          {/* Right Sidebar */}
          <div className="lg:w-80 shrink-0 space-y-6">
            <SidebarHiringCard />
            <ShareWidget />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
