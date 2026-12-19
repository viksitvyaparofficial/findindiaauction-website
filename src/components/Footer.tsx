"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight, ExternalLink } from "lucide-react";
import { CITIES_DATA } from "@/data/cities";

export default function Footer() {
  const topCities = CITIES_DATA.slice(0, 24);

  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200">
      {/* Upper Footer: Brand info & Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand & Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-56 sm:w-64 h-16 sm:h-20">
                <Image
                  src="/images/logo.png"
                  alt="Find India Auction"
                  fill
                  sizes="260px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Find India Auction is India&apos;s leading platform for verified bank foreclosures,
              SARFAESI mortgaged properties, repossessed vehicles, industrial factories, and commercial
              assets across all public &amp; private Indian banks.
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#e5252a]" />
                Leadership &amp; Contact
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-3.5 h-3.5 text-[#e5252a]" />
                <span>+91-9540259535 / +91-9718929595</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-3.5 h-3.5 text-[#e5252a]" />
                <a href="mailto:findindiaauction@gmail.com" className="hover:text-[#e5252a] underline">
                  findindiaauction@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-[#e5252a]" />
                <span>New Delhi / Mumbai, India (Pan-India Service)</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-l-3 border-[#e5252a] pl-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> Home
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> Advance Search
                </Link>
              </li>
              <li>
                <Link href="/auctions" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> All Bank Auctions
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> Premium Membership
                </Link>
              </li>
              <li>
                <Link href="/career" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> Careers (We&apos;re Hiring)
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> Bank Auction Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> FAQs
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e5252a] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#e5252a]" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-l-3 border-[#e5252a] pl-2">
              Auction Categories
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/auctions?category=Flat+and+Floor" className="hover:text-[#e5252a] transition">
                  Bank Auction Flats &amp; Floors
                </Link>
              </li>
              <li>
                <Link href="/auctions?category=House+and+Villa" className="hover:text-[#e5252a] transition">
                  Independent Houses &amp; Villas
                </Link>
              </li>
              <li>
                <Link href="/auctions?category=Commercial+Property" className="hover:text-[#e5252a] transition">
                  Commercial Offices &amp; Shops
                </Link>
              </li>
              <li>
                <Link href="/auctions?category=Industrial+Plot+/+Factory" className="hover:text-[#e5252a] transition">
                  Industrial Plots &amp; Sheds
                </Link>
              </li>
              <li>
                <Link href="/auctions?category=Land+and+Plot" className="hover:text-[#e5252a] transition">
                  Residential &amp; Farm Plots
                </Link>
              </li>
              <li>
                <Link href="/auctions?category=Bank+Car+Auction" className="hover:text-[#e5252a] transition">
                  Bank Repossessed Cars &amp; SUVs
                </Link>
              </li>
              <li>
                <Link href="/auctions?possession=Physical+Possession" className="text-emerald-600 font-semibold hover:underline">
                  Physical Possession Auctions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Policy */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-l-3 border-[#e5252a] pl-2">
              Legal &amp; Policy
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/terms" className="hover:text-[#e5252a] transition flex items-center gap-1">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#e5252a] transition flex items-center gap-1">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-[#e5252a] transition flex items-center gap-1">
                  HTML Sitemap
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#e5252a] transition flex items-center gap-1">
                  Subscription &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/faq#disclaimer" className="hover:text-[#e5252a] transition flex items-center gap-1">
                  SARFAESI Legal Disclaimer
                </Link>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <span className="text-[11px] text-slate-500 uppercase tracking-wider block mb-2 font-medium">
                Need Instant Assistance?
              </span>
              <a
                href="https://wa.me/919540259535?text=Hello%20Find%20India%20Auction,%20I%20am%20interested%20in%20bank%20auction%20properties"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition shadow-xs"
              >
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Major Cities Quick Links bar */}
        <div className="mt-10 pt-6 border-t border-slate-200">
          <h5 className="text-xs font-bold uppercase text-slate-900 tracking-wider mb-3">
            Bank Auction Properties by City:
          </h5>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-600">
            {topCities.map((city) => (
              <Link
                key={city.slug}
                href={`/auctions?city=${encodeURIComponent(city.name)}`}
                className="hover:text-[#0284c7] transition"
              >
                {city.name} ({city.count.toLocaleString()})
              </Link>
            ))}
            <Link href="/sitemap" className="text-[#e5252a] font-bold hover:underline">
              View All 110+ Cities &rarr;
            </Link>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed space-y-2">
          <p>
            Disclaimer: <strong>FIND INDIA AUCTION</strong> provides information aggregated from public domain
            advertisements published by various banks, DRTs, financial institutions, and official e-auction platforms under
            the SARFAESI Act, 2002. While we strive to verify all information, prospective bidders are advised to inspect
            properties physically and verify legal titles, encumbrances, and municipal dues directly with the respective bank&apos;s
            Authorised Officer before bidding.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-3 border-t border-slate-100 text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} FIND INDIA AUCTION. All Rights Reserved.{" "}
              <span className="mx-1">|</span>{" "}
              Developed by{" "}
              <a
                href="https://viksitvyapar.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-700 hover:text-[#e5252a] underline-offset-2 hover:underline"
              >
                Viksit Vyapar
              </a>
            </p>
            <div className="flex items-center gap-4 mt-2 sm:mt-0 text-xs">
              <Link href="/terms" className="hover:text-slate-800">Terms &amp; Conditions</Link>
              <span>|</span>
              <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
              <span>|</span>
              <Link href="/sitemap" className="hover:text-slate-800">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
