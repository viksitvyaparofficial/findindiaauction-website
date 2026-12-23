"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, MapPin, ArrowRight } from "lucide-react";

interface RelatedProp {
  id: string;
  slug?: string;
  title: string;
  city?: string;
  reservePrice?: number;
}

export default function SidebarHiringCard() {
  const [items, setItems] = useState<RelatedProp[]>([]);

  useEffect(() => {
    fetch("/api/properties")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) {
          setItems(d.items.slice(0, 4));
        }
      })
      .catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="bg-[#141b36] text-white px-4 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
        <Building2 className="w-4 h-4 text-[#22c55e]" />
        <span>Related Properties</span>
      </div>
      <div className="divide-y divide-slate-100">
        {items.map((p) => (
          <Link
            key={p.id}
            href={`/auction/${p.id}`}
            className="block p-3.5 hover:bg-slate-50 transition"
          >
            <div className="text-xs font-bold text-slate-900 line-clamp-1">{p.title}</div>
            <div className="flex items-center justify-between mt-1 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#e5252a]" /> {p.city || "India"}
              </span>
              <span className="font-bold text-[#16a34a]">
                ₹{Number(p.reservePrice || 0).toLocaleString("en-IN")}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
        <Link href="/search" className="text-xs font-bold text-[#e5252a] hover:underline inline-flex items-center gap-1">
          View All Properties <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
