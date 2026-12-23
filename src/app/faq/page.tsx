"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FAQS_DATA } from "@/data/faqs";
import { ChevronDown, HelpCircle, Phone, Mail, Search } from "lucide-react";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "General", "Bidding", "Legal", "Subscription"];

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    if (activeCategory !== "All" && faq.category !== activeCategory) return false;
    if (faqSearch.trim()) {
      const q = faqSearch.toLowerCase();
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#141b36] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#e5252a]">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-black uppercase text-[#e5252a] tracking-wider bg-white/10 px-3 py-1 rounded-full">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase mt-3">
              Bank Auction Help &amp; Knowledge Base
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about SARFAESI bidding, EMD deposits, title searches, physical possession, and subscription benefits.
            </p>

            {/* FAQ Search */}
            <div className="mt-8 max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search question, e.g. EMD refund, loan, possession..."
                className="w-full pl-12 pr-4 py-3 bg-white text-slate-900 rounded-xl shadow-lg border-none focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-sm"
              />
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${activeCategory === cat
                    ? "bg-[#141b36] text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span className="text-sm sm:text-base flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#e5252a] shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#e5252a]" : ""
                        }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Still Have Questions Box */}
          <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs">
            <h3 className="text-lg font-black text-slate-900 uppercase">
              Still Have Questions Regarding a Specific Property Auction?
            </h3>
            <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
              Our team and legal auction advisory professionals are available to answer your questions.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
              <a
                href="https://wa.me/919540259535" target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#141b36] hover:bg-[#e5252a] text-white rounded-xl transition flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4" /> Call WhatsApp Support
              </a>
              <a
                href="mailto:findindiaauction@gmail.com"
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl transition flex items-center gap-1.5 border border-slate-300"
              >
                <Mail className="w-4 h-4" /> findindiaauction@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
