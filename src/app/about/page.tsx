"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ShieldCheck, Building2, Users, Target, Phone, Mail, Award, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#141b36] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#e5252a]">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-black uppercase text-[#e5252a] tracking-wider bg-white/10 px-3 py-1 rounded-full">
              ABOUT US
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase mt-3">
              India&apos;s Leading Bank Auction Property Portal
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Empowering homebuyers, investors, and businesses to discover and acquire verified bank foreclosed 
              properties at substantial savings under the SARFAESI Act, 2002.
            </p>
          </div>
        </section>

        {/* Founder & Mission Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-[#e5252a] rounded-lg text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                FOUNDER &amp; MANAGING DIRECTOR
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                M K TYAGI &mdash; Visionary Leadership in Bank Auctions
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Under the strategic guidance of <strong>M K TYAGI</strong>, FIND INDIA AUCTION was founded with a single mission: 
                to eliminate opacity and procedural hurdles in the Indian distressed real estate market. 
                Historically, bank auction notices were scattered across hundreds of obscure regional newspapers and difficult-to-navigate 
                DRT (Debt Recovery Tribunal) and bank portals.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                FIND INDIA AUCTION brings every active foreclosure notice together in real time across <strong>all categories</strong> 
                (flats, independent houses, retail shops, offices, industrial factories, and repossessed vehicles) across 
                <strong> all 28 Indian states and union territories</strong>.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-slate-800">
                <div className="bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200">
                  Direct Line: <a href="tel:919540259535" className="text-[#e5252a]">+91 9540259535</a>
                </div>
                <div className="bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200">
                  Alternate: <a href="tel:919718929595" className="text-[#e5252a]">+91 9718929595</a>
                </div>
                <div className="bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200">
                  Support: <a href="mailto:findindiaauction@gmail.com" className="text-[#e5252a]">findindiaauction@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-[#141b36] to-[#0c1124] rounded-2xl p-8 text-white space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/logo.png"
                    alt="FIA Logo"
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">FIND INDIA AUCTION</h3>
                  <p className="text-xs text-slate-300">National Bank Auction Network</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/80 text-center">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="text-2xl font-black text-[#e5252a]">85,000+</span>
                  <span className="block text-xs text-slate-300 mt-1">Auctions Aggregated</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="text-2xl font-black text-amber-400">110+</span>
                  <span className="block text-xs text-slate-300 mt-1">Cities Covered</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="text-2xl font-black text-emerald-400">45+</span>
                  <span className="block text-xs text-slate-300 mt-1">Partner Banks</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="text-2xl font-black text-blue-400">1,50,000+</span>
                  <span className="block text-xs text-slate-300 mt-1">Registered Bidders</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="bg-white py-16 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-black text-center text-slate-900 uppercase tracking-tight mb-12">
              Our Core Guarantees to Bidders
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-red-100 text-[#e5252a] flex items-center justify-center mb-4">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">100% Genuine Public Notices</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Every listing is cross-referenced with statutory notifications published under the SARFAESI Act, 2002, 
                  ensuring authentic reserve rates, correct boundary schedules, and official Authorised Officer contact numbers.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#141b36] flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">Physical Possession Distinction</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  We clearly categorize properties under Physical Possession versus Symbolic Possession so homebuyers 
                  can make confident decisions without fearing tenancy or eviction disputes.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900">Direct Human Advisory</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Our subscribers enjoy dedicated telephonic and WhatsApp assistance from auction specialists for EMD submission, 
                  DRT inquiries, and digital e-auction platform bidding.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

