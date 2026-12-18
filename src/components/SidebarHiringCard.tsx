"use client";

import React from "react";
import Link from "next/link";
import { Megaphone, MapPin, Briefcase, Award } from "lucide-react";

export default function SidebarHiringCard() {
  return (
    <div className="bg-white rounded border-2 border-slate-300 shadow-xs overflow-hidden">
      {/* Top Banner matching reference screenshot 2 */}
      <div className="bg-[#141b36] text-white px-4 py-2 flex items-center justify-between">
        <span className="text-xs font-black tracking-wider uppercase flex items-center gap-1.5">
          <Megaphone className="w-3.5 h-3.5 text-[#e5252a]" />
          WE&apos;RE HIRING
        </span>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-sm font-black text-slate-900 leading-tight uppercase">
            SALES SUPPORT EXECUTIVE / MANAGER
          </h3>
          <p className="text-[11px] font-bold text-slate-500 mt-0.5 uppercase tracking-wide">
            AUCTION PROPERTY SALES
          </p>
        </div>

        {/* Details matching screenshot 2 */}
        <div className="space-y-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
          <div className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block">LOCATION</span>
              <span className="font-semibold text-slate-800">MUMBAI (OFFICE)</span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block">EXPERIENCE</span>
              <span className="font-semibold text-slate-800">MIN. 1 YEAR</span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Award className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block">REQUIREMENT</span>
              <span className="font-semibold text-slate-800">GOOD COMMUNICATION PREFERRED</span>
            </div>
          </div>
        </div>

        <div className="pt-1 text-center">
          <p className="text-[10px] text-slate-500 font-semibold mb-2 uppercase">
            JOIN INDIA&apos;S LEADING PLATFORM FOR BANK AUCTION PROPERTIES
          </p>
          <Link
            href="/career"
            className="w-full py-2 px-4 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors block text-center shadow-xs"
          >
            APPLY NOW
          </Link>
        </div>
      </div>
    </div>
  );
}
