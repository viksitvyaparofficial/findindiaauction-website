"use client";

import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

interface TopLocalitiesCardProps {
  city?: string;
}

const LOCALITIES_MAP: Record<string, { name: string; count: number }[]> = {
  Mumbai: [
    { name: "Andheri West", count: 842 },
    { name: "Vashi (Navi Mumbai)", count: 680 },
    { name: "Kharghar (Panvel)", count: 590 },
    { name: "Thane West", count: 712 },
    { name: "Borivali West", count: 460 },
    { name: "Mira Road", count: 520 },
    { name: "Kandivali East", count: 390 },
    { name: "Panvel", count: 485 },
    { name: "Kalyan West", count: 430 },
    { name: "Bandra West", count: 210 },
  ],
  "New Delhi": [
    { name: "Rohini", count: 380 },
    { name: "Dwarka", count: 310 },
    { name: "Janakpuri", count: 195 },
    { name: "Pitampura", count: 180 },
    { name: "Laxmi Nagar", count: 165 },
    { name: "Saket", count: 140 },
  ],
  Bangalore: [
    { name: "Whitefield", count: 480 },
    { name: "Electronic City", count: 390 },
    { name: "Koramangala", count: 210 },
    { name: "Indiranagar", count: 175 },
    { name: "Hebbal", count: 260 },
    { name: "HSR Layout", count: 230 },
  ],
  Pune: [
    { name: "Hinjewadi", count: 420 },
    { name: "Wakad", count: 380 },
    { name: "Kothrud", count: 310 },
    { name: "Hadapsar", count: 290 },
    { name: "Baner", count: 280 },
  ]
};

export default function TopLocalitiesCard({ city = "Mumbai" }: TopLocalitiesCardProps) {
  const localities = LOCALITIES_MAP[city] || LOCALITIES_MAP["Mumbai"];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="bg-[#141b36] text-white px-4 py-2.5 font-bold text-xs uppercase tracking-wider">
        Top Localities in {city} Auctions
      </div>

      <div className="p-3 divide-y divide-slate-100 text-xs">
        {localities.map((item) => (
          <Link
            key={item.name}
            href={`/auctions?city=${encodeURIComponent(city)}&locality=${encodeURIComponent(item.name)}`}
            className="flex items-center justify-between py-2 px-1 hover:bg-slate-50 hover:text-[#e5252a] transition group"
          >
            <span className="flex items-center gap-1.5 text-slate-700 group-hover:text-[#e5252a]">
              <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#e5252a]" />
              {item.name}
            </span>
            <span className="text-slate-400 font-medium">({item.count})</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

