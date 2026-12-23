"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShareWidget from "@/components/ShareWidget";
import SidebarHiringCard from "@/components/SidebarHiringCard";
import { AUCTIONS_DATA } from "@/data/auctions";
import {
  Building2,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  FileText,
  Download,
  Phone,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Landmark,
  User,
  ArrowLeft,
  Tag,
  ExternalLink
} from "lucide-react";

export default function SingleAuctionPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [downloadModal, setDownloadModal] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");

  const auction = AUCTIONS_DATA.find((item) => item.id === id) || AUCTIONS_DATA[0];

  const formatINR = (val: number) => "₹ " + val.toLocaleString("en-IN");

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => setInquirySent(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      {/* Breadcrumb bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-slate-800">Home</Link>
            <span>&gt;</span>
            <Link href="/auctions" className="hover:text-slate-800">Auctions</Link>
            <span>&gt;</span>
            <span className="text-slate-900 font-semibold truncate max-w-xs">{auction.title}</span>
          </div>
          <Link
            href="/auctions"
            className="flex items-center gap-1 font-bold text-[#141b36] hover:text-[#e5252a]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Listings
          </Link>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Auction Details Column */}
          <div className="flex-1 space-y-6">
            {/* Header section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">
                  Auction ID: <strong className="text-slate-900">{auction.id}</strong>
                </span>

                <span
                  className={`px-3 py-1 text-xs font-bold rounded-md shadow-xs flex items-center gap-1.5 ${auction.possessionType === "Physical Possession"
                      ? "bg-emerald-600 text-white"
                      : "bg-amber-500 text-white"
                    }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {auction.possessionType}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {auction.title}
              </h1>

              {auction.society && (
                <div className="flex items-center gap-2 text-sm text-slate-600 font-medium mt-1">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  <span>Project / Society: <strong className="text-slate-900">{auction.society}</strong></span>
                </div>
              )}

              <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
                <MapPin className="w-4 h-4 text-[#e5252a] shrink-0" />
                <span>{auction.address}</span>
              </div>

              {/* Price & EMD summary box */}
              <div className="mt-6 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <span className="text-xs font-bold uppercase text-slate-400 block">RESERVE PRICE</span>
                  <div className="text-2xl font-black text-emerald-700 mt-0.5">
                    {formatINR(auction.reservePrice)}
                  </div>
                  {auction.originalPrice && auction.discountPercent ? (
                    <span className="inline-block mt-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      {auction.discountPercent}% below estimated ₹ {auction.originalPrice.toLocaleString("en-IN")}
                    </span>
                  ) : null}
                </div>

                <div>
                  <span className="text-xs font-bold uppercase text-slate-400 block">EMD (10%)</span>
                  <div className="text-xl font-black text-slate-900 mt-0.5">
                    {formatINR(auction.emdAmount)}
                  </div>
                  <span className="text-xs text-slate-500 mt-1 block">
                    Last Date: <strong>{auction.emdLastDate}</strong>
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase text-slate-400 block">AUCTION DATE &amp; TIME</span>
                  <div className="text-base font-bold text-[#e5252a] mt-0.5 flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {auction.auctionDate}
                  </div>
                  <span className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {auction.auctionTime}
                  </span>
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDownloadModal(true)}
                  className="px-5 py-2.5 bg-[#141b36] hover:bg-[#e5252a] text-white text-xs sm:text-sm font-bold rounded-lg transition flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Bank Notice (PDF)</span>
                </button>

                <a
                  href="https://wa.me/919540259535?text=Hello%20Find%20India%20Auction,%20I%20am%20interested%20in%20Auction%20ID%20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-lg transition flex items-center gap-2 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Inquire via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Property Image Showcase */}
            <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden shadow-sm border border-slate-200">
              <Image
                src={auction.imageUrl}
                alt={auction.title}
                fill
                priority
                unoptimized
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-xs text-white px-3 py-1.5 rounded-lg text-xs font-semibold">
                Area / Dimension: {auction.areaSqFt}
              </div>
            </div>

            {/* Official Bank Details & Inspection */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight pb-3 border-b border-slate-100 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-[#e5252a]" />
                Lending Bank &amp; Official Authorised Contact
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Bank Name</span>
                  <p className="font-bold text-slate-900">{auction.bankName}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Branch / Zonal Office</span>
                  <p className="font-semibold text-slate-800">{auction.branch}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Authorised Officer</span>
                  <p className="font-semibold text-slate-800">{auction.authorisedOfficer}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Officer Contact / Portal Helpline</span>
                  <p className="font-bold text-[#e5252a]">{auction.officerContact}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Borrower / Mortgager Name</span>
                  <p className="font-semibold text-slate-800">{auction.borrowerName}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Inspection Date &amp; Time</span>
                  <p className="font-semibold text-emerald-700">{auction.inspectionDate}</p>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <span className="text-slate-400 font-bold uppercase text-[11px]">Official E-Auction Service Provider</span>
                  <p className="font-semibold text-slate-800">{auction.serviceProvider}</p>
                </div>
              </div>
            </div>

            {/* Property Boundaries and Legal Description */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight pb-3 border-b border-slate-100 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#e5252a]" />
                Property Boundaries &amp; Detailed Legal Description
              </h2>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {auction.description}
              </p>

              {auction.boundaries && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">
                    Schedule of Boundaries (As per Mortgage Deed):
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div>
                      <span className="font-bold text-slate-700">North: </span>
                      <span className="text-slate-600">{auction.boundaries.north}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700">South: </span>
                      <span className="text-slate-600">{auction.boundaries.south}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700">East: </span>
                      <span className="text-slate-600">{auction.boundaries.east}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700">West: </span>
                      <span className="text-slate-600">{auction.boundaries.west}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* SARFAESI Due Diligence Checklist for Buyers */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Find India Auction Due Diligence Checklist
              </h2>
              <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                <li>Verify encumbrance certificate (EC) from Sub-Registrar Office for previous 30 years.</li>
                <li>Inspect physical property premises on the bank-notified inspection date.</li>
                <li>Check maintenance dues with cooperative housing society or builder management.</li>
                <li>Deposit 10% EMD before cutoff deadline to get bidder login credentials from the service provider.</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-80 shrink-0 space-y-6">
            {/* Quick Inquiry Form */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <h3 className="text-sm font-black uppercase text-slate-900 tracking-wider mb-1">
                Direct Buyer Assistance
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Assistance with EMD deposit, legal search, and bidding procedure.
              </p>

              {inquirySent ? (
                <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-200 text-xs text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <p className="font-bold">Inquiry Received!</p>
                  <p className="mt-1">Our auction support team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Amit Sharma"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#e5252a] hover:bg-[#cc1f24] text-white text-xs font-bold rounded-lg transition uppercase tracking-wider"
                  >
                    Request Free Consultation
                  </button>
                </form>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                <span className="text-[11px] text-slate-400 block mb-1">Or Contact Directly:</span>
                <p className="text-xs font-bold text-slate-800">
                  Auction Support: <a href="https://wa.me/919540259535" target="_blank" rel="noopener noreferrer" className="text-[#e5252a]">WhatsApp Support</a>
                </p>
              </div>
            </div>

            <SidebarHiringCard />
            <ShareWidget />
          </div>
        </div>
      </main>

      {/* Simulated Official Bank Auction Notice PDF Download Modal */}
      {downloadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#e5252a]" />
                <h3 className="text-base font-bold text-slate-900">
                  Official Bank Sale Notice - {auction.id}
                </h3>
              </div>
              <button
                onClick={() => setDownloadModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="font-bold text-slate-900 uppercase">
                {auction.bankName} - SARFAESI AUCTION SALE NOTICE
              </div>
              <p className="text-slate-600">
                Notice is hereby given under Section 13(4) read with Rule 8(6) of Security Interest (Enforcement) Rules 2002.
              </p>
              <div className="border-t border-slate-200 pt-2 space-y-1">
                <p><strong>Property: </strong>{auction.address}</p>
                <p><strong>Reserve Price: </strong>{formatINR(auction.reservePrice)}</p>
                <p><strong>EMD Deposit: </strong>{formatINR(auction.emdAmount)}</p>
                <p><strong>Auction Date: </strong>{auction.auctionDate} ({auction.auctionTime})</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDownloadModal(false)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href={`mailto:findindiaauction@gmail.com?subject=Bank Notice Copy Request for ${auction.id}&body=Kindly send full certified copy of auction notice.`}
                onClick={() => setDownloadModal(false)}
                className="px-4 py-2 bg-[#e5252a] text-white rounded-lg text-xs font-bold hover:bg-[#cc1f24]"
              >
                Email Full Certified Copy
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
