"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import AuthModal from "./AuthModal";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const pathname = usePathname();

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

            {/* Right CTAs matching findauction.in green buttons */}
            <div className="hidden sm:flex items-center gap-2.5">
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
