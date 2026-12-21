"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Building, MapPin, ShieldCheck, Tag, Share2, Copy, Check } from "lucide-react";
import { AuctionItem } from "@/data/auctions";

interface PropertyCardProps {
  auction: AuctionItem;
}

export default function PropertyCard({ auction }: PropertyCardProps) {
  const [imageError, setImageError] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const getPropertyUrl = () => {
    if (typeof window === "undefined") return `/auction/${auction.id}`;
    return `${window.location.origin}/auction/${auction.id}`;
  };

  const handleNativeOrToggleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = getPropertyUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: auction.title, text: `${auction.title} - ${auction.city}`, url });
        return;
      } catch {
        // Fallback to menu
      }
    }
    setShareOpen((prev) => !prev);
  };

  const handleCopyLink = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(getPropertyUrl());
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setShareOpen(false);
    }, 1500);
  };

  const handleWhatsAppShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = getPropertyUrl();
    window.open(`https://wa.me/?text=${encodeURIComponent(`${auction.title} (${auction.city}) - ${url}`)}`, "_blank");
    setShareOpen(false);
  };

  // Format Indian currency
  const formatINR = (val: number) => {
    return "₹ " + val.toLocaleString("en-IN");
  };

  return (
    <div className="bg-white rounded-md border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-150 overflow-hidden flex flex-col md:flex-row group">
      {/* Property Thumbnail Image */}
      <div className="relative w-full md:w-72 h-52 md:h-auto shrink-0 bg-slate-100 overflow-hidden">
        {imageError ? (
          <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-4 text-center">
            <Building className="w-12 h-12 text-slate-400 mb-2" />
            <span className="text-xs font-bold text-slate-600">{auction.propertyType}</span>
            <span className="text-[10px] text-slate-400 mt-0.5">{auction.city}</span>
          </div>
        ) : (
          <Image
            src={auction.imageUrl}
            alt={auction.title}
            fill
            unoptimized
            onError={() => setImageError(true)}
            sizes="(max-width: 768px) 100vw, 300px"
            className="object-cover group-hover:scale-102 transition-transform duration-200"
          />
        )}

        {/* Possession Badge */}
        <div className="absolute top-2.5 left-2.5">
          <span
            className={`px-2 py-0.5 text-[10px] font-bold rounded shadow-xs flex items-center gap-1 ${auction.possessionType === "Physical Possession"
                ? "bg-[#16a34a] text-white"
                : "bg-amber-600 text-white"
              }`}
          >
            <ShieldCheck className="w-3 h-3" />
            {auction.possessionType}
          </span>
        </div>

        {/* Property Type Badge */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className="px-2 py-0.5 bg-black/75 text-white text-[10px] font-medium rounded">
            {auction.propertyType}
          </span>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href={`/auction/${auction.id}`}
                className="text-base sm:text-lg font-bold text-[#0284c7] hover:underline transition line-clamp-1"
              >
                {auction.title}
              </Link>

              {/* Society / Landmark */}
              {auction.society && (
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 font-medium">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                    {auction.society}
                  </span>
                </div>
              )}
            </div>

            {/* Price on mobile */}
            <div className="md:hidden text-right">
              <span className="text-base font-extrabold text-[#16a34a]">
                {formatINR(auction.reservePrice)}
              </span>
            </div>
          </div>

          {/* Bank name */}
          <div className="flex items-center gap-2 mt-2.5 text-xs sm:text-sm font-semibold text-slate-800">
            <div className="w-4 h-4 rounded bg-red-100 flex items-center justify-center text-[10px] text-[#e5252a] font-black">
              ₹
            </div>
            <span>{auction.bankName}</span>
          </div>

          {/* Meta line matching reference screenshot 2: Auction Date | EMD | Sq Ft | Possession */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">
              {auction.auctionDate}
            </span>
            <span className="text-slate-300">|</span>
            <span>
              EMD <strong className="text-slate-800">{formatINR(auction.emdAmount)}</strong>
            </span>
            {auction.areaSqFt && (
              <>
                <span className="text-slate-300">|</span>
                <span className="text-slate-700">{auction.areaSqFt}</span>
              </>
            )}
            <span className="text-slate-300">|</span>
            <span className="text-slate-700 font-medium">
              {auction.possessionType}
            </span>
          </div>

          {/* Location line */}
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1 line-clamp-1">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            <span>{auction.address}</span>
          </p>
        </div>

        {/* Bottom row: Price & VIEW AUCTION button */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="hidden md:block">
            {auction.discountPercent && auction.originalPrice ? (
              <div className="mb-0.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <Tag className="w-3 h-3 text-emerald-600" />
                  {auction.discountPercent}% Drop from {formatINR(auction.originalPrice)}
                </span>
              </div>
            ) : null}
            <div className="text-xl font-extrabold text-[#16a34a] tracking-tight">
              {formatINR(auction.reservePrice)}
            </div>
          </div>

          <div className="w-full md:w-auto flex items-center justify-end gap-2 relative">
            <button
              type="button"
              onClick={handleNativeOrToggleShare}
              aria-label="Share property"
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-[#e5252a] hover:bg-slate-50 transition cursor-pointer"
              title="Share property"
            >
              <Share2 className="w-4 h-4" />
            </button>
            {shareOpen && (
              <div className="absolute right-0 bottom-11 z-30 w-44 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 text-xs font-semibold text-slate-700">
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-emerald-700"
                >
                  <Share2 className="w-3.5 h-3.5" /> WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full px-3 py-2 text-left hover:bg-slate-50 flex items-center gap-2"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied!" : "Copy Link"}
                </button>
              </div>
            )}
            <Link
              href={`/auction/${auction.id}`}
              className="w-full md:w-auto text-center px-5 py-2 border-2 border-[#0284c7] hover:bg-[#0284c7] text-[#0284c7] hover:text-white text-xs sm:text-sm font-bold tracking-wider rounded transition uppercase cursor-pointer"
            >
              VIEW AUCTION
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
