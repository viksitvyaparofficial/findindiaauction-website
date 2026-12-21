"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, User, ChevronDown, LogOut, Building2, Heart, Share2, MessageSquare, Bell, Settings, PlusCircle } from "lucide-react";
import AuthModal from "./AuthModal";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const match = document.cookie.split("; ").find((row) => row.startsWith("fia_user_profile="));
    if (match) {
      try {
        const parsed = JSON.parse(decodeURIComponent(match.split("=")[1]));
        if (parsed?.name) setUserName(parsed.name);
      } catch {
        setUserName(null);
      }
    }
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUserName(null);
    setAccountMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  const openAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "SEARCH", href: "/search" },
    { name: "PREMIUM", href: "/pricing" },
    { name: "BLOG", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "ABOUT US", href: "/about" },
    { name: "CAREER", href: "/career" },
    { name: "CONTACT", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <>
      {/* Clean White Navbar as requested */}
      <header className="sticky top-0 z-50 bg-white text-slate-800 shadow-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-22 sm:h-26">
            {/* Increased Size HD Logo Display */}
            <Link href="/" className="flex items-center group py-2">
              <div className="relative h-18 sm:h-22 w-60 sm:w-80 flex items-center justify-start transition-transform group-hover:scale-102">
                <Image
                  src="/images/logo.png"
                  alt="Find India Auction"
                  fill
                  sizes="320px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation Links on white background */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 text-xs xl:text-sm font-bold tracking-wider uppercase transition rounded-md ${
                      active
                        ? "text-white bg-[#e5252a] shadow-xs"
                        : "text-slate-700 hover:text-[#e5252a] hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTAs matching findauction.in green buttons or Account Menu */}
            <div className="hidden sm:flex items-center gap-2.5 relative">
              {userName ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#141b36] hover:bg-[#1e2749] text-white text-xs font-bold shadow-xs transition cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#22c55e]" />
                    <span className="max-w-[120px] truncate">{userName}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {accountMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 text-xs font-semibold text-slate-700">
                      <Link href="/account" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><User className="w-4 h-4 text-[#e5252a]" /> My Account</Link>
                      <Link href="/account?tab=profile" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><User className="w-4 h-4 text-slate-500" /> My Profile</Link>
                      <Link href="/account?tab=properties" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><Building2 className="w-4 h-4 text-slate-500" /> My Properties</Link>
                      <Link href="/account?tab=add-property" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><PlusCircle className="w-4 h-4 text-slate-500" /> Add Property</Link>
                      <Link href="/account?tab=saved" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><Heart className="w-4 h-4 text-slate-500" /> Saved Properties</Link>
                      <Link href="/account?tab=shared" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><Share2 className="w-4 h-4 text-slate-500" /> Shared Properties</Link>
                      <Link href="/account?tab=inquiries" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><MessageSquare className="w-4 h-4 text-slate-500" /> My Inquiries</Link>
                      <Link href="/account?tab=notifications" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><Bell className="w-4 h-4 text-slate-500" /> Notifications</Link>
                      <Link href="/account?tab=settings" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 hover:bg-slate-50"><Settings className="w-4 h-4 text-slate-500" /> Settings</Link>
                      <div className="border-t border-slate-100 my-1" />
                      <button type="button" onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2 text-red-600 hover:bg-red-50 text-left">
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => openAuth("register")}
                    className="px-4 py-2 rounded-md bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-black tracking-wider uppercase shadow-xs hover:shadow transition cursor-pointer"
                  >
                    REGISTER
                  </button>

                  <button
                    type="button"
                    onClick={() => openAuth("login")}
                    className="px-4 py-2 rounded-md bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-black tracking-wider uppercase shadow-xs hover:shadow transition cursor-pointer"
                  >
                    LOGIN
                  </button>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => openAuth("login")}
                className="sm:hidden px-3 py-1.5 rounded bg-[#22c55e] text-white text-xs font-bold uppercase"
              >
                LOGIN
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-lg">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => openAuth("register")}
                className="w-full py-2.5 rounded bg-[#e5252a] text-white text-xs font-bold uppercase tracking-wider"
              >
                REGISTER
              </button>
              <button
                onClick={() => openAuth("login")}
                className="w-full py-2.5 rounded bg-[#22c55e] text-white text-xs font-bold uppercase tracking-wider"
              >
                LOGIN
              </button>
            </div>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-md text-sm font-semibold uppercase tracking-wider transition ${
                    isActive(link.href)
                      ? "bg-[#e5252a] text-white"
                      : "text-slate-700 hover:text-[#e5252a] hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode={authMode}
      />
    </>
  );
}
