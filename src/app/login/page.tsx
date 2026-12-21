"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, Lock, CheckCircle2, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Please register first before logging in.");
        return;
      }
      setSubmitted(true);
      const params = new URLSearchParams(window.location.search);
      const nextPath = params.get("redirect") || params.get("next") || "/account";
      window.location.href = nextPath;
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 py-12 bg-white">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Clean White Card Header with Large HD Logo */}
          <div className="bg-white p-6 pb-4 text-center border-b border-slate-100">
            <Link href="/" className="inline-block">
              <div className="relative w-56 sm:w-64 h-20 sm:h-24 mx-auto mb-2">
                <Image
                  src="/images/logo.png"
                  alt="Find India Auction"
                  fill
                  sizes="260px"
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
            <h1 className="text-xl font-bold tracking-tight text-[#141b36]">Login to Your Account</h1>
            <p className="text-xs text-slate-500 mt-1">
              Access 85,000+ bank auction notices &amp; daily alerts
            </p>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h2 className="text-lg font-bold text-slate-900">Welcome Back!</h2>
                <p className="text-xs text-slate-600">
                  Redirecting to your Find India Auction dashboard...
                </p>
                <Link
                  href="/auctions"
                  className="mt-4 inline-block px-5 py-2.5 bg-[#e5252a] text-white text-xs font-bold rounded-lg"
                >
                  Go to Auctions &rarr;
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#141b36] hover:bg-[#e5252a] text-white text-sm font-bold rounded-lg transition shadow-md"
                >
                  Sign In
                </button>

                <div className="mt-4 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
                  Don&apos;t have an account?{" "}
                  <Link href="/register" className="text-[#e5252a] font-bold underline">
                    Register Here
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

