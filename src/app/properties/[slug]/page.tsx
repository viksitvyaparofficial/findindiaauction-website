"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Heart, Share2, Copy, MapPin, Building2, Check, Loader2, Send } from "lucide-react";

interface PublicProperty {
  _id?: string;
  id?: string;
  propertyCode: string;
  slug: string;
  title: string;
  propertyType: string;
  customCategory?: string;
  description?: string;
  reservePrice?: number;
  price?: number;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  areaSqFt?: string;
  areaUnit?: string;
  images?: string[];
  imageUrl?: string;
  amenities?: string[];
  bankName?: string;
  possessionType?: string;
}

export default function PropertyDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [property, setProperty] = useState<PublicProperty | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [inquiryStatus, setInquiryStatus] = useState<string | null>(null);

  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
    fetch(`${backendUrl}/api/properties/public/${params.slug}`)
      .then((r) => r.json())
      .then((data) => setProperty(data.item || null))
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [params.slug]);

  function isLoggedIn() {
    return document.cookie.split("; ").some((r) => r.startsWith("fia_user_session=authenticated"));
  }

  async function handleSave() {
    if (!isLoggedIn()) {
      router.push(`/login?redirect=/properties/${params.slug}`);
      return;
    }
    const propId = property?._id || property?.id || property?.propertyCode;
    await fetch("/api/customer/saved", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ propertyId: propId }),
    });
    setSaved(true);
  }

  async function handleShare(platform: "whatsapp" | "copy") {
    const url = window.location.href;
    if (platform === "copy") {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${property?.title} - ${url}`)}`, "_blank");
    }
    if (isLoggedIn()) {
      fetch("/api/customer/shared", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: property?._id || property?.id || property?.propertyCode,
          propertyTitle: property?.title,
          slug: property?.slug || params.slug,
          platform,
        }),
      }).catch(() => {});
    }
  }

  async function handleInquiry(e: React.FormEvent) {
    e.preventDefault();
    if (!isLoggedIn()) {
      router.push(`/login?redirect=/properties/${params.slug}`);
      return;
    }
    setInquiryStatus(null);
    const res = await fetch("/api/customer/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propertyId: property?._id || property?.id || property?.propertyCode,
        propertyTitle: property?.title,
        message: inquiryMsg,
      }),
    });
    if (res.ok) {
      setInquiryMsg("");
      setInquiryStatus("Inquiry submitted successfully! View it in My Account > My Inquiries.");
    } else {
      setInquiryStatus("Failed to submit inquiry. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <div className="flex-1 flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#e5252a]" /></div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <div className="flex-1 max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#141b36]">Property Not Found</h1>
          <p className="text-sm text-slate-500">This property may have been removed or is pending approval.</p>
          <Link href="/search" className="inline-block px-5 py-2.5 rounded-lg bg-[#e5252a] text-white text-sm font-bold">Browse Properties</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const displayCategory = property.propertyType === "Other" && property.customCategory
    ? property.customCategory
    : property.propertyType;
  const price = Number(property.reservePrice ?? property.price ?? 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold mb-2">
                  {displayCategory}
                </span>
                <h1 className="text-2xl font-extrabold text-[#141b36]">{property.title}</h1>
                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-[#e5252a]" />
                  {[property.address, property.city, property.state, property.pinCode].filter(Boolean).join(", ")}
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">Price / Reserve Price</div>
                <div className="text-2xl font-extrabold text-[#22c55e]">₹{price.toLocaleString("en-IN")}</div>
              </div>
            </div>

            {(property.imageUrl || (property.images && property.images.length > 0)) && (
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-72">
                <img src={property.images?.[0] || property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Property ID</div>
                <div className="font-bold text-slate-900">{property.propertyCode}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Area</div>
                <div className="font-bold text-slate-900">{property.areaSqFt ? `${property.areaSqFt} ${property.areaUnit || "Sq Ft"}` : "—"}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Category</div>
                <div className="font-bold text-slate-900">{displayCategory}</div>
              </div>
            </div>

            {property.description && (
              <div>
                <h2 className="text-base font-bold text-[#141b36] mb-1.5 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#e5252a]" /> Property Description
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{property.description}</p>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-[#141b36] text-sm">Save &amp; Share Property</h3>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={handleSave} className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-bold ${saved ? "bg-red-50 border-red-200 text-[#e5252a]" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                  <Heart className="w-4 h-4" /> {saved ? "Saved" : "Save"}
                </button>
                <button type="button" onClick={() => handleShare("whatsapp")} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#22c55e] text-white text-xs font-bold hover:bg-[#16a34a]">
                  <Share2 className="w-4 h-4" /> WhatsApp
                </button>
                <button type="button" onClick={() => handleShare("copy")} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50">
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />} {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <form onSubmit={handleInquiry} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-bold text-[#141b36] text-sm">Submit Property Inquiry</h3>
              <textarea
                rows={4}
                value={inquiryMsg}
                onChange={(e) => setInquiryMsg(e.target.value)}
                placeholder="I am interested in this property. Please share more details..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                required
              />
              {inquiryStatus && <p className="text-xs font-medium text-emerald-700">{inquiryStatus}</p>}
              <button type="submit" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#e5252a] text-white text-sm font-bold hover:bg-red-700">
                <Send className="w-4 h-4" /> Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
