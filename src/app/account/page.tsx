"use client";

import React, { useEffect, useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  User,
  Building2,
  PlusCircle,
  Heart,
  Share2,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  Edit3,
  Trash2,
  CheckCircle2,
  Clock,
  XCircle,
  Copy,
  ExternalLink,
  Loader2,
} from "lucide-react";

type TabKey =
  | "overview"
  | "profile"
  | "properties"
  | "add-property"
  | "saved"
  | "shared"
  | "inquiries"
  | "notifications"
  | "settings";

interface Profile {
  id: string;
  name: string;
  email: string;
  phone: string;
  photoUrl?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  createdAt?: string;
}

interface PropertyItem {
  id: string;
  propertyCode: string;
  slug: string;
  title: string;
  propertyType: string;
  customCategory?: string;
  description?: string;
  price?: number;
  reservePrice?: number;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  areaSqFt?: string;
  images?: string[];
  amenities?: string[];
  availabilityStatus?: string;
  approvalStatus?: string;
  status?: string;
  createdAt?: string;
}

const CATEGORIES = [
  "Flat and Floor",
  "House and Villa",
  "Commercial Property",
  "Industrial Plot / Factory",
  "Land and Plot",
  "Bank Car Auction",
  "Machinery & Equipment",
  "Other",
];

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabKey) || "overview";

  const [tab, setTab] = useState<TabKey>(initialTab);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [properties, setProperties] = useState<PropertyItem[]>([]);
  const [saved, setSaved] = useState<PropertyItem[]>([]);
  const [shared, setShared] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Profile form
  const [profForm, setProfForm] = useState<Partial<Profile>>({});
  const [savingProf, setSavingProf] = useState(false);

  // Property form
  const [editingPropId, setEditingPropId] = useState<string | null>(null);
  const [propForm, setPropForm] = useState({
    title: "",
    propertyType: "Flat and Floor",
    customCategory: "",
    description: "",
    price: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    area: "",
    imagesText: "",
    amenitiesText: "",
    availabilityStatus: "AVAILABLE",
  });
  const [savingProp, setSavingProp] = useState(false);

  useEffect(() => {
    const t = (searchParams.get("tab") as TabKey) || "overview";
    setTab(t);
  }, [searchParams]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const meRes = await fetch("/api/customer/me");
      if (meRes.status === 401) {
        router.push("/login?redirect=/account");
        return;
      }
      const meData = await meRes.json();
      setProfile(meData.profile);
      setProfForm(meData.profile || {});

      const [pRes, sRes, shRes, iRes, nRes] = await Promise.all([
        fetch("/api/customer/properties"),
        fetch("/api/customer/saved"),
        fetch("/api/customer/shared"),
        fetch("/api/customer/inquiries"),
        fetch("/api/customer/notifications"),
      ]);
      if (pRes.ok) setProperties((await pRes.json()).items || []);
      if (sRes.ok) setSaved((await sRes.json()).items || []);
      if (shRes.ok) setShared((await shRes.json()).items || []);
      if (iRes.ok) setInquiries((await iRes.json()).items || []);
      if (nRes.ok) setNotifications((await nRes.json()).items || []);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProf(true);
    setMessage(null);
    try {
      const res = await fetch("/api/customer/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Failed to update profile." });
        return;
      }
      setProfile(data.profile);
      setMessage({ type: "ok", text: "Profile updated successfully." });
    } finally {
      setSavingProf(false);
    }
  }

  function startEditProperty(p: PropertyItem) {
    setEditingPropId(p.id);
    setPropForm({
      title: p.title || "",
      propertyType: p.propertyType || "Flat and Floor",
      customCategory: p.customCategory || "",
      description: p.description || "",
      price: String(p.price ?? p.reservePrice ?? ""),
      address: p.address || "",
      city: p.city || "",
      state: p.state || "",
      pinCode: p.pinCode || "",
      area: p.areaSqFt || "",
      imagesText: (p.images || []).join(", "),
      amenitiesText: (p.amenities || []).join(", "),
      availabilityStatus: p.availabilityStatus || "AVAILABLE",
    });
    setTab("add-property");
  }

  async function saveProperty(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (propForm.propertyType === "Other" && !propForm.customCategory.trim()) {
      setMessage({ type: "err", text: "Please enter a Custom Property Category when 'Other' is selected." });
      return;
    }
    setSavingProp(true);
    try {
      const payload = {
        title: propForm.title,
        propertyType: propForm.propertyType,
        customCategory: propForm.propertyType === "Other" ? propForm.customCategory.trim() : "",
        description: propForm.description,
        price: Number(propForm.price) || 0,
        address: propForm.address,
        city: propForm.city,
        state: propForm.state,
        pinCode: propForm.pinCode,
        area: propForm.area,
        images: propForm.imagesText.split(",").map((s) => s.trim()).filter(Boolean),
        amenities: propForm.amenitiesText.split(",").map((s) => s.trim()).filter(Boolean),
        availabilityStatus: propForm.availabilityStatus,
      };
      const url = editingPropId ? `/api/customer/properties/${editingPropId}` : "/api/customer/properties";
      const method = editingPropId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Failed to save property." });
        return;
      }
      setEditingPropId(null);
      setPropForm({
        title: "",
        propertyType: "Flat and Floor",
        customCategory: "",
        description: "",
        price: "",
        address: "",
        city: "",
        state: "",
        pinCode: "",
        area: "",
        imagesText: "",
        amenitiesText: "",
        availabilityStatus: "AVAILABLE",
      });
      setMessage({ type: "ok", text: editingPropId ? "Property updated successfully." : "Property submitted for approval." });
      await loadAll();
      setTab("properties");
    } finally {
      setSavingProp(false);
    }
  }

  async function deleteProperty(id: string) {
    if (!confirm("Are you sure you want to delete this property?")) return;
    await fetch(`/api/customer/properties/${id}`, { method: "DELETE" });
    loadAll();
  }

  async function removeSaved(id: string) {
    await fetch(`/api/customer/saved/${id}`, { method: "DELETE" });
    loadAll();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  function copyShareLink(slug: string) {
    const url = `${window.location.origin}/properties/${slug}`;
    navigator.clipboard.writeText(url);
    setMessage({ type: "ok", text: "Property link copied to clipboard!" });
  }

  const navItems: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "overview", label: "My Account", icon: User },
    { key: "profile", label: "My Profile", icon: Edit3 },
    { key: "properties", label: "My Properties", icon: Building2 },
    { key: "add-property", label: editingPropId ? "Edit Property" : "Add Property", icon: PlusCircle },
    { key: "saved", label: "Saved Properties", icon: Heart },
    { key: "shared", label: "Shared Properties", icon: Share2 },
    { key: "inquiries", label: "My Inquiries", icon: MessageSquare },
    { key: "notifications", label: "Notifications", icon: Bell },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#e5252a]" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Flipkart-style Sidebar */}
          <aside className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#141b36] text-white flex items-center justify-center font-bold text-lg shrink-0">
                {profile?.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-500">Hello,</div>
                <div className="font-bold text-slate-900 truncate">{profile?.name}</div>
              </div>
            </div>

            <nav className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      if (item.key !== "add-property") setEditingPropId(null);
                      setTab(item.key);
                      setMessage(null);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold border-b border-slate-100 last:border-b-0 transition text-left ${
                      active ? "bg-[#141b36] text-white" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? "text-[#22c55e]" : "text-slate-400"}`} />
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 text-left"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <section className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            {message && (
              <div
                className={`mb-4 p-3 rounded-lg text-sm font-medium ${
                  message.type === "ok" ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {message.text}
              </div>
            )}

            {tab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-xl font-bold text-[#141b36]">My Account</h1>
                  <p className="text-sm text-slate-500">Manage your Find India Auction profile, properties, and inquiries</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">My Properties</div>
                    <div className="text-2xl font-extrabold text-[#141b36] mt-1">{properties.length}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Saved</div>
                    <div className="text-2xl font-extrabold text-[#e5252a] mt-1">{saved.length}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Inquiries</div>
                    <div className="text-2xl font-extrabold text-[#141b36] mt-1">{inquiries.length}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Notifications</div>
                    <div className="text-2xl font-extrabold text-[#22c55e] mt-1">{notifications.length}</div>
                  </div>
                </div>
              </div>
            )}

            {tab === "profile" && (
              <form onSubmit={saveProfile} className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">My Profile</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                    <input value={profForm.name || ""} onChange={(e) => setProfForm({ ...profForm, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                    <input value={profForm.email || ""} disabled className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Mobile Number</label>
                    <input value={profForm.phone || ""} onChange={(e) => setProfForm({ ...profForm, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">City</label>
                    <input value={profForm.city || ""} onChange={(e) => setProfForm({ ...profForm, city: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">State</label>
                    <input value={profForm.state || ""} onChange={(e) => setProfForm({ ...profForm, state: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">PIN Code</label>
                    <input value={profForm.pinCode || ""} onChange={(e) => setProfForm({ ...profForm, pinCode: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Address</label>
                    <input value={profForm.address || ""} onChange={(e) => setProfForm({ ...profForm, address: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                </div>
                <button type="submit" disabled={savingProf} className="px-5 py-2.5 rounded-lg bg-[#e5252a] text-white text-sm font-bold hover:bg-red-700">
                  {savingProf ? "Saving..." : "Save Profile"}
                </button>
              </form>
            )}

            {tab === "properties" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-[#141b36]">My Properties ({properties.length})</h2>
                  <button type="button" onClick={() => { setEditingPropId(null); setTab("add-property"); }} className="px-3.5 py-2 rounded-lg bg-[#22c55e] text-white text-xs font-bold">
                    + Add Property
                  </button>
                </div>
                {properties.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">You haven&apos;t added any properties yet.</p>
                ) : (
                  <div className="space-y-3">
                    {properties.map((p) => (
                      <div key={p.id} className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-slate-900">{p.title}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {p.propertyType === "Other" && p.customCategory ? `Other: ${p.customCategory}` : p.propertyType} • {p.city}, {p.state} • ₹{Number(p.price ?? p.reservePrice ?? 0).toLocaleString("en-IN")}
                          </div>
                          <div className="mt-1.5 flex items-center gap-2 text-xs">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${
                              p.approvalStatus === "APPROVED" ? "bg-emerald-100 text-emerald-700" :
                              p.approvalStatus === "REJECTED" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                            }`}>
                              {p.approvalStatus === "APPROVED" ? <CheckCircle2 className="w-3 h-3" /> : p.approvalStatus === "REJECTED" ? <XCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              {p.approvalStatus || "PENDING"}
                            </span>
                            <span className="text-slate-400">ID: {p.propertyCode}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => copyShareLink(p.slug || p.id)} className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50" title="Copy Share Link">
                            <Copy className="w-4 h-4" />
                          </button>
                          <button type="button" onClick={() => startEditProperty(p)} className="p-2 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50" title="Edit">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button type="button" onClick={() => deleteProperty(p.id)} className="p-2 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "add-property" && (
              <form onSubmit={saveProperty} className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">{editingPropId ? "Edit Property" : "Add New Property"}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Property Title *</label>
                    <input value={propForm.title} onChange={(e) => setPropForm({ ...propForm, title: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Property Category *</label>
                    <select value={propForm.propertyType} onChange={(e) => setPropForm({ ...propForm, propertyType: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200">
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  {propForm.propertyType === "Other" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Enter Custom Property Category *</label>
                      <input
                        value={propForm.customCategory}
                        onChange={(e) => setPropForm({ ...propForm, customCategory: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200"
                        placeholder="e.g. Industrial Land, Agricultural Warehouse"
                        required
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Price (₹) *</label>
                    <input type="number" value={propForm.price} onChange={(e) => setPropForm({ ...propForm, price: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Area (Sq Ft)</label>
                    <input value={propForm.area} onChange={(e) => setPropForm({ ...propForm, area: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">City *</label>
                    <input value={propForm.city} onChange={(e) => setPropForm({ ...propForm, city: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">State *</label>
                    <input value={propForm.state} onChange={(e) => setPropForm({ ...propForm, state: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">PIN Code</label>
                    <input value={propForm.pinCode} onChange={(e) => setPropForm({ ...propForm, pinCode: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Address</label>
                    <input value={propForm.address} onChange={(e) => setPropForm({ ...propForm, address: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Image URLs (comma separated)</label>
                    <input value={propForm.imagesText} onChange={(e) => setPropForm({ ...propForm, imagesText: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" placeholder="https://..." />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
                    <textarea rows={3} value={propForm.description} onChange={(e) => setPropForm({ ...propForm, description: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
                  </div>
                </div>
                <button type="submit" disabled={savingProp} className="px-5 py-2.5 rounded-lg bg-[#e5252a] text-white text-sm font-bold hover:bg-red-700">
                  {savingProp ? "Saving..." : editingPropId ? "Update Property" : "Submit Property"}
                </button>
              </form>
            )}

            {tab === "saved" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">Saved Properties ({saved.length})</h2>
                {saved.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">No saved properties yet.</p>
                ) : (
                  <div className="space-y-3">
                    {saved.map((p) => (
                      <div key={p.id} className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                        <div>
                          <Link href={`/properties/${p.slug || p.id}`} className="font-bold text-slate-900 hover:text-[#e5252a] flex items-center gap-1">
                            {p.title} <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <div className="text-xs text-slate-500">{p.city}, {p.state} • ₹{Number(p.reservePrice ?? p.price ?? 0).toLocaleString("en-IN")}</div>
                        </div>
                        <button type="button" onClick={() => removeSaved(p.id)} className="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50">
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "shared" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">Shared Properties ({shared.length})</h2>
                {shared.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">No shared properties recorded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {shared.map((s, idx) => (
                      <div key={idx} className="p-3 rounded-lg border border-slate-200 flex items-center justify-between text-sm">
                        <div>
                          <div className="font-semibold">{s.propertyTitle || s.propertyId}</div>
                          <div className="text-xs text-slate-500">Shared via {s.platform}</div>
                        </div>
                        {s.slug && (
                          <Link href={`/properties/${s.slug}`} className="text-xs font-semibold text-[#e5252a] hover:underline">View</Link>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "inquiries" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">My Inquiries ({inquiries.length})</h2>
                {inquiries.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">You have not submitted any inquiries yet.</p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-4 rounded-xl border border-slate-200 text-sm space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{inq.propertyTitle || "Property Inquiry"}</span>
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">{inq.status || "NEW"}</span>
                        </div>
                        <p className="text-slate-600 text-xs">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "notifications" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">Notifications ({notifications.length})</h2>
                {notifications.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">No notifications yet.</p>
                ) : (
                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm">
                        <div className="font-bold text-slate-900">{n.title}</div>
                        <div className="text-xs text-slate-600 mt-0.5">{n.message}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "settings" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#141b36]">Account Settings</h2>
                <p className="text-sm text-slate-600">Account created on {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString("en-IN") : "—"}</p>
                <button type="button" onClick={handleLogout} className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold">
                  Sign Out of Account
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#e5252a]" /></div>}>
      <AccountContent />
    </Suspense>
  );
}
